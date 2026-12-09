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
