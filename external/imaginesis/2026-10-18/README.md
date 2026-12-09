# School maths skill prerequisite graph

Which school maths skill requires which — 577 directed edges between 473 skills (from counting and place
value to integrals and complex numbers), each marked **hard** (cannot be learned without it: 435) or **soft**
(helps: 142), each with a one-sentence reason. Prepared by Imaginesis (https://imaginesis.com), a maths worksheet
generator that uses the graph to order topics and to build review worksheets.

Snapshot: 2026-10-18. License: Creative Commons Attribution 4.0 (CC BY 4.0) — cite as
"Imaginesis school maths skill prerequisite graph, 2026, https://doi.org/10.5281/zenodo.23451451".

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.23451451.svg)](https://doi.org/10.5281/zenodo.23451451)

## Files

- `data/skills.csv` — `slug`, `level` (1 domain, 2 topic, 3 skill), `parent_slug`, `name_en`, `name_pl`
- `data/prerequisites.csv` — `skill_slug` requires `requires_slug`; `strength` (`hard` / `soft`);
  `rationale_en`, `rationale_pl` (the reason; the Polish text is the original, the English one a machine
  translation spot-checked by Imaginesis — improvements welcome)

## Related datasets

The same `slug` identifies skills in the **curriculum crosswalk** (which country teaches each skill in which grade):
https://doi.org/10.5281/zenodo.23217841. Notation and grade-level conventions of the same 10 countries:
https://doi.org/10.5281/zenodo.23451054.

## Uses

Ordering topics in a course, finding the gap behind a failed task (walk the `hard` edges backwards), building
diagnostic or review sets, and comparing with research on learning progressions. Hard edges contain no cycles.

## Limits

The graph covers the skills the Imaginesis generator supports; a missing edge means "not recorded", not
"independent". Edges were compiled editorially from how the 10 curricula sequence the topics; they are not derived
from student performance data.
Corrections are welcome as GitHub issues.
