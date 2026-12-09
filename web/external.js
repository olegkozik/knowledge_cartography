
function parseCSV(input){
 const text=input.replace(/^\uFEFF/,'');let rows=[],row=[],field='',quoted=false,afterQuote=false;
 const endField=()=>{row.push(field);field='';afterQuote=false};
 const endRow=()=>{endField();if(row.some(x=>x!==''))rows.push(row);row=[]};
 for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'){if(text[i+1]==='"'){field+='"';i++}else{quoted=false;afterQuote=true}}else field+=c;continue}
 if(c==='"'&&!field&&!afterQuote){quoted=true;continue}
 if(c===','){endField();continue}
 if(c==='\r'||c==='\n'){if(c==='\r'&&text[i+1]==='\n')i++;endRow();continue}
 if(afterQuote)throw Error('Некорректный CSV после кавычек');field+=c
 }
 if(quoted)throw Error('Незакрытые кавычки CSV');if(field||row.length)endRow();
 const hdr=rows.shift();if(!hdr||new Set(hdr).size!==hdr.length)throw Error('Некорректный заголовок CSV');
 return rows.map((r,i)=>{if(r.length!==hdr.length)throw Error('CSV: число полей в строке '+(i+2));return Object.fromEntries(hdr.map((h,j)=>[h,r[j]]))});
}
function parseEedi(constructText,misconceptionText,strict=true){
 const constructs=parseCSV(constructText),links=parseCSV(misconceptionText),nodes=new Map(),mis=new Map(),pairs=new Set();
 const add=(id,title,parent_id,kind,hierarchy_level)=>{if(!title||!id)throw Error('Пустой ID или название Eedi');const prev=nodes.get(id);if(prev){if(prev.title!==title||prev.parent_id!==parent_id)throw Error('Конфликт иерархии '+id);return}nodes.set(id,{id,title,parent_id,kind,hierarchy_level})};
 const need=(r,k)=>{if(typeof r[k]!=='string'||!r[k].trim())throw Error('Нет поля '+k);return r[k]};
 const cid=r=>'construct:'+need(r,'ConstructId');
 for(const r of constructs){const s='subject:'+need(r,'SubjectSubjectId'),t='topic:'+need(r,'TopicSubjectId'),u='subtopic:'+need(r,'SubTopicSubjectId'),c=cid(r);add(s,need(r,'SubjectName'),null,'Предмет',1);add(t,need(r,'TopicName'),s,'Тема',2);add(u,need(r,'SubTopicName'),t,'Подтема',3);if(nodes.has(c))throw Error('Повтор ConstructId '+c);add(c,need(r,'ConstructName'),u,'Умение',4)}
 const mappings=links.map(r=>{const c=cid(r),id=need(r,'MisconceptionId'),title=need(r,'MisconceptionName'),raw=need(r,'PercentageMisconceptionExistsInThisConstruct'),weight=Number(raw);if(!nodes.has(c)||!Number.isFinite(weight)||weight<0||weight>100)throw Error('Некорректная связь Eedi '+c);const key=c+'|'+id;if(pairs.has(key))throw Error('Повтор связи '+key);pairs.add(key);if(mis.has(id)&&mis.get(id)!==title)throw Error('Конфликт MisconceptionId '+id);mis.set(id,title);return {construct_id:c,misconception_id:id,title,weight,source_weight:raw}});
 const covered=new Set(mappings.map(r=>r.construct_id));if(covered.size!==constructs.length)throw Error('Не все умения имеют связанные заблуждения');
 if(strict&&(constructs.length!==2258||mis.size!==8117||mappings.length!==19294||[1,2,3].some((l,i)=>[...nodes.values()].filter(n=>n.hierarchy_level===l).length!==[4,50,236][i])))throw Error('Размеры не совпадают с опубликованным снимком Eedi v1.0');
 return {records:[...nodes.values()],prerequisites:[],misconceptions:mappings,counts:{constructs:constructs.length,misconceptions:mis.size,links:mappings.length}};
}
function parseCoherence(input){
 const rows=input.replace(/^\uFEFF/,'').split(/\r?\n/).filter(l=>l.trim()).map(l=>JSON.parse(l)),by=new Map();
 for(const r of rows){if(typeof r.id!=='string'||!r.id||by.has(r.id)||typeof r.description!=='string')throw Error('Некорректный/повторный ID стандарта');by.set(r.id,{id:r.id,title:r.description||r.id,parent_id:typeof r.parent==='string'?r.parent:null,kind:r.level||'Standard',cluster_type:r.cluster_type||null,children:Array.isArray(r.children)?r.children:[]})}
 if(!by.size)throw Error('Пустой Coherence Map');
 for(const r of by.values())for(const child of r.children){if(!by.has(child))continue;const n=by.get(child);if(!n.parent_id)n.parent_id=r.id}
 const deps=new Map(),related=new Map();let dangling=0;
 const add=(a,b)=>{if(a===b)return;const key=JSON.stringify([a,b]);if(!deps.has(key)){if(!by.has(a)||!by.has(b))dangling++;deps.set(key,{target_id:a,prerequisite_id:b,strength:'progression',reason:'Учебная последовательность по Achieve the Core, не доказанная обязательная предпосылка.'})}};
 for(const r of rows){const c=r.connections||{};for(const k of ['progress from','progress to','related'])if(c[k]!=null&&(!Array.isArray(c[k])||c[k].some(x=>typeof x!=='string')))throw Error('Некорректный список '+k);for(const prev of c['progress from']||[])add(r.id,prev);for(const next of c['progress to']||[])add(next,r.id);for(const x of c.related||[]){if(x===r.id)continue;const pair=[r.id,x].sort(),key=JSON.stringify(pair);related.set(key,{a:pair[0],b:pair[1]})}}
 return {records:[...by.values()],prerequisites:[...deps.values()],related:[...related.values()],counts:{standards:rows.length,progressions:deps.size,related:related.size,missing_endpoints:dangling}};
}

