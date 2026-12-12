"""Structural validation; does not certify mathematical or pedagogical correctness."""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]

def unique(items, label, key='id'):
    ids = [x[key] for x in items]
    if len(set(ids)) != len(ids):
        raise ValueError(f'Duplicate {label} ID')
    return set(ids)

def require(condition, msg):
    if not condition:
        raise ValueError(msg)

def acyclic(graph, label):
    visiting, done = set(), set()
    def visit(node):
        if node in visiting:
            raise ValueError(f'Cycle in {label}: {node}')
        if node in done:
            return
        visiting.add(node)
        for p in graph[node]:
            visit(p)
        visiting.remove(node)
        done.add(node)
    for node in graph:
        visit(node)

def validate(d, manifest):
    require(d['schema_version']==1 and manifest['schema_version']==1,'Unsupported schema')
    domains=unique(manifest['domains'],'domain')
    unique(manifest['interdisciplinary'],'interdisciplinary direction')
    math=next(x for x in manifest['domains'] if x['id']==d['domain_id'])
    areas=unique(math['areas'],'area')
    bs=unique(d['branches'],'branch')
    assigned=[b for a in math['areas'] for b in a['branches']]
    require(set(assigned)==bs and len(assigned)==len(bs),'Branch assignment mismatch')
    for direction in manifest['interdisciplinary']:
        require(set(direction['related_domains'])<=domains,'Unknown related domain')
        require(set(direction['related_areas'])<=areas,'Unknown related area')
    for book in manifest['book_candidates']:
        require(book['area'] in areas,'Unknown book area')
    nodes=d['canonical_skills']; ids=unique(nodes,'canonical'); kids=[c for n in nodes for c in n['children']]; eids=unique(kids,'elementary')
    require(not ids & eids,'ID overlap')
    require(all(n['domain_id']==d['domain_id'] for n in nodes),'Domain mismatch')
    graph={}; reverse={i:set() for i in ids}; elementary={i:set() for i in eids}
    for n in nodes:
        require(n['branch_id'] in bs,'Unknown branch '+n['id'])
        require(set(n['source_candidates'])<=set(d['sources']),'Unknown source '+n['id'])
        require(all(s['source_id'] in d['sources'] for s in n.get('source_notes',[])),'Unknown source note')
        require(n['children'],'Empty canonical node '+n['id'])
        require(type(n.get('validated')) is bool,'Missing expert validation flag '+n['id'])
        if n['validated']:
            require(isinstance(n.get('validation'),dict) and bool(n['validation'].get('reviewer')) and bool(n['validation'].get('reviewed_at')),'Missing review provenance '+n['id'])
        pre=[p['id'] for p in n['prerequisites']]
        require(len(pre)==len(set(pre)) and set(pre)<=ids and n['id'] not in pre,'Invalid prerequisite '+n['id'])
        graph[n['id']]=pre
        for p in n['prerequisites']:
            require((p['at_level'] in (1,2,3) and p['min_level'] in (1,2,3)) or (p.get('relation')=='candidate' and p['at_level'] is None and p['min_level'] is None),'Invalid canonical level')
            reverse[p['id']].add(n['id'])
        for c in n['children']:
            require(type(c.get('validated')) is bool,'Missing expert validation flag '+c['id'])
            if c['validated']:
                require(isinstance(c.get('validation'),dict) and bool(c['validation'].get('reviewer')) and bool(c['validation'].get('reviewed_at')),'Missing review provenance '+c['id'])
            require(c['scope_note'].strip() and c['title'].strip(),'Empty elementary criterion')
            require(c['levels'] is None or (isinstance(c['levels'],dict) and set(c['levels'])=={'1','2','3'} and any(c['levels'].values()) and all(v is None or isinstance(v,str) and v.strip() for v in c['levels'].values())),'Invalid rubric '+c['id'])
            flags=c.get('level_validated')
            require(isinstance(flags,dict) and set(flags)=={'1','2','3'} and all(type(v) is bool for v in flags.values()),'Invalid level flags '+c['id'])
            provenance=c.get('level_validation',{})
            require(isinstance(provenance,dict) and set(provenance)=={k for k,v in flags.items() if v},'Invalid level review provenance '+c['id'])
            for k,checked in flags.items():
                if checked:
                    require(bool((c['levels'] or {}).get(k)) and isinstance(provenance[k],dict) and bool(provenance[k].get('reviewer')) and bool(provenance[k].get('reviewed_at')),'Cannot validate missing level or provenance '+c['id'])
    for n in nodes:
        require(set(n['applications_in_catalog'])==reverse[n['id']],'Reverse links mismatch '+n['id'])
    acyclic(graph,'canonical navigation')
    for e in d['elementary_dependency_candidates']:
        a,b=e['target_id'],e['prerequisite_id']
        require(a in eids and b in eids and a!=b,'Invalid elementary edge')
        require(b not in elementary[a],'Duplicate elementary edge')
        require((e['at_level'] in (1,2,3) and e['min_level'] in (1,2,3)) or (e.get('relation')=='candidate' and e['at_level'] is None and e['min_level'] is None),'Invalid elementary level')
        elementary[a].add(b)
    acyclic(elementary,'elementary candidates')
    for e in d['conditional_dependency_candidates']:
        require(e['target_id'] in ids and e['prerequisite_id'] in ids and e['target_id']!=e['prerequisite_id'],'Invalid conditional edge')
        require(e['condition'].strip(),'Missing condition')
    order=d['navigation_topological_order']; require(set(order)==ids and len(order)==len(ids),'Invalid topological order')
    pos={x:i for i,x in enumerate(order)}
    require(all(pos[p]<pos[n] for n,ps in graph.items() for p in ps),'Topological order violates edge')
    stats={'canonical_count':len(nodes),'school_foundation_count':sum(n['scope']=='school_foundation' for n in nodes),'cross_branch_count':sum(n['scope']!='school_foundation' for n in nodes),'elementary_count':len(kids),'canonical_edge_count':sum(map(len,graph.values())),'elementary_edge_count':len(d['elementary_dependency_candidates']),'conditional_edge_count':len(d['conditional_dependency_candidates']),'level_rubric_count':sum(c['levels'] is not None for c in kids)}
    stats.update(validated_canonical_count=sum(n['validated'] for n in nodes),validated_elementary_count=sum(c['validated'] for c in kids),validated_level_count=sum(sum(c['level_validated'].values()) for c in kids))
    require(all(d['statistics'][k]==v for k,v in stats.items()),'Stale statistics')
    for c in kids:
        abilities=c.get('abilities',[])
        require(isinstance(abilities,list),'Invalid abilities')
        unique(abilities,'ability in '+c['id'],key='key')
        for a in abilities:
            require(isinstance(a.get('criterion'),str) and bool(a['criterion'].strip()) and type(a.get('validated')) is bool,'Invalid ability criterion')
            if 'levels' in a:
                require(set(a['levels'])=={'1','2','3'} and all(isinstance(v,str) and v.strip() for v in a['levels'].values()),'Invalid ability rubrics')
                require(a.get('level_validated')=={'1':False,'2':False,'3':False},'Ability level review not implemented')
    revision=d.get('revision',{})
    archived=revision.get('historical_skills',{})
    if archived:
        require(not set(archived)&(ids|eids),'Historical IDs overlap active catalogue')
        replacements=revision['superseded']
        require(set(archived)==set(replacements),'Historical migration mismatch')
        for sid,record in archived.items():
            require(record['canonical_id'] in ids and record['skill']['id']==sid,'Invalid historical definition')
            require(replacements[sid] and len(replacements[sid])==len(set(replacements[sid])) and set(replacements[sid])<=eids|set(archived),'Invalid historical successors')
        acyclic({i:[j for j in replacements.get(i,[]) if j in archived] for i in archived},'historical migration')
        for version,source_ids in revision['report_skill_ids'].items():
            require(version in revision['compatible_report_digests'] and len(source_ids)==len(set(source_ids)) and set(source_ids)<=eids|set(archived),'Invalid source snapshot ID set')
        require(set(revision['report_skill_ids'])==set(revision['compatible_report_digests']),'Missing historical source ID set')
    if revision.get('kind')=='live_semantic_rename':
        import re
        require(all(not i.startswith('draft.') and not re.search(r'\.[sc]\d+$',i) for i in ids|eids),'Invalid active semantic ID')
        require(all('status' not in n for n in nodes+kids),'Active skill status must not exist')
        renames=revision['pure_renames']
        require(isinstance(renames,dict) and len(renames)==len(set(renames.values())) and set(renames)<=set(archived) and set(renames.values())<=eids,'Invalid pure renames')
        active={c['id']:(n['id'],c) for n in nodes for c in n['children']}
        # A pure rename was exact at its historical transition. A later
        # reviewed extension must explicitly preserve that earlier criterion.
        # This is not permission to move an old grade to the extended rubric.
        original_criteria={}
        for version,entry in revision.get('criterion_changes',{}).items():
            require(version==d['catalog_version'] or version in revision['compatible_report_digests'],'Unknown criterion revision')
            previous=entry.get('previous_version')
            require(previous in revision['compatible_report_digests'] and isinstance(entry.get('skills'),dict) and bool(entry.get('policy')),'Invalid criterion revision')
            for sid,change in entry['skills'].items():
                require(sid in active and sid in revision['report_skill_ids'][previous],'Unknown criterion revision ID')
                old=change.get('previous',{})
                require(change.get('relation')=='criterion_extended' and bool(change.get('assessment_policy')) and bool(change.get('applicable_evidence')),'Missing criterion migration policy')
                require(set(old)=={'title','scope_note','levels'} and all(isinstance(old[k],str) and old[k].strip() for k in ('title','scope_note')) and isinstance(old['levels'],dict) and set(old['levels'])=={'1','2','3'},'Invalid previous criterion')
                original_criteria.setdefault(sid,old)
        for old,new in renames.items():
            record=archived[old];parent,leaf=active[new]
            require(replacements[old]==[new] and record['canonical_id']==parent,'Invalid rename successor')
            earlier=original_criteria.get(new,leaf)
            require(all(record['skill'].get(k)==earlier.get(k) for k in ('title','scope_note','levels')),'Pure rename changes criterion')
    candidates=d.get('review_candidates',[])
    unique(candidates,'review candidate',key='key')
    for p in candidates:
        if p['kind']=='dependency':
            require(p['prerequisite_id'] in eids and p['dependent_id'] in eids and p['prerequisite_id']!=p['dependent_id'],'Invalid dependency review candidate')
        elif p['kind']=='skill':
            require(p['proposed_parent_id'] in ids and set(p.get('related_elementary_ids',[]))<=eids,'Invalid skill review candidate')
    return stats

def load():
    manifest=json.loads((ROOT/'data/manifest.json').read_text(encoding='utf-8'))
    path=next(x['catalog'] for x in manifest['domains'] if x['id']=='mathematics')
    return json.loads((ROOT/path).read_text(encoding='utf-8')),manifest

if __name__=='__main__':
    print(json.dumps(validate(*load()),ensure_ascii=False,indent=2)); print('OK — structural validation only')
