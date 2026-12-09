import copy
import sys
import unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'tools'))
from validate import load, validate, acyclic

class CatalogTest(unittest.TestCase):
    def setUp(self):
        self.d,self.m=load()
    def test_valid(self):
        self.assertEqual(validate(self.d,self.m)['canonical_count'],len(self.d['canonical_skills']))
    def test_validation_flag(self):
        del self.d['canonical_skills'][0]['validated']
        with self.assertRaises(ValueError): validate(self.d,self.m)
    def test_validation_provenance(self):
        self.d['canonical_skills'][0]['validated']=True
        with self.assertRaises(ValueError): validate(self.d,self.m)
    def test_duplicate(self):
        self.d['canonical_skills'].append(copy.deepcopy(self.d['canonical_skills'][0]))
        with self.assertRaises(ValueError): validate(self.d,self.m)
    def test_missing_ref(self):
        self.d['canonical_skills'][0]['prerequisites'].append({'id':'missing','min_level':1,'at_level':1})
        with self.assertRaises(ValueError): validate(self.d,self.m)
    def test_cycle(self):
        with self.assertRaises(ValueError): acyclic({'a':['b'],'b':['a']},'test')
    def test_reverse_links(self):
        self.d['canonical_skills'][0]['applications_in_catalog']=[]
        with self.assertRaises(ValueError): validate(self.d,self.m)
    def test_branch_assignment(self):
        self.m['domains'][0]['areas'][0]['branches'].append('sets')
        with self.assertRaises(ValueError): validate(self.d,self.m)

if __name__=='__main__': unittest.main()
