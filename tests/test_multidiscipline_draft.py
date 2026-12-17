import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

class MultidisciplineDraftTest(unittest.TestCase):
    def test_map(self):
        data = json.loads((ROOT / "data/skill-map-v2.json").read_text(encoding="utf-8"))
        self.assertEqual(data["schema_version"], 2)
        self.assertEqual(data["discipline"]["id"], "mathematics")
        extra = data["additional_disciplines"]
        disciplines = [data["discipline"], *extra]
        ids = []
        skills = set()
        for d in disciplines:
            ids.append(d["id"])
            for c in d["categories"]:
                ids.append(c["id"])
                for t in c["topics"]:
                    ids.append(t["id"])
                    for s in t["skills"]:
                        ids.append(s["id"])
                        skills.add(s["id"])
                        self.assertTrue(s["criterion"].strip())
                        if d in extra:
                            self.assertIs(s["validated"], False)
                            self.assertEqual(s["review_status"], "draft")
        self.assertEqual(len(ids), len(set(ids)))
        for edge in data["prerequisites"]:
            self.assertIn(edge["target_id"], skills)
            self.assertIn(edge["prerequisite_id"], skills)
        ai = next(d for d in extra if d["id"] == "artificial_intelligence")
        self.assertEqual({c["id"] for c in ai["categories"]}, {"ai.machine_learning", "ai.engineering"})
        cs = next(d for d in extra if d["id"] == "computer_science")
        self.assertEqual({c["id"] for c in cs["categories"]}, {"cs.programming", "cs.algorithms", "cs.operating_systems", "cs.networks"})
        self.assertTrue(all(not c["topics"] for c in cs["categories"]))
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        embedded = re.search(r'<script id="skillMap" type="application/json">(.*?)</script>', html, re.S)
        self.assertIsNotNone(embedded)
        self.assertEqual(json.loads(embedded.group(1)), data)
        self.assertIn('id="disciplineTiles"', html)
        self.assertIn('data-discipline=', html)
        self.assertIn('id="exportBookPackage"', html)
        for obsolete in ('id="disciplineSelect"', 'id="allMath"', 'id="otherDomains"', 'id="books"', 'Карта навыков · новая структура'):
            self.assertNotIn(obsolete, html)
