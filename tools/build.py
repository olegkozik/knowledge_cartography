"""Build a standalone offline browser viewer from the data and template."""
import json
import hashlib
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]

def json_for_html(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c').replace('>', '\\u003e').replace('&', '\\u0026')

def build():
    manifest = json.loads((ROOT / 'data/manifest.json').read_text(encoding='utf-8'))
    path = next(x['catalog'] for x in manifest['domains'] if x['id'] == 'mathematics')
    catalog = json.loads((ROOT / path).read_text(encoding='utf-8'))
    package = json.loads((ROOT / 'exports/book-analysis-pilot.json').read_text(encoding='utf-8'))
    # Synchronize the downloadable package with the published catalog.
    if package['catalog_version'] != catalog['catalog_version']:
        package['catalog_source_commit'] = None
    package['catalog_version'] = catalog['catalog_version']
    package['map'].update({k: catalog[k] for k in ('branches','statistics','elementary_dependency_candidates','conditional_dependency_candidates')})
    package['map']['canonical_skills'] = [{k:v for k,v in n.items() if k not in ('existing_canonical_candidates','long_term_target_proposal','exam_target')} for n in catalog['canonical_skills']]
    package['map']['domains'] = manifest['domains']
    package['map']['interdisciplinary'] = manifest['interdisciplinary']
    if 'revision' in catalog:
        package['map']['revision'] = catalog['revision']
    else:
        package['map'].pop('revision', None)
    if 'review_candidates' in catalog:
        package['map']['review_candidates'] = catalog['review_candidates']
    else:
        package['map'].pop('review_candidates', None)
    package['catalog_digest'] = hashlib.sha256(json.dumps(package['map'], ensure_ascii=False, indent=2, sort_keys=True).encode()).hexdigest()
    # Provenance metadata is separate from the assessed map snapshot/digest.
    package['elementary_provenance'] = json.loads((ROOT / 'data/provenance/elementary.json').read_text(encoding='utf-8'))
    (ROOT / 'exports/book-analysis-pilot.json').write_text(json.dumps(package, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    html = (ROOT / 'web/template.html').read_text(encoding='utf-8')
    external = json.loads((ROOT / 'external/catalog-browser.json').read_text(encoding='utf-8'))
    remote = json.loads((ROOT / 'external/remote-sources.json').read_text(encoding='utf-8'))
    skill_map = json.loads((ROOT / 'data/skill-map-v2.json').read_text(encoding='utf-8'))
    for key, obj in [('__SKILL_MAP_JSON__',skill_map), ('__EXTERNAL_CATALOG_JSON__',external), ('__EXTERNAL_REMOTE_JSON__',remote)]:
        if html.count(key) != 1:
            raise ValueError(f'Expected exactly one placeholder {key}')
        html = html.replace(key, json_for_html(obj))
    if html.count('__EXTERNAL_JS__') != 1:
        raise ValueError('Expected one external catalog script placeholder')
    html = html.replace('__EXTERNAL_JS__', (ROOT / 'web/external.js').read_text(encoding='utf-8'))
    (ROOT / 'index.html').write_text(html, encoding='utf-8')
    print('Built index.html')

if __name__ == '__main__':
    build()
