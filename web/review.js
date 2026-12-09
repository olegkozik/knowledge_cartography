/* Local proposal workbench. GitHub permissions, not this page, authorize shared publication. */
const KC_REVIEW_KEY='kc-catalog-workspace-v1';
const cloneJSON=x=>JSON.parse(JSON.stringify(x));
const isObject=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const textField=x=>typeof x==='string'?x.trim():'';
function checkReview(condition,message){if(!condition)throw Error(message)}
function indexes(d){
  const nodes=Object.create(null),skills=Object.create(null),branches=Object.create(null);
  for(const b of d.branches)branches[b.id]=b;
  for(const n of d.canonical_skills){
    checkReview(!nodes[n.id]&&!skills[n.id],'Повтор ID: '+n.id);nodes[n.id]=n;
    for(const c of n.children){checkReview(!nodes[c.id]&&!skills[c.id],'Повтор ID: '+c.id);skills[c.id]={...c,parent:n.id}}
  }
  return {nodes,skills,branches}
}
function rebuildDerived(d){
  const {nodes,skills,branches}=indexes(d),N=d.canonical_skills;
  const visit=(graph,label)=>{
    const seen=new Set(),stack=new Set(),order=[];
    function dfs(id){checkReview(Object.hasOwn(graph,id),'Неизвестный ID: '+id);checkReview(!stack.has(id),'Цикл '+label+': '+id);if(seen.has(id))return;stack.add(id);for(const pre of graph[id])dfs(pre);stack.delete(id);seen.add(id);order.push(id)}
    Object.keys(graph).forEach(dfs);return order
  };
  const graph=Object.create(null),eg=Object.create(null);
  for(const n of N){
    checkReview(!!branches[n.branch_id]&&n.children.length>0&&typeof n.validated==='boolean','Некорректная карточка: '+n.id);
    n.applications_in_catalog=[];graph[n.id]=n.prerequisites.map(e=>e.id);
    checkReview(new Set(graph[n.id]).size===graph[n.id].length,'Повтор пререквизиты: '+n.id);
    for(const c of n.children){checkReview(typeof c.validated==='boolean'&&textField(c.title)&&textField(c.scope_note),'Некорректный навык: '+c.id);eg[c.id]=[]}
  }
  for(const n of N)for(const p of n.prerequisites){checkReview(!!nodes[p.id],'Нет пререквизиты: '+p.id);nodes[p.id].applications_in_catalog.push(n.id)}
  const order=visit(graph,'канонических связей');
  for(const id of order)nodes[id].navigation_depth=1+Math.max(0,...graph[id].map(p=>nodes[p].navigation_depth));
  for(const e of d.elementary_dependency_candidates){checkReview(!!skills[e.target_id]&&!!skills[e.prerequisite_id],'Нет элементарной пререквизиты');checkReview(!eg[e.target_id].includes(e.prerequisite_id),'Повтор элементарной связи');eg[e.target_id].push(e.prerequisite_id)}
  visit(eg,'элементарных связей');
  d.navigation_topological_order=order;
  const kids=N.flatMap(n=>n.children);
  d.statistics={...d.statistics,canonical_count:N.length,school_foundation_count:N.filter(n=>n.scope==='school_foundation').length,cross_branch_count:N.filter(n=>n.scope!=='school_foundation').length,elementary_count:kids.length,canonical_edge_count:N.reduce((s,n)=>s+n.prerequisites.length,0),elementary_edge_count:d.elementary_dependency_candidates.length,conditional_edge_count:d.conditional_dependency_candidates.length,level_rubric_count:kids.filter(c=>c.levels!==null).length,max_navigation_depth:Math.max(0,...N.map(n=>n.navigation_depth)),validated_canonical_count:N.filter(n=>n.validated).length,validated_elementary_count:kids.filter(c=>c.validated).length,validated_level_count:kids.reduce((s,c)=>s+Object.values(c.level_validated||{}).filter(v=>v===true).length,0)};
  return d
}
function freshWorkspace(base){return {package_type:'knowledge_cartography_catalog_review',schema_version:1,base_catalog_version:base.catalog_version,catalog:cloneJSON(base),proposals:[],decisions:{},reviewer:''}}
function checkWorkspace(w,base){
  checkReview(isObject(w)&&w.package_type==='knowledge_cartography_catalog_review'&&w.schema_version===1,'Неизвестный формат рабочего каталога');
  checkReview(w.base_catalog_version===base.catalog_version,'Версия общего каталога изменилась. Требуется перенос правок вручную.');
  checkReview(Array.isArray(w.proposals)&&isObject(w.decisions)&&isObject(w.catalog),'Некорректный рабочий каталог');
  const old=indexes(base),now=indexes(w.catalog);
  for(const id of Object.keys(old.nodes))checkReview(!!now.nodes[id],'Удалён существующий узел: '+id);
  for(const id of Object.keys(old.skills))checkReview(now.skills[id]?.parent===old.skills[id].parent,'Удалён или перемещён существующий навык: '+id);
  rebuildDerived(w.catalog);return w
}
function importBookReport(w,report){
  checkReview(isObject(report)&&report.package_type==='knowledge_cartography_book_report','Нужен JSON-отчёт об индексации книги');
  checkReview(Array.isArray(report.proposals)&&report.proposals.length<=3000&&isObject(report.book)&&textField(report.book.title),'В отчёте нет корректного списка предложений или книги');
  const ids=new Set(),items=[];
  const book={title:report.book.title,authors:report.book.authors||[],edition:report.book.edition||null,language:report.book.language||null};
  const sourceKey=JSON.stringify([book.title,book.authors,book.edition]);
  for(const p of report.proposals){
    checkReview(isObject(p)&&/^proposal\.[a-zA-Z0-9_.-]+$/.test(p.proposal_id)&&textField(p.title)&&textField(p.criterion||p.action),'Некорректное предложение: '+String(p?.proposal_id));
    checkReview(!ids.has(p.proposal_id),'Повтор ID предложения внутри отчёта: '+p.proposal_id);ids.add(p.proposal_id);
    const related=[...(report.outcomes||[]),...(report.prerequisites||[]),...(report.chapters||[]).flatMap(c=>[...(c.outcomes||[]),...(c.prerequisites||[])])].filter(x=>Array.isArray(x.proposal_ids)&&x.proposal_ids.includes(p.proposal_id));
    items.push({key:sourceKey+'::'+p.proposal_id,sourceKey,book,report_catalog_version:report.catalog_version,proposal:cloneJSON(p),related_ids:[...new Set(related.flatMap(x=>x.canonical_ids||[]))]})
  }
  const known=new Set(w.proposals.map(x=>x.key)),added=items.filter(x=>!known.has(x.key));
  w.proposals.push(...added);
  // A published skill already accepted from this exact book/edition must not be added again.
  for(const item of added){
    for(const n of w.catalog.canonical_skills){
      const c=n.children.find(c=>c.proposal_source?.proposal_id===item.proposal.proposal_id&&JSON.stringify([c.proposal_source.book.title,c.proposal_source.book.authors,c.proposal_source.book.edition])===item.sourceKey);
      if(c){w.decisions[item.key]={state:'accepted',skill_id:c.id,canonical_id:n.id,published:true};break}
    }
  }
  return {added:added.length,duplicates:items.length-added.length,mismatch:report.catalog_version!==w.base_catalog_version&&report.catalog_version!==w.catalog.catalog_version}
}
const presetPlacement={
  'proposal.set.indexed_operations':{parent:'set.operations',title:'Операции над индексированными семействами'},
  'proposal.set.indexed_families':{parent:'set.operations',title:'Операции над индексированными семействами'},
  'proposal.logic.well_ordering':{parent:'@new',id:'logic.well_ordering',canonical:'Принцип хорошей упорядоченности',branch:'logic',title:'Применение принципа наименьшего элемента'},
  'proposal.num.division_algorithm_proof':{parent:'num.divisibility',title:'Доказательство существования деления с остатком'},
  'proposal.set.russell_paradox':{parent:'@new',id:'set.russell_paradox',canonical:'Парадокс Рассела',branch:'sets',title:'Объяснение противоречия'}
};
function resolveProposedRef(w,item,id){
  if(typeof id!=='string')return null;
  const {nodes,skills}=indexes(w.catalog);
  if(nodes[id]||skills[id])return id;
  const decision=w.decisions[item.sourceKey+'::'+id];
  return decision?.state==='accepted'?decision.skill_id:null
}
const normalizeTitle=s=>textField(s).toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ');
function acceptProposal(w,item,edit){
  checkReview(!w.decisions[item.key]||w.decisions[item.key].state!=='accepted','Предложение уже принято');
  checkReview(textField(edit.title)&&textField(edit.criterion),'Нужны название и критерий навыка');
  const d=cloneJSON(w.catalog),{nodes,skills,branches}=indexes(d),p=item.proposal;
  let parent=edit.parent,created=false;
  checkReview(parent==='@new'||!!nodes[parent],'Выберите родительский узел');
  const pre=(Array.isArray(p.prerequisites)?p.prerequisites:[]).map(x=>{
    const ref=typeof x==='string'?x:x?.id;
    return {original_id:ref||null,id:resolveProposedRef(w,item,ref),reason:typeof x==='object'&&x?textField(x.reason):'',basis:typeof x==='object'&&x?x.basis||'inferred':'inferred',confidence:typeof x==='object'&&x?x.confidence||null:null,at_level:null,min_level:null}
  });
  if(parent==='@new'){
    parent=textField(edit.canonical_id);const title=textField(edit.canonical_title);
    checkReview(/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(parent)&&!nodes[parent]&&!skills[parent],'Укажите новый уникальный канонический ID (например set.example)');
    checkReview(title&&!d.canonical_skills.some(n=>normalizeTitle(n.title)===normalizeTitle(title)),'Пустое или совпадающее название канонического узла');
    checkReview(!!branches[edit.branch],'Выберите ветвь');
    const preParents=[...new Set(pre.filter(x=>x.id).map(x=>skills[x.id]?.parent||x.id))];
    const n={id:parent,kind:'canonical',title,branch_id:edit.branch,scope:'school_curriculum_cross_branch',grade_band_estimate:null,profile_estimate:'extension',existing_canonical_candidates:[],long_term_target_proposal:null,exam_target:null,status:'draft',validated:false,children:[],prerequisites:preParents.map(id=>({id,at_level:null,min_level:null,relation:'candidate',reason:'Предложено в отчёте книги; порог и необходимость не подтверждены.'})),applications_external:[],source_candidates:[],source_mapping_status:'book_report_candidate',navigation_depth:1,applications_in_catalog:[],domain_id:d.domain_id};
    d.canonical_skills.push(n);nodes[parent]=n;created=true
  }
  const node=nodes[parent];checkReview(!node.children.some(c=>normalizeTitle(c.title)===normalizeTitle(edit.title)),'Такое название уже есть в выбранной карточке. Проверьте дубликат.');
  let i=1,id;do{id='draft.'+parent+'.s'+String(i++).padStart(2,'0')}while(skills[id]||nodes[id]);
  const child={id,title:textField(edit.title),scope_note:textField(edit.criterion),levels:null,level_validated:{'1':false,'2':false,'3':false},status:'draft',validated:false,educational_scope:'extension',proposal_source:{proposal_id:p.proposal_id,book:item.book,evidence:Array.isArray(p.evidence)?p.evidence:[],scope:textField(p.scope),action:textField(p.action),report_catalog_version:item.report_catalog_version},prerequisite_proposals:pre};
  node.children.push(child);node.validated=false;delete node.validation;
  // Only precisely identified elementary prerequisites become graph candidates. Unknown thresholds stay null.
  for(const dep of [...new Map(pre.filter(x=>x.id&&skills[x.id]).map(x=>[x.id,x])).values()])d.elementary_dependency_candidates.push({target_id:id,prerequisite_id:dep.id,at_level:null,min_level:null,relation:'candidate',reason:dep.reason||'Пререквизит предложена в отчёте книги; требуется проверка.'});
  rebuildDerived(d);
  w.catalog=d;w.decisions[item.key]={state:'accepted',skill_id:id,canonical_id:parent,created_canonical:created,reviewer:textField(w.reviewer)||null,at:new Date().toISOString()};
  return w.decisions[item.key]
}
function setValidation(w,id,value,reviewer){
  checkReview(typeof value==='boolean'&&textField(reviewer),'Укажите имя проверяющего');
  const d=cloneJSON(w.catalog);let found=null;
  for(const n of d.canonical_skills){if(n.id===id)found=n;for(const c of n.children)if(c.id===id)found=c}
  checkReview(!!found,'Навык не найден: '+id);found.validated=value;
  if(value)found.validation={reviewer:textField(reviewer),reviewed_at:new Date().toISOString()};
  else delete found.validation;
  rebuildDerived(d);w.catalog=d
}

