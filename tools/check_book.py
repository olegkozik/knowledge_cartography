"""Check a flat book bank against a separately transcribed source inventory."""
import argparse
import json
from pathlib import Path

from validate_index_report import ROOT, require, validate_flat_exercise_bank


def inventory(rows):
    require(isinstance(rows, list), 'expected inventory array')
    result = {}
    for row in rows:
        locator, parts = row['source_ref'], row['part_ids']
        require(isinstance(locator, str) and locator.strip() and locator not in result,
                f'duplicate or missing locator: {locator}')
        require(isinstance(parts, list) and all(isinstance(p, str) and p.strip() for p in parts)
                and len(set(parts)) == len(parts), f'invalid parts: {locator}')
        result[locator] = parts
    return result


def check(bank, expected, categories):
    ids = validate_flat_exercise_bank(bank, categories)
    for field in ('source_id', 'title', 'author', 'edition', 'chapter_title', 'language', 'coverage'):
        require(bank.get(field), f'missing {field}')
    require(type(bank.get('chapter')) is int and bank['chapter'] > 0, 'invalid book chapter')
    require('limitations' in bank, 'missing limitations')
    rows, review = [], []
    for e in bank['exercises']:
        eid = e['exercise_id']
        for field in ('section', 'number', 'printed_page', 'pdf_page', 'solution_ref'):
            require(field in e, f'missing {field}: {eid}')
        for field in ('solution_status', 'solution_origin'):
            require(isinstance(e.get(field), str) and e[field].strip(), f'missing {field}: {eid}')
        require(e.get('source_id', bank['source_id']) == bank['source_id']
                and e.get('chapter', bank['chapter']) == bank['chapter'], f'wrong scope: {eid}')
        if not e['categories']:
            require(e.get('limitations') or eid in str(bank['limitations']), f'category gap: {eid}')
        if (e['solution_status'] in ('disputed', 'unverified')
                or any(not item[key] for item in [e, *e['parts']] for key in ('statement','solution','answer'))):
            require(e.get('limitations') or bank['limitations'], f'unexplained gap: {eid}')
            review.append(eid)
        rows.append(dict(source_ref=e['source_ref'], part_ids=[p['part_id'] for p in e['parts']]))
    actual, wanted = inventory(rows), inventory(expected)
    require(actual.keys() == wanted.keys(),
            f'missing {wanted.keys()-actual.keys()}, extra {actual.keys()-wanted.keys()}')
    for locator in wanted:
        require(actual[locator] == wanted[locator], f'part mismatch: {locator}')
    return dict(exercises=len(ids), parts=sum(map(len, actual.values())), review=review)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bank', type=Path)
    parser.add_argument('inventory', type=Path)
    args = parser.parse_args()
    current = json.loads((ROOT/'data/skill-map-v2.json').read_text(encoding='utf-8'))
    print(json.dumps(check(json.loads(args.bank.read_text(encoding='utf-8-sig')),
                           json.loads(args.inventory.read_text(encoding='utf-8-sig')),
                           {c['id'] for d in [current['discipline'], *current.get('additional_disciplines', [])] for c in d['categories']}), ensure_ascii=False))