function parseMathua(contents,expected=3015,expectedDomains=24){
 const nodes=new Map(),concepts=new Map(),edges=[];
 const need=(r,k)=>{if(typeof r[k]!=='string'||!r[k].trim())throw Error('Mathua: нет поля '+k);return r[k]};
 const group=(id,title,parent_id,kind,hierarchy_level)=>{if(!nodes.has(id))nodes.set(id,{id,title,parent_id,kind,hierarchy_level});else if(nodes.get(id).parent_id!==parent_id)throw Error('Mathua: конфликт иерархии '+id)};
 for(const text of contents){
  const rows=JSON.parse(text.replace(/^\uFEFF/,''));if(!Array.isArray(rows)||!rows.length)throw Error('Mathua: ожидается непустой массив понятий');
  for(const r of rows){
   const id=need(r,'id'),title=need(r,'label'),domain=need(r,'domain'),subdomain=need(r,'subdomain');
   if(concepts.has(id)||id.startsWith('mathua-group:'))throw Error('Mathua: повтор или зарезервированный ID '+id);
   if(!Array.isArray(r.prerequisites)||r.prerequisites.some(x=>typeof x!=='string'||!x)||new Set(r.prerequisites).size!==r.prerequisites.length)throw Error('Mathua: некорректные пререквизиты '+id);
   const d='mathua-group:domain:'+domain,s='mathua-group:subdomain:'+domain+':'+subdomain;
   group(d,domain.replaceAll('_',' '),null,'Область',1);group(s,subdomain.split('.').at(-1).replaceAll('_',' '),d,'Подобласть',2);
   const threshold=r.mastery_threshold||{};
   nodes.set(id,{id,title,parent_id:s,kind:'Понятие Mathua',hierarchy_level:3,grading_type:r.grading_type||null,mastery_threshold:{streak:threshold.streak??null,avg_time_seconds:threshold.avg_time_seconds??null}});
   concepts.set(id,r);
  }
 }
 const domains=[...nodes.values()].filter(n=>n.hierarchy_level===1).length;
 if((expected!==null&&concepts.size!==expected)||(expectedDomains!==null&&domains!==expectedDomains))throw Error('Mathua: неполный или другой снимок ('+concepts.size+' понятий, '+domains+' областей)');
 const degree=new Map(),uses=new Map();
 for(const [id,r] of concepts){degree.set(id,r.prerequisites.length);for(const p of r.prerequisites){if(!concepts.has(p)||p===id)throw Error('Mathua: отсутствующая или циклическая ссылка '+p+' → '+id);if(!uses.has(p))uses.set(p,[]);uses.get(p).push(id);edges.push({target_id:id,prerequisite_id:p,strength:'hard',reason:'Пререквизит в исходном DAG Mathua; не подтверждённая зависимость KC.'})}}
 const queue=[...degree].filter(([id,n])=>n===0).map(([id])=>id);
 for(let i=0;i<queue.length;i++)for(const target of uses.get(queue[i])||[]){const n=degree.get(target)-1;degree.set(target,n);if(n===0)queue.push(target)}
 if(queue.length!==concepts.size)throw Error('Mathua: цикл пререквизитов');
 return {records:[...nodes.values()],prerequisites:edges,counts:{concepts:concepts.size,domains,links:edges.length}};
}

