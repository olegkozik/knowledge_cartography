"""Build a standalone offline browser viewer from the data and template."""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]

def json_for_html(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c').replace('>', '\\u003e').replace('&', '\\u0026')

def build():
    manifest = json.loads((ROOT / 'data/manifest.json').read_text(encoding='utf-8'))
    path = next(x['catalog'] for x in manifest['domains'] if x['id'] == 'mathematics')
    catalog = json.loads((ROOT / path).read_text(encoding='utf-8'))
    package = json.loads((ROOT / 'exports/book-analysis-pilot.json').read_text(encoding='utf-8'))
    html = (ROOT / 'web/template.html').read_text(encoding='utf-8')
    for key, obj in [('__CATALOG_JSON__',catalog), ('__MANIFEST_JSON__',manifest), ('__BOOK_PACKAGE_JSON__',package)]:
        if html.count(key) != 1:
            raise ValueError(f'Expected exactly one placeholder {key}')
        html = html.replace(key, json_for_html(obj))
    (ROOT / 'index.html').write_text(html, encoding='utf-8')
    print('Built index.html')

if __name__ == '__main__':
    build()
