"""Synthetic source fragments, never published bank entries."""
import json
from pathlib import Path
import sys
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT/'tools'))
import validate_index_report as validator
from check_book import check


class BookChecks(unittest.TestCase):
    def setUp(self):
        self.row = dict(exercise_id='demo:app:2', number=2, section='A', source_ref='Appendix A, 2',
                        printed_page=12, pdf_page=None, categories=[], topics=['Classification'],
                        statement='Classify the leaves with the supplied key.', solution='Use the first split.',
                        answer='Group B', solution_origin='own', solution_ref='key, p. 13',
                        solution_status='disputed', difficulty=1, difficulty_basis='Direct lookup in supplied key',
                        parts=[], limitations=['Missing botany category. Author key says A, review required.'])
        self.bank = dict(schema_version=1, source_id='demo', chapter=2, title='Demo', chapter_title='Types',
                         author='Fixture', edition='1', language='en', coverage={'chapters':[2,3]},
                         limitations=[], exercises=[self.row])
        self.expected = [dict(source_ref='Appendix A, 2', part_ids=[])]

    def test_biology_disputed_not_verified(self):
        self.assertEqual(check(self.bank, self.expected, set())['review'], ['demo:app:2'])
        self.row['limitations'] = []
        with self.assertRaisesRegex(ValueError, 'category gap'):
            check(self.bank, self.expected, set())

    def test_argument_in_appendix_once(self):
        self.row.update(statement='Identify the change of thesis.', topics=['Argumentation'],
                        difficulty=2, difficulty_basis='Compare the two conclusions and choose the applicable rule',
                        solution_status='independently_solved', solution_ref=None,
                        limitations=['No traditional logic category, review requested.'],
                        answer='Thesis changed', solution='The conclusion concerns a different subject.')
        self.assertEqual(check(self.bank, self.expected, set())['exercises'], 1)
        self.bank['exercises'].append(dict(self.row, exercise_id='demo:other'))
        with self.assertRaisesRegex(ValueError, 'locator'):
            check(self.bank, self.expected, set())

    def test_inventory_and_contract(self):
        for expected in ([], self.expected*2, [dict(source_ref='Appendix A, 2', part_ids=['a'])]):
            with self.assertRaises(ValueError):
                check(self.bank, expected, set())
        for change in (dict(categories=['unknown']), dict(difficulty=4), dict(solution_status='')):
            with patch.dict(self.row, change), self.assertRaises(ValueError):
                check(self.bank, self.expected, set())

    def test_interdisciplinary_ids_from_input(self):
        self.row.update(categories=['stats','computing'], topics=['Data leakage'],
                        statement='Choose a split for repeated observations per subject.',
                        answer='Group by subject', solution='Prevent overlap of subjects between sets.',
                        difficulty=2, difficulty_basis='Select a known split adapted to dependent rows',
                        solution_status='independently_solved', solution_ref=None, limitations=[])
        self.assertEqual(check(self.bank, self.expected, {'stats','computing'})['review'], [])

    def test_registry_both_paths_and_global_duplicates(self):
        from tempfile import TemporaryDirectory
        with TemporaryDirectory() as tmp, patch.object(validator, 'ROOT', Path(tmp)):
            root = Path(tmp)
            (root/'data').mkdir()
            (root/'data/skill-map-v2.json').write_text('{"discipline":{"categories":[]}}')
            for path in ('library/demo/chapter_02/exercises.json','exercises/test/demo/chapter_02.json'):
                file = root/path
                file.parent.mkdir(parents=True)
                file.write_text(json.dumps(self.bank))
                if path.startswith('library/'):
                    self.assertIn(path, validator.validate_exercise_registry({}))
            with self.assertRaisesRegex(ValueError, 'duplicate exercise'):
                validator.validate_exercise_registry({})