const externalGroups=JSON.parse($('externalCatalog').textContent).groups;
const externalRemote=JSON.parse($('externalRemote').textContent);
let externalSelected=null, externalOpen=new Set(), externalLoadToken=0;
function externalGroup(){return externalGroups.find(g=>g.id===$('skillSource').value)}
function remoteSource(){return externalRemote.find(g=>g.id===$('skillSource').value)}
function extLink(id,byId){const name=byId.get(id)?.title||id;return byId.has(id)?'<button class="linkbtn" data-external-id="'+esc(id)+'">'+esc(name)+'</button>':'<span class="id">'+esc(name)+' · вне выгрузки</span>'}
function externalDetail(g,r){if(!r){$('externalDetail').innerHTML='<p class="faint">Нет совпадений.</p>';return}externalSelected=r.id;const byId=new Map(g.records.map(x=>[x.id,x]));
const edge=(e,id)=>'<div class="edge">'+extLink(id,byId)+'<p>'+esc(e.strength==='hard'?'Обязательный по источнику':e.strength==='soft'?'Вспомогательный по источнику':e.strength==='progression'?'Последовательность стандартов':e.strength)+'</p><p>'+esc(e.reason)+'</p></div>';
let html='<div class="meta">'+esc(g.title)+' · '+esc(r.kind||'внешний каталог')+'</div><h2>'+esc(r.title)+'</h2><div class="id">'+esc(r.id)+'</div><p><a href="'+esc(g.url)+'" target="_blank" rel="noopener">'+esc(g.title)+'</a> · <a href="'+esc(g.license_url)+'" target="_blank" rel="noopener">'+esc(g.license)+'</a></p>';
if(g.id==='mathua'&&r.hierarchy_level===3){const t=r.mastery_threshold||{};html+='<p>Тип проверки: '+esc(r.grading_type||'не указан')+'</p><p>Порог Mathua: серия '+esc(t.streak??'—')+', среднее время '+esc(t.avg_time_seconds??'—')+' с. Это исходные параметры, не уровни KC и не личные оценки.</p>'}
if(r.original_title)html+='<p>Оригинал (PL): '+esc(r.original_title)+'</p>';
if(r.hierarchy_level)html+='<p>Глубина иерархии: '+esc(r.hierarchy_level)+' (не уровень сложности)</p>';
if(r.parent_id)html+='<p>Родитель: '+extLink(r.parent_id,byId)+'</p>';
const children=g.records.filter(n=>n.parent_id===r.id);
if(children.length)html+='<details><summary>Дочерние записи ('+children.length+')</summary>'+children.map(n=>'<p>'+extLink(n.id,byId)+'</p>').join('')+'</details>';
if(g.id==='eedi'){
 const m=g.misconceptions.filter(e=>e.construct_id===r.id).sort((a,b)=>b.weight-a.weight);
 html+='<h3>Типичные заблуждения ('+m.length+')</h3>';
 if(!m.length)html+='<p class="faint">Выберите конкретное умение, чтобы посмотреть связанные заблуждения.</p>';
 else html+='<p class="faint">Вес: доля разметок данного заблуждения, относящихся к этому умению. Не вероятность ошибки.</p>'+m.map(e=>{const other=g.misconceptions.filter(x=>x.misconception_id===e.misconception_id&&x.construct_id!==r.id).sort((a,b)=>b.weight-a.weight);return '<div class="edge"><b>'+esc(e.title)+'</b><p>ID '+esc(e.misconception_id)+' · '+esc(e.source_weight)+'%</p>'+(other.length?'<details><summary>Другие умения с этим заблуждением ('+other.length+')</summary>'+other.map(x=>'<p>'+extLink(x.construct_id,byId)+' · '+esc(x.source_weight)+'%</p>').join('')+'</details>':'')+'</div>'}).join('');
 html+='<p class="faint">Граф Eedi не содержит прямых пререквизитов между умениями.</p>';
}else{
 const deps=g.prerequisites.filter(e=>e.target_id===r.id),uses=g.prerequisites.filter(e=>e.prerequisite_id===r.id);
 html+='<h3>'+(g.id==='coherence'?'Предшествующие стандарты (progress from)':'Пререквизиты (Prerequisites)')+'</h3>'+(deps.map(e=>edge(e,e.prerequisite_id)).join('')||'<p class="faint">'+(g.id==='learning_commons'?'Прямые связи в этой выборке не импортированы.':'Связи не записаны в источнике; это не доказывает независимость.')+'</p>');
 if(uses.length)html+='<h3>'+(g.id==='coherence'?'Следующие стандарты (progress to)':'Дальнейшие применения')+'</h3>'+uses.map(e=>edge(e,e.target_id)).join('');
 if(g.id==='coherence'){const rel=g.related.filter(e=>e.a===r.id||e.b===r.id);html+='<h3>Смежные стандарты (related)</h3>'+(rel.map(e=>'<p>'+extLink(e.a===r.id?e.b:e.a,byId)+'</p>').join('')||'<p class="faint">Нет записанных связей.</p>')}
}
if(r.standards?.length)html+='<details><summary>Связанные образовательные стандарты ('+r.standards.length+', не пререквизиты)</summary>'+r.standards.map(s=>'<p class="faint">'+esc([s.state,s.code,s.grades.join(', ')].filter(Boolean).join(' · '))+'<br><span class="id">'+esc(s.id)+'</span></p>').join('')+'</details>';
if(r.alternate_descriptions?.length)html+='<h3>Другие формулировки в копии источника</h3>'+r.alternate_descriptions.map(x=>'<p>'+esc(x)+'</p>').join('');
$('externalDetail').innerHTML=html}
function externalTree(g,list,q){
 const by=new Map(g.records.map(r=>[r.id,r])),included=new Set(list.map(r=>r.id)),matches=new Set(included);
 // Include ancestors even when the skill-only or text filter is active.
 for(const r of list){let p=r.parent_id,seen=new Set([r.id]);while(p&&by.has(p)&&!seen.has(p)){seen.add(p);included.add(p);p=by.get(p).parent_id}}
 const kids=new Map(),roots=[];for(const r of g.records){if(!included.has(r.id))continue;const p=r.parent_id;if(p&&p!==r.id&&included.has(p)&&by.has(p)){if(!kids.has(p))kids.set(p,[]);kids.get(p).push(r)}else roots.push(r)}
 const selectedAncestors=new Set();let p=by.get(externalSelected)?.parent_id;while(p&&by.has(p)&&!selectedAncestors.has(p)){selectedAncestors.add(p);p=by.get(p).parent_id}
 const rendered=new Set();
 function branch(r){if(rendered.has(r.id))return '';rendered.add(r.id);const children=kids.get(r.id)||[],button='<button class="node '+(r.id===externalSelected?'selected':'')+'" data-external-id="'+esc(r.id)+'">'+esc(r.title)+(children.length?'':'<span>'+esc(r.id)+'</span>')+'</button>';
 if(!children.length)return button;
 const open=externalOpen.has(r.id)||selectedAncestors.has(r.id)||!!q;
 return '<details class="external-branch" data-tree-id="'+esc(r.id)+'" '+(open?'open':'')+'><summary>'+esc(r.id===r.title?r.id:r.title)+' <span class="faint">· '+children.length+'</span></summary><div class="external-children">'+button+children.map(branch).join('')+'</div></details>'}
 let html=roots.map(branch).join('');for(const r of g.records)if(included.has(r.id)&&!rendered.has(r.id))html+=branch(r);
 return html||'<p class="empty">Нет совпадений.</p>';
}
function attribution(g){$('externalAttribution').innerHTML=esc(g.attribution)+' · <a href="'+esc(g.license_url)+'" target="_blank" rel="noopener">'+esc(g.license)+'</a> · <a href="'+esc(g.source_url)+'" target="_blank" rel="noopener">Данные</a>'+(g.id==='learning_commons'?' · <a href="https://howtostudent.com" target="_blank" rel="noopener">How To Student</a>':'')}
function renderExternal(){const g=externalGroup(),remote=remoteSource(),meta=g||remote;$('ownMap').hidden=!!meta;$('externalMap').hidden=!meta;if(!meta)return;$('externalTitle').textContent=meta.title;$('externalCoverage').textContent=meta.coverage;attribution(meta);
 $('externalLoad').hidden=!remote||!!g;
 if(!g){$('externalCount').textContent='Данные ещё не загружены';$('externalList').innerHTML='';$('externalDetail').innerHTML='<p>Оригинальные данные можно открыть по ссылкам выше. Для загрузки в карту нажмите кнопку или выберите скачанные файлы.</p><p><a href="'+esc(meta.url)+'" target="_blank" rel="noopener">Открыть источник</a></p>';return}
 $('externalLevel').disabled=g.id!=='imaginesis';const l=g.id==='imaginesis'?$('externalLevel').value:'',q=$('externalSearch').value.trim().toLowerCase();
 const list=g.records.filter(r=>(!l||(l==='skill'?r.hierarchy_level>=3:String(r.hierarchy_level)===l))&&(!q||[r.id,r.title,r.original_title,...(r.alternate_descriptions||[])].join(' ').toLowerCase().includes(q)));
 const selected=list.find(r=>r.id===externalSelected)||(externalSelected&&g.records.find(r=>r.id===externalSelected)&&!q?g.records.find(r=>r.id===externalSelected):null)||null;
 externalSelected=selected?.id||null;
 $('externalCount').textContent='Найдено '+list.length+' из '+g.records.length+(g.counts?' · '+(g.id==='eedi'?g.counts.constructs+' умений, '+g.counts.links+' связей':g.id==='mathua'?g.counts.concepts+' понятий, '+g.counts.domains+' областей, '+g.counts.links+' пререквизитов':g.counts.progressions+' последовательностей'):'');
 $('externalList').innerHTML=g.id==='learning_commons'?list.map(r=>'<button class="node '+(r.id===externalSelected?'selected':'')+'" data-external-id="'+esc(r.id)+'">'+esc(r.title)+'<span>'+esc(r.id)+'</span></button>').join(''):externalTree(g,list,q);
 if(selected)externalDetail(g,selected);else $('externalDetail').innerHTML='<p>Выберите запись в левом меню.</p>'
}
function configureRemote(remote){$('externalLoadStatus').textContent='';$('externalFileInputs').innerHTML=remote?remote.files.map((f,i)=>'<label><a href="'+esc(f.url)+'" target="_blank" rel="noopener">'+esc(f.name)+'</a> <input type="file" id="externalFile'+i+'" accept=".csv,.json,.jsonl,.txt"></label>').join(' '):''}
async function loadExternal(manual=false){
 const remote=remoteSource();if(!remote||externalGroup())return;const token=++externalLoadToken;
 $('externalLoadStatus').textContent='Чтение и проверка данных…';$('externalFetch').disabled=true;$('externalImport').disabled=true;
 try{
 const contents=await Promise.all(remote.files.map(async(f,i)=>{if(manual){const file=$('externalFile'+i)?.files[0];if(!file)throw Error('Выберите '+f.name);if(file.size>30000000)throw Error('Слишком большой файл');return await file.text()}const response=await fetch(f.url,{credentials:'omit',signal:AbortSignal.timeout(45000)});if(!response.ok)throw Error('HTTP '+response.status+' · '+f.name);const txt=await response.text();if(txt.length>30000000)throw Error('Слишком большой файл');return txt}));
 const data=remote.id==='eedi'?parseEedi(...contents):remote.id==='mathua'?parseMathua(contents):parseCoherence(contents[0]);
 if(token!==externalLoadToken||$('skillSource').value!==remote.id)return;
 externalGroups.push({...remote,...data});$('externalLoadStatus').textContent='Данные проверены и загружены в эту вкладку.';renderExternal()
 }catch(err){if(token===externalLoadToken)$('externalLoadStatus').textContent='Не удалось загрузить: '+err.message+'. Скачайте оригинальные файлы по ссылкам и выберите их вручную.'}
 finally{if(token===externalLoadToken){$('externalFetch').disabled=false;$('externalImport').disabled=false}}
}
$('skillSource').addEventListener('change',()=>{externalLoadToken++;externalSelected=null;externalOpen.clear();$('externalSearch').value='';$('externalLevel').value=$('skillSource').value==='imaginesis'?'skill':'';$('externalFetch').disabled=false;$('externalImport').disabled=false;configureRemote(remoteSource());renderExternal();if(remoteSource()&&!externalGroup())loadExternal()});
$('externalSearch').addEventListener('input',renderExternal);$('externalLevel').addEventListener('change',()=>{externalSelected=null;renderExternal()});
$('externalFetch').addEventListener('click',()=>loadExternal());$('externalImport').addEventListener('click',()=>loadExternal(true));
$('externalList').addEventListener('toggle',e=>{const n=e.target;if(n.tagName==='DETAILS'&&n.dataset.treeId){if(n.open)externalOpen.add(n.dataset.treeId);else externalOpen.delete(n.dataset.treeId)}},true);
$('externalMap').addEventListener('click',e=>{const b=e.target.closest('[data-external-id]');if(!b)return;const g=externalGroup();if(!g?.records.some(r=>r.id===b.dataset.externalId))return;externalSelected=b.dataset.externalId;if(!b.closest('#externalList')){$('externalSearch').value='';$('externalLevel').value=''}renderExternal()});
