"""Validate chapter-index-v2/v3 reports and published source links. No third-party deps."""
import hashlib,json,re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def require(ok,msg):
    if not ok: raise ValueError(msg)
def schema():
    return json.loads((ROOT/'schemas/chapter-index-report.schema.json').read_text(encoding='utf-8'))
def shape(v,s,root,path='$'):
    def ck(ok,msg):require(ok,path+': '+msg)
    if '$ref' in s:
        shape(v,root['$defs'][s['$ref'].split('/')[-1]],root,path);return
    if 'anyOf' in s:
        for alt in s['anyOf']:
            try:shape(v,alt,root,path);return
            except ValueError:pass
        raise ValueError(path+': invalid alternative')
    if 'const' in s:ck(type(v) is type(s['const']) and v==s['const'],'invalid constant')
    if 'enum' in s:ck(any(type(v) is type(x) and v==x for x in s['enum']),'invalid enum')
    t=s.get('type')
    if t:
        ck(type(v) is {'object':dict,'array':list,'string':str,'integer':int,'boolean':bool,'null':type(None)}[t],'expected '+t)
    if t=='object':
        ck(set(s.get('required',[]))<=set(v),'missing fields '+str(sorted(set(s.get('required',[]))-set(v))))
        if s.get('additionalProperties') is False:ck(set(v)<=set(s['properties']),'unexpected fields '+str(sorted(set(v)-set(s['properties']))))
        for k,x in v.items():
            if k in s.get('properties',{}):shape(x,s['properties'][k],root,path+'.'+k)
    elif t=='array':
        ck(len(v)>=s.get('minItems',0),'too few entries')
        if s.get('uniqueItems'):ck(len({json.dumps(x,sort_keys=True) for x in v})==len(v),'duplicate entries')
        for i,x in enumerate(v):shape(x,s['items'],root,path+'['+str(i)+']')
    elif t=='string':
        ck(len(v)>=s.get('minLength',0),'empty string')
        if 'pattern' in s:ck(re.search(s['pattern'],v) is not None,'pattern mismatch')
    elif t=='integer':ck(v>=s.get('minimum',v),'out of range')
def validate_exercise_bank(bank,catalog,chapter,source_id=None):
    s=schema();shape(bank,s['$defs']['exercise_bank'],s)
    require(bank['chapter']==chapter and (source_id is None or bank['source_id']==source_id),'exercise bank source/chapter mismatch')
    m=catalog.get('map',catalog)
    actual=hashlib.sha256(json.dumps(m,ensure_ascii=False,indent=2,sort_keys=True).encode()).hexdigest()
    version=bank['catalog_version']
    expected=actual if version==catalog['catalog_version'] else m.get('revision',{}).get('compatible_report_digests',{}).get(version)
    require(expected is not None and bank['catalog_digest']==expected,'exercise bank catalog snapshot mismatch')
    kids={c['id']:c for n in m['canonical_skills'] for c in n['children']}
    ids=set();locators=set()
    for e in bank['exercises']:
        loc=(e['section'],e['number'])
        require(e['exercise_id'] not in ids and loc not in locators,'duplicate exercise or locator')
        ids.add(e['exercise_id']);locators.add(loc)
        require(e['review_status']!='verified' or e['revision'] is not None,'verified exercise needs revision')
        if bank['content_policy']=='metadata_only':
            require(all(e[k] is None for k in ('statement','answer','solution','solution_origin')) and not e['parts'],'metadata-only bank contains content')
        if bank['content_policy']=='full':
            require(e['statement'] is not None,'full bank lacks statement')
        require(len({p['part_id'] for p in e['parts']})==len(e['parts']),'duplicate exercise part')
        seen=set()
        for link in e['skill_links']:
            sid=link['elementary_id'];key=link['ability_key'];level=link['level']
            require(sid in kids and (sid,key) not in seen,'unknown or duplicate exercise skill link')
            seen.add((sid,key));skill=kids[sid]
            if key is not None:
                ab=next((x for x in skill.get('abilities',[]) if x['key']==key),None)
                require(ab is not None,'unknown exercise ability: '+sid+'/'+key)
                require(level is None or str(level) in (ab.get('levels') or {}),'no ability rubric at requested level')
            else:
                require(level is None or str(level) in (skill.get('levels') or {}),'no skill rubric at requested level')
    require(bank['coverage']!='complete' or bool(ids),'complete exercise bank is empty')
    return len(ids)