function setLevel(w,id,k,value,reviewer,validated){
  checkReview(['1','2','3'].includes(k),'Неизвестный уровень');
  const d=cloneJSON(w.catalog),c=d.canonical_skills.flatMap(n=>n.children).find(c=>c.id===id);
  checkReview(!!c,'Навык не найден');
  c.level_validated=c.level_validated||{'1':false,'2':false,'3':false};
  c.level_validation=c.level_validation||{};
  if(value!==undefined){
    const t=textField(value);
    const old=c.levels?.[k]||'';
    if(t!==old){
      c.levels=c.levels||{'1':null,'2':null,'3':null};
      c.levels[k]=t||null;
      if(!Object.values(c.levels).some(Boolean))c.levels=null;
      c.level_validated[k]=false;delete c.level_validation[k]
    }
  }
  if(validated!==undefined){
    checkReview(!validated||!!c.levels?.[k],'Сначала задайте описание уровня');
    checkReview(!validated||textField(reviewer),'Укажите имя проверяющего');
    c.level_validated[k]=validated;
    if(validated)c.level_validation[k]={reviewer:textField(reviewer),reviewed_at:new Date().toISOString()};
    else delete c.level_validation[k]
  }
  if(!Object.keys(c.level_validation).length)delete c.level_validation;
  rebuildDerived(d);w.catalog=d
}
function rubricMarkup(c){
  return '<div class="rubric">'+['1','2','3'].map(k=>{
    const v=c.levels?.[k]||'',checked=c.level_validated?.[k]===true;
    return '<div><b>Уровень '+k+'</b><span>'+esc(v||'Описание не задано')+'</span><label class="validation-line"><input type="checkbox" data-level-validate="'+esc(c.id)+'" data-level="'+k+'" '+(checked?'checked ':'')+(!v?'disabled ':'')+'> '+(checked?'Рубрика проверена':'Рубрика не проверена')+'</label>'+(c.level_validation?.[k]?.reviewer?'<small>'+esc(c.level_validation[k].reviewer)+'</small>':'')+'<details><summary class="faint">Изменить описание</summary><textarea data-level-text="'+esc(c.id)+'" data-level="'+k+'" rows="3">'+esc(v)+'</textarea><button class="action" data-save-level="'+esc(c.id)+'" data-level="'+k+'">Сохранить описание</button></details></div>'
  }).join('')+'</div>'
}

