import json,sys,unittest,copy
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'tools'))
from validate_index_report import validate_section,validate_report
class IndexTest(unittest.TestCase):
    def setUp(self):
        self.cat=json.loads((ROOT/'exports/book-analysis-pilot.json').read_text(encoding='utf-8'))
        self.idx=json.loads((ROOT/'indexes/hammack.book-of-proof.3.4.ru/ch02.json').read_text(encoding='utf-8'))
    def test_links(self):
        self.assertTrue(validate_section(self.idx,self.cat))
        self.assertEqual(len(self.idx['outcomes']),10)
        self.assertEqual(len(self.idx['prerequisites']),18)
        bad=copy.deepcopy(self.idx);bad['outcomes'][0]['elementary_id']='fake'
        with self.assertRaises(ValueError):validate_section(bad,self.cat)
    def test_wrong_report_types(self):
        for d in ({'sections':[]},{'canonical_skills':[]},self.idx):
            with self.assertRaises(ValueError):validate_report(d,self.cat)

import unittest
from validate_index_report import validate_flat_exercise_bank

class FlatBankTest(unittest.TestCase):
    def fixture(self):
        return {'schema_version':'1.0','source_id':'book','chapter':1,'title':'Book','author':'Author','edition':'1',
                'exercises':[{'exercise_id':'book:1:1','source_ref':'p. 1','categories':['math.sets'],'topics':['Sets'],
                              'difficulty':3,'difficulty_basis':'Find an idea','statement':'Problem','answer':'Answer',
                              'solution':'Solution','parts':[]}]}
    def test_flat_bank(self):
        self.assertEqual(validate_flat_exercise_bank(self.fixture(),{'math.sets'}),{'book:1:1'})
    def test_duplicate_unknown_category(self):
        bank=self.fixture()
        bank['exercises']*=2
        with self.assertRaises(ValueError):validate_flat_exercise_bank(bank,{'math.sets'})
        with self.assertRaises(ValueError):validate_flat_exercise_bank(self.fixture(),{'math.logic'})
