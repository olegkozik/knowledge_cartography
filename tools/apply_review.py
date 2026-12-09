"""Apply a reviewed local workspace. Run only as a trusted catalog maintainer.

Dry run by default. This is not a mathematical expert review or authorization system.
"""
import argparse
import copy
import json
from pathlib import Path
from validate import load, validate, require, ROOT
from build import build

def by_id(items):
    return {x['id']: x for x in items}

def without(obj, keys):
    return {k:v for k,v in obj.items() if k not in keys}

def prepare(workspace, base, manifest, version):
    require(workspace.get('package_type')=='knowledge_cartography_catalog_review' and workspace.get('schema_version')==1, 'Wrong review format')
    require(workspace.get('base_catalog_version')==base['catalog_version'], 'Stale base version; review and rebase first')
    require(isinstance(version,str) and version.strip() and version!=base['catalog_version'] and '+local.' not in version, 'Supply a new published catalog version')
    d=copy.deepcopy(workspace['catalog'])
    require(d['catalog_version']==base['catalog_version'] or d['catalog_version'].startswith(base['catalog_version']+'+local.'), 'Unexpected local version')
    validate(d,manifest)
    require(without(d, {'canonical_skills','elementary_dependency_candidates','navigation_topological_order','statistics','catalog_version'})==without(base, {'canonical_skills','elementary_dependency_candidates','navigation_topological_order','statistics','catalog_version'}), 'Unexpected edits outside review scope')
    old,new=by_id(base['canonical_skills']),by_id(d['canonical_skills'])
    for ident,n in old.items():
        require(ident in new, 'Removed canonical ID '+ident)
        nn=new[ident]
        ignored={'children','applications_in_catalog','navigation_depth','validated','validation'}
        require(without(n,ignored)==without(nn,ignored), 'Existing canonical fields edited: '+ident)
        kids=by_id(nn['children'])
        for c in n['children']:
            require(c['id'] in kids,'Removed or moved skill '+c['id'])
            ignored={'validated','validation','levels','level_validated','level_validation'}
            nc=kids[c['id']]
            require(without(c,ignored)==without(nc,ignored),'Existing skill content edited: '+c['id'])
            for k in ('1','2','3'):
                if (c['levels'] or {}).get(k)!=(nc['levels'] or {}).get(k) and nc['level_validated'][k]:
                    require(nc.get('level_validation',{}).get(k)!=c.get('level_validation',{}).get(k),'Changed rubric requires fresh review '+c['id'])
    for edge in base['elementary_dependency_candidates']:
        require(edge in d['elementary_dependency_candidates'],'Removed existing elementary edge')
    d['catalog_version']=version
    validate(d,manifest)
    return d

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('workspace',type=Path)
    parser.add_argument('--version',required=True)
    parser.add_argument('--apply',action='store_true',help='Write reviewed catalog, rebuild export/viewer, and save rebased workspace')
    args=parser.parse_args()
    w=json.loads(args.workspace.read_text(encoding='utf-8'))
    base,manifest=load()
    d=prepare(w,base,manifest,args.version)
    print(json.dumps(d['statistics'],ensure_ascii=False,indent=2))
    print('Structural checks passed. Expert flags remain human assertions.')
    if not args.apply:
        print('Dry run; no files changed. Inspect the proposal decisions before using --apply.')
        return
    path=next(x['catalog'] for x in manifest['domains'] if x['id']==d['domain_id'])
    rebased=copy.deepcopy(w)
    rebased['base_catalog_version']=d['catalog_version']
    rebased['catalog']=d
    out=args.workspace.with_name(args.workspace.stem+'-rebased.json')
    require(not out.exists(),'Rebased output already exists: '+str(out))
    (ROOT/path).write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    build()
    out.write_text(json.dumps(rebased,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print('Updated catalog, book package and viewer. Git commit/push is separate.')
    print('Restore this workspace to retain the remaining proposal queue: '+str(out))

if __name__=='__main__':
    main()