function packageFromCatalog(basePackage,d,baseVersion){
  const p=cloneJSON(basePackage);
  p.catalog_version=d.catalog_version;
  if(d.catalog_version!==baseVersion){p.base_catalog_version=baseVersion;p.catalog_source_commit=null;p.catalog_status='local_draft_review_only'}
  p.map.branches=cloneJSON(d.branches);p.map.statistics=cloneJSON(d.statistics);
  p.map.canonical_skills=d.canonical_skills.map(n=>{const x=cloneJSON(n);delete x.existing_canonical_candidates;delete x.long_term_target_proposal;delete x.exam_target;return x});
  p.map.elementary_dependency_candidates=cloneJSON(d.elementary_dependency_candidates);p.map.conditional_dependency_candidates=cloneJSON(d.conditional_dependency_candidates);
  return p
}
function markWorkspaceChanged(w){w.catalog.catalog_version=w.base_catalog_version+'+local.'+Date.now().toString(36)+'.'+Math.random().toString(36).slice(2,8)}
function downloadJSON(name,data){const blob=new Blob([JSON.stringify(data,null,2)+'\n'],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
let proposalActive='',workspaceLoadWarning='';
function loadWorkspace(base){
  try{const raw=localStorage.getItem(KC_REVIEW_KEY);if(raw)return checkWorkspace(JSON.parse(raw),base)}
  catch(e){workspaceLoadWarning='Локальный черновик не загружен: '+e.message+' Старые данные не удалены.'}
  return freshWorkspace(base)
}
function saveWorkspace(){
  try{localStorage.setItem(KC_REVIEW_KEY,JSON.stringify(W));return 'Сохранено в браузере (не на GitHub).'}
  catch(e){return 'Хранилище недоступно или заполнено. Скачайте рабочий каталог; данные пока только на странице.'}
}
function refreshWorkspace(changed){
  if(changed)markWorkspaceChanged(W);
  D=W.catalog;reindex();renderStats();renderAreas();renderList();renderDetail();renderProposals();
  $('proposalMessage').textContent=saveWorkspace()
}
function validationMarkup(id,validated,validation){
  return '<div class="validation-line"><label><input type="checkbox" data-validate="'+esc(id)+'" '+(validated?'checked':'')+'> '+(validated?'Проверено экспертом':'Не проверено экспертом')+'</label>'+(validation?.reviewer?'<span class="faint"> · '+esc(validation.reviewer)+'</span>':'')+'</div>'
}
function proposalStatus(key){return W.decisions[key]?.state||'pending'}
function showProposalPage(show){$('proposalPage').hidden=!show;$('mapPage').hidden=show;if(show)renderProposals()}
function renderProposals(){
  const q=$('proposalSearch').value.toLowerCase(),filter=$('proposalFilter').value;
  const entries=W.proposals.filter(x=>(!filter||proposalStatus(x.key)===filter)&&(!q||[x.book.title,x.proposal.title,x.proposal.proposal_id,...x.related_ids].join(' ').toLowerCase().includes(q)));
  const accepted=W.proposals.filter(x=>proposalStatus(x.key)==='accepted').length;
  const pending=W.proposals.filter(x=>proposalStatus(x.key)==='pending').length;
  $('proposalCounts').textContent='Всего: '+W.proposals.length+' · К рассмотрению: '+pending+' · Принято: '+accepted+' · Остальные: '+(W.proposals.length-pending-accepted);
  if(!entries.some(x=>x.key===proposalActive))proposalActive=entries[0]?.key||'';
  const labels={pending:'К рассмотрению',accepted:'Принято',deferred:'Отложено',rejected:'Отклонено',revise:'Уточнить'};
  $('proposalList').innerHTML=entries.map(x=>'<button class="node '+(x.key===proposalActive?'selected':'')+'" data-proposal="'+esc(x.key)+'">'+esc(x.proposal.title)+'<span>'+esc(x.book.title)+' · '+labels[proposalStatus(x.key)]+'</span></button>').join('')||'<p class="empty">Импортируйте JSON-отчёт книги или измените фильтр.</p>';
  const item=entries.find(x=>x.key===proposalActive);
  if(!item){$('proposalDetail').innerHTML='<p class="faint">Нет выбранного предложения.</p>';return}
  const p=item.proposal,decision=W.decisions[item.key],preset=presetPlacement[p.proposal_id]||{},related=item.related_ids.filter(id=>M[id]);
  const relatedNodes=[...new Set([...related,...(preset.parent&&M[preset.parent]?[preset.parent]:[])])];
  const deps=(Array.isArray(p.prerequisites)?p.prerequisites:[]).map(x=>{const id=typeof x==='string'?x:x?.id;const mapped=resolveProposedRef(W,item,id);return '<div class="edge"><b>'+esc(mapped?(E[mapped]?.title||M[mapped]?.title||mapped):id||'Не указан')+'</b><div class="id">'+esc(mapped||id||'')+'</div><p>'+esc(typeof x==='object'&&x?x.reason||'':'')+'</p>'+(mapped?'':'<span class="faint">Не разрешена; сохранится как предложение связи, не обязательная пререквизит.</span>')+'</div>'}).join('');
  let h='<h2>'+esc(p.title)+'</h2><div class="id">'+esc(p.proposal_id)+'</div><p class="faint">'+esc(item.book.title)+' · '+esc(item.report_catalog_version)+' · '+esc(labels[proposalStatus(item.key)])+'</p>';
  if(item.report_catalog_version!==W.base_catalog_version&&item.report_catalog_version!==D.catalog_version)h+='<p class="notice">Отчёт другой версии. Сверьте ID и границы перед принятием.</p>';
  h+='<p><b>Действие:</b> '+esc(p.action||p.criterion)+'</p><p><b>Критерий:</b> '+esc(p.criterion||p.action)+'</p><p><b>Границы:</b> '+esc(p.scope||'Не указаны')+'</p><h3>Источники</h3>'+(Array.isArray(p.evidence)?p.evidence:[]).map(e=>'<p class="faint">'+esc([e.chapter,e.section,e.printed_page==null?'':'с. '+e.printed_page].filter(Boolean).join(' · '))+' — '+esc(e.reason)+'</p>').join('')+'<h3>Предложенные пререквизиты</h3>'+(deps||'<p class="faint">Не указаны</p>')+'<h3>Связанные карточки для проверки дублей</h3>'+relatedNodes.map(id=>'<div class="child"><b>'+esc(M[id].title)+'</b><div class="id">'+esc(id)+'</div>'+M[id].children.map(c=>'<p>'+esc(c.title)+' · '+esc(c.scope_note)+'</p>').join('')+'</div>').join('');
  if(decision?.state==='accepted'){h+='<p><b>Добавлено в локальный каталог:</b> '+esc(decision.skill_id)+'</p><button class="action" id="openAccepted">Открыть карточку</button>';$('proposalDetail').innerHTML=h;$('openAccepted').onclick=()=>{showProposalPage(false);go(decision.canonical_id)};return}
  const selected=preset.parent&&M[preset.parent]?preset.parent:preset.parent==='@new'?'@new':'';
  h+='<h3>Размещение и согласование</h3><p class="faint">Решение о включении не является экспертной валидацией. Проверьте соседние умения и отредактируйте формулировку.</p><label>Родительский узел<select id="proposalParent"><option value="">Выберите карточку</option><option value="@new" '+(selected==='@new'?'selected':'')+'>+ Новый канонический узел</option>'+N.map(n=>'<option value="'+esc(n.id)+'" '+(selected===n.id?'selected':'')+'>'+esc(B[n.branch_id].title+' / '+n.title+' ('+n.id+')')+'</option>').join('')+'</select></label><div id="newParentFields"><label>Канонический ID<input id="proposalCanonicalId" value="'+esc(preset.id||'')+'"></label><label>Название канонического узла<input id="proposalCanonicalTitle" value="'+esc(preset.canonical||'')+'"></label><label>Ветвь<select id="proposalBranch"><option value="">Выберите ветвь</option>'+D.branches.map(b=>'<option value="'+esc(b.id)+'" '+(preset.branch===b.id?'selected':'')+'>'+esc(b.title)+'</option>').join('')+'</select></label></div><div id="parentPreview"></div><label>Название элементарного навыка<input id="proposalSkillTitle" value="'+esc(preset.title||p.title)+'"></label><label>Критерий / границы навыка<textarea id="proposalCriterion">'+esc(p.criterion||p.action)+'</textarea></label><div class="review-controls"><button class="action primary" id="acceptProposal">Принять в черновик</button><button class="action" id="deferProposal">Отложить</button><button class="action" id="reviseProposal">Уточнить</button><button class="action" id="rejectProposal">Отклонить</button></div>';
  $('proposalDetail').innerHTML=h;
  function preview(){const id=$('proposalParent').value;$('newParentFields').hidden=id!=='@new';$('parentPreview').innerHTML=M[id]?'<div class="child"><b>До: '+esc(M[id].title)+'</b>'+M[id].children.map(c=>'<p>'+esc(c.title)+'</p>').join('')+'<b>После: + '+esc($('proposalSkillTitle').value)+'</b></div>':id==='@new'?'<p class="faint">Будет создан новый канонический узел с одним элементарным навыком.</p>':''}
  $('proposalParent').onchange=preview;$('proposalSkillTitle').oninput=preview;preview();
  $('acceptProposal').onclick=()=>{try{acceptProposal(W,item,{parent:$('proposalParent').value,canonical_id:$('proposalCanonicalId').value,canonical_title:$('proposalCanonicalTitle').value,branch:$('proposalBranch').value,title:$('proposalSkillTitle').value,criterion:$('proposalCriterion').value});refreshWorkspace(true)}catch(e){$('proposalMessage').textContent=e.message}};
  for(const [button,state] of [['deferProposal','deferred'],['reviseProposal','revise'],['rejectProposal','rejected']])$(button).onclick=()=>{W.decisions[item.key]={state,reviewer:textField(W.reviewer)||null,at:new Date().toISOString()};renderProposals();$('proposalMessage').textContent=saveWorkspace()}
}
function initProposalUI(){
  $('reviewerName').value=W.reviewer||'';
  $('reviewerName').onchange=()=>{W.reviewer=$('reviewerName').value;$('proposalMessage').textContent=saveWorkspace()};
  $('navMap').onclick=()=>showProposalPage(false);$('navProposals').onclick=()=>showProposalPage(true);
  $('proposalSearch').oninput=renderProposals;$('proposalFilter').onchange=renderProposals;
  $('proposalFile').onchange=async()=>{try{const file=$('proposalFile').files[0];if(!file)return;const data=JSON.parse(await file.text());const result=importBookReport(W,data);renderProposals();$('proposalMessage').textContent='Добавлено: '+result.added+'; уже были: '+result.duplicates+'. '+(result.mismatch?'Версия отчёта отличается; проверьте сопоставления. ':'')+saveWorkspace()}catch(e){$('proposalMessage').textContent='Ошибка импорта: '+e.message}finally{$('proposalFile').value=''}};
  $('exportWorkspace').onclick=()=>downloadJSON('catalog-review.json',W);
  $('restoreWorkspace').onchange=async()=>{try{const f=$('restoreWorkspace').files[0];if(!f)return;const w=checkWorkspace(JSON.parse(await f.text()),BASE);if(!confirm('Заменить текущий локальный черновик импортированным?'))return;W=w;$('reviewerName').value=W.reviewer||'';refreshWorkspace(false)}catch(e){$('proposalMessage').textContent=e.message}finally{$('restoreWorkspace').value=''}};
  document.addEventListener('click',e=>{const t=e.target.closest('[data-proposal]');if(t){proposalActive=t.dataset.proposal;renderProposals()}});
  document.addEventListener('change',e=>{const t=e.target.closest('[data-validate]');if(!t)return;try{setValidation(W,t.dataset.validate,t.checked,$('reviewerName').value);refreshWorkspace(true);$('validationMessage').textContent='Экспертная отметка сохранена локально.'}catch(err){t.checked=!t.checked;$('validationMessage').textContent=err.message}});
  document.addEventListener('change',e=>{const t=e.target.closest('[data-level-validate]');if(!t)return;try{setLevel(W,t.dataset.levelValidate,t.dataset.level,undefined,$('reviewerName').value,t.checked);refreshWorkspace(true);$('validationMessage').textContent='Отметка рубрики сохранена локально.'}catch(err){t.checked=!t.checked;$('validationMessage').textContent=err.message}});
  document.addEventListener('click',e=>{const t=e.target.closest('[data-save-level]');if(!t)return;try{const input=t.parentElement.querySelector('[data-level-text]');setLevel(W,t.dataset.saveLevel,t.dataset.level,input.value,$('reviewerName').value,undefined);refreshWorkspace(true);$('validationMessage').textContent='Описание сохранено; изменённая рубрика требует повторной проверки.'}catch(err){$('validationMessage').textContent=err.message}});
  renderProposals();if(workspaceLoadWarning)$('proposalMessage').textContent=workspaceLoadWarning
}
