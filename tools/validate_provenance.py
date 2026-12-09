"""Verify external provenance without granting expert validation."""
import csv,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def validate_provenance(catalog, provenance):
    if provenance.get('schema_version')!=1: raise ValueError('Unknown provenance schema')
    ids={c['id'] for n in catalog['canonical_skills'] for c in n['children']}
    sources=provenance['sources']
    external={}
    for sid,s in sources.items():
        path=ROOT/s['local_path']
        with (path/'data/skills.csv').open(encoding='utf-8',newline='') as stream:
            records=list(csv.DictReader(stream))
        slugs={r['slug'] for r in records}
        if len(slugs)!=len(records):raise ValueError('Duplicate external ID')
        with (path/'data/prerequisites.csv').open(encoding='utf-8',newline='') as stream:
            edges=list(csv.DictReader(stream))
        if any(e['skill_slug'] not in slugs or e['requires_slug'] not in slugs for e in edges):raise ValueError('Broken external dependency')
        if not all(s.get(k) for k in ('attribution','license','license_url','url','commit')):raise ValueError('Missing attribution')
        external[sid]=slugs
    for i,e in provenance['entries'].items():
        if i not in ids:raise ValueError('Unknown local ID '+i)
        if 'origin' in e and e['origin']!='AI generated':raise ValueError('Unknown origin')
        for r in e.get('references',[]):
            if r['source_id'] not in external or not set(r['external_ids'])<=external[r['source_id']] or not r['external_ids']:raise ValueError('Broken source reference '+i)
            if r['review_status']!='draft' or r['relation']!='partial_overlap' or not r['reason']:raise ValueError('Invalid draft mapping '+i)
    return True
if __name__=='__main__':
    d=json.loads((ROOT/'data/domains/mathematics/school.json').read_text(encoding='utf-8'))
    p=json.loads((ROOT/'data/provenance/elementary.json').read_text(encoding='utf-8'))
    validate_provenance(d,p);print('Provenance OK')