def validate_report(d,catalog,s=None):
    s=s or schema();shape(d,s,s)
    m=catalog.get('map',catalog);nodes={n['id']:n for n in m['canonical_skills']};parents={c['id']:n['id'] for n in nodes.values() for c in n['children']};kids={c['id']:c for n in nodes.values() for c in n['children']}
    all_ids=set(nodes)|set(kids);meta=d['chapter_index_meta'];chapter=meta['chapter_number']
    require(d['catalog_version']==catalog['catalog_version'],'catalog version mismatch')
    digest=hashlib.sha256(json.dumps(m,ensure_ascii=False,indent=2,sort_keys=True).encode()).hexdigest()
    require(meta['catalog_digest_sha256'] in (None,digest),'catalog hash mismatch')
    require(not meta['catalog_digest_verified'] or meta['catalog_digest_sha256']==digest,'verified digest missing')
    require(d['coverage']['status']!='unavailable' and d['coverage']['inspected_sections'],'no inspected chapter')
    require(len(d['chapters'])==1 and d['chapters'][0]['chapter']==chapter and d['chapters'][0]['title']==meta['chapter_title'],'chapter mismatch')
    require((meta['request_version']=='chapter-index-v3')==('exercise_bank' in d),'v3 requires exercise_bank; v2 does not carry it')
    if 'exercise_bank' in d:validate_exercise_bank(d['exercise_bank'],catalog,chapter)
    proposals={p['proposal_id']:p for p in d['proposals']};require(len(proposals)==len(d['proposals']),'duplicate proposal ID')
    require(not set(proposals)&all_ids,'proposal collides with existing ID')
    allowed=all_ids|set(proposals)
    def evidence(obj):
        require(all(e['chapter']==chapter for e in obj['evidence']),'evidence outside selected chapter')
    referenced=set();used=set()
    for e in d['prerequisites']+d['outcomes']:
        c=set(e['canonical_ids']);k=set(e['elementary_ids']);p=set(e['proposal_ids'])
        require(c<=set(nodes) and k<=set(kids) and p<=set(proposals),'unknown reference in '+e['title'])
        require({parents[i] for i in k}<=c,'canonical parent mismatch')
        require(e['match']!='exact' or (k and not p),'exact requires existing elementary ID, no proposals')
        require(e['match']!='absent' or not k,'absent cannot reference existing elementary IDs')
        require(k or p or e['match']=='uncertain','no elementary mapping or explicit missing-skill proposal')
        if 'first_use' in e:require(e['first_use']['chapter']==chapter,'first use outside selected chapter')
        evidence(e);referenced|=p;used|=k
    require(referenced==set(proposals),'unlinked proposal')
    branches={b['id'] for b in m['branches']}
    for p in proposals.values():
        ps=p['parent_suggestion'];existing=ps['existing_canonical_id'];new=ps['new_parent']
        require((existing in nodes and new is None) or (existing is None and new is not None and new['branch_id'] in branches),'invalid parent placement')
        require(p['candidate_child']['id']==p['proposal_id'],'candidate ID mismatch')
        require(set(p['nearest_existing_ids'])<=all_ids,'unknown neighboring skill')
        require(len(set(p['candidate_child']['levels'].values()))==3,'identical difficulty criteria')
        for dep in p['prerequisites']+(new['prerequisites'] if new else []):require(dep['id'] in allowed,'unknown prerequisite')
        evidence(p)
    seen=set()
    for r in d['rubric_proposals']:
        i=r['elementary_id'];require(i in used and i not in seen,'unknown/unrelated/duplicate rubric')
        seen.add(i);require(any(r['levels'].values()),'empty rubric proposal')
        for l,v in r['levels'].items():
            require(v is None or not kids[i].get('level_validated',{}).get(l,False),'cannot replace validated rubric')
        evidence(r)
    for i in used:
        missing=[l for l in ('1','2','3') if not (kids[i].get('levels') or {}).get(l)]
        if missing:
            r=next((x for x in d['rubric_proposals'] if x['elementary_id']==i),None)
            require(r is not None and all(r['levels'][l] for l in missing),'missing rubric proposal for '+i)
    for e in d['chapters'][0]['internal_transitions']:
        require(e['from_id'] in allowed and e['to_id'] in allowed and e['from_id']!=e['to_id'],'invalid transition');evidence(e)
    for e in d['catalog_issues']:
        require(e['id_or_proposal'] in allowed,'unknown catalog issue ID');evidence(e)
    for e in d['next_directions']:require(set(e['supporting_ids'])<=allowed,'unknown next-direction ID')
    return {'outcomes':len(d['outcomes']),'prerequisites':len(d['prerequisites']),'proposals':len(proposals),'rubrics':len(seen)}
def validate_section(idx,catalog):
    require(idx.get('package_type')=='knowledge_cartography_section_index' and idx.get('schema_version')==1,'wrong section index')
    revision=catalog['map'].get('revision',{})
    current=idx['catalog_version']==catalog['catalog_version']
    historical=revision.get('report_skill_ids',{}).get(idx['catalog_version'])
    require(current or historical is not None,'section version mismatch')
    parents={c['id']:n['id'] for n in catalog['map']['canonical_skills'] for c in n['children']}
    if not current:
        parents.update({sid:r['canonical_id'] for sid,r in revision.get('historical_skills',{}).items()})
        parents={sid:parent for sid,parent in parents.items() if sid in historical}
    for role in ('outcomes','prerequisites'):
        seen=set()
        for e in idx[role]:
            sid=e['elementary_id'];require(sid in parents and parents[sid]==e['canonical_id'] and sid not in seen,'invalid/duplicate section reference '+sid);seen.add(sid)
    if 'exercise_bank' in idx:validate_exercise_bank(idx['exercise_bank'],catalog,idx['chapter'],idx['source_id'])
    return True
if __name__=='__main__':
    import sys
    catalog=json.loads((ROOT/'exports/book-analysis-pilot.json').read_text(encoding='utf-8'))
    if len(sys.argv)==2:
        print(json.dumps(validate_report(json.loads(Path(sys.argv[1]).read_text(encoding='utf-8-sig')),catalog),ensure_ascii=False))
    else:
        registry=json.loads((ROOT/'indexes/manifest.json').read_text(encoding='utf-8'))
        for source in registry['sources']:
            for section in source['sections']:
                idx=json.loads((ROOT/section['path']).read_text(encoding='utf-8'))
                require(idx['source_id']==source['id'] and idx['chapter']==section['number'],'registry mismatch')
                validate_section(idx,catalog)
        print('Section links OK')
