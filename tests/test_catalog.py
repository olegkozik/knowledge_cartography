import copy
import sys
import unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'tools'))
from validate import load, validate, acyclic

class CatalogTest(unittest.TestCase):
    def setUp(self):
        self.d,self.m=load()
    def test_external_provenance(self):
        import json
        from validate_provenance import validate_provenance
        p=json.loads((Path(__file__).resolve().parents[1]/'data/provenance/elementary.json').read_text(encoding='utf-8'))
        self.assertTrue(validate_provenance(self.d,p))
        p['entries']['num.fractions.fraction_meaning']['references'][0]['external_ids']=['unknown']
        with self.assertRaises(ValueError):validate_provenance(self.d,p)
    def test_valid(self):
        self.assertEqual(validate(self.d,self.m)['canonical_count'],len(self.d['canonical_skills']))
    def test_reviewed_extension_preserves_original_rename_criterion(self):
        revisions=self.d['revision']['criterion_changes']
        change=revisions['mathematics-0.1.11']['skills']['prob.axioms.probability_frequency']
        self.assertEqual(change['relation'],'criterion_extended')
        self.assertEqual(change['previous']['title'],'Вероятность и частота')
        self.assertEqual(validate(self.d,self.m)['elementary_count'],331)
        change['previous']['title']='Incorrect historical criterion'
        with self.assertRaisesRegex(ValueError,'Pure rename changes criterion'):
            validate(self.d,self.m)
    def test_unregistered_criterion_edit_rejected(self):
        sid=next(v for v in self.d['revision']['pure_renames'].values()
                 if v not in self.d['revision']['criterion_changes']['mathematics-0.1.11']['skills'])
        leaf=next(c for n in self.d['canonical_skills'] for c in n['children'] if c['id']==sid)
        leaf['title']+=' — changed'
        with self.assertRaisesRegex(ValueError,'Pure rename changes criterion'):
            validate(self.d,self.m)
    def test_validation_flag(self):
        del self.d['canonical_skills'][0]['validated']
        with self.assertRaises(ValueError): validate(self.d,self.m)
    def test_validation_provenance(self):
        self.d['canonical_skills'][0]['validated']=True
        with self.assertRaises(ValueError): validate(self.d,self.m)
    def test_level_flags(self):
        c=self.d['canonical_skills'][0]['children'][0]
        c['level_validated']['1']=True
        with self.assertRaises(ValueError): validate(self.d,self.m)
    def test_level_review_independent(self):
        c=next(c for n in self.d['canonical_skills'] for c in n['children'] if c['levels'])
        c['level_validated']['1']=True
        c['level_validation']={'1':{'reviewer':'test','reviewed_at':'2026-12-09'}}
        self.d['statistics']['validated_level_count']+=1
        self.assertEqual(validate(self.d,self.m)['validated_level_count'],1)
        self.assertFalse(c['validated'])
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
