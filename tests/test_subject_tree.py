import unittest,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'tools'))
from validate import load,validate

class SubjectTreeTest(unittest.TestCase):
    def test_subject_tree(self):
        d,m=load()
        areas=m['domains'][0]['areas']
        self.assertEqual(len(areas),18)
        self.assertEqual(len(d['branches']),75)
        self.assertIn('Множества',[a['title'] for a in areas])
        self.assertIn('Логика',[a['title'] for a in areas])
        self.assertNotIn('Школьный фундамент',[a['title'] for a in areas])
        self.assertEqual(next(n for n in d['canonical_skills'] if n['id']=='comb.graphs')['branch_id'],'graphs')
        self.assertEqual(next(n for n in d['canonical_skills'] if n['id']=='comb.rules')['branch_id'],'counting')
        self.assertEqual(validate(d,m)['elementary_count'],331)
