# Логика v2 — переработка 14.12.2026

Согласованная переработка по образцу множеств. 78 перенесённых навыков → 61 черновых навыков в 16 темах (одна перспективная пустая). Источники: [Hammack, Book of Proof 3.4](https://richardhammack.github.io/BookOfProof/), оглавление и тематические разделы; [Mathua, discrete_math.json](https://github.com/chuma-beep/mathua/blob/483fcfb5ca6c72e0f6d8750e5e75f940c354f877/data/concepts/discrete_math.json), закреплённый граф понятий. Критерии — самостоятельные формулировки KC, не импорт и не экспертная валидация. Mathua использован для тематического охвата; ссылки на понятия не означают точное совпадение навыков. Imaginesis и Learning Commons имеют преимущественно школьное покрытие; Eedi и Coherence Map в этом ревью не исследованы полностью.

Сложность относится к задачам, а не к отдельным строкам L1–L3. Формальная логика оставлена пустой; структурная индукция, резолюции, булевы функции, инварианты, диагональный метод и общий метод бесконечного спуска требуют отдельной проработки. Прямое доказательство, разбор случаев, существование и единственность, сильная индукция добавлены по тематике Хаммака. Связи — кандидаты, не подтверждённые обязательные пререквизиты.

## Семантические соответствия

Таблица перечисляет все прежние 78 ID и кандидатов для повторного сопоставления фактических наблюдений. Ни одна строка не означает автоматического переноса оценки или полного эквивалентного критерия. При слиянии, разделении, расширении или уточнении проверять исходное действие по новому критерию; при недостаточности фактов сохранить наблюдение несопоставленным. Старые оценки и личная база не меняются. Прежний формат v1 оставлен для действующего LS.

| Прежний ID | Кандидаты v2 |
|---|---|
| `skill.logic.props.symbolization` | `logic.connectives.formalize` |
| `skill.logic.props.conjunction.interpret` | `logic.connectives.interpret` |
| `skill.logic.props.conjunction.evaluate` | `logic.connectives.evaluate`, `logic.connectives.constraints` |
| `skill.logic.props.conjunction.formalize` | `logic.connectives.formalize` |
| `skill.logic.props.disjunction.interpret` | `logic.connectives.interpret` |
| `skill.logic.props.disjunction.evaluate` | `logic.connectives.evaluate`, `logic.connectives.constraints` |
| `skill.logic.props.disjunction.formalize` | `logic.connectives.formalize` |
| `skill.logic.props.negation.evaluate` | `logic.connectives.evaluate`, `logic.connectives.constraints` |
| `skill.logic.props.negation.semantic_negation` | `logic.connectives.negate` |
| `skill.logic.props.negation.scope` | `logic.connectives.scope` |
| `skill.logic.props.negation.transform` | `logic.connectives.negate`, `logic.conditionals.negate`, `logic.equivalence.rewrite` |
| `skill.logic.props.implication.identify_parts` | `logic.connectives.scope` |
| `skill.logic.props.implication.formalize` | `logic.connectives.formalize` |
| `skill.logic.props.implication.evaluate` | `logic.connectives.evaluate` |
| `skill.logic.props.implication.semantic_check` | `logic.connectives.interpret` |
| `skill.logic.props.biconditional.interpret` | `logic.connectives.interpret` |
| `skill.logic.props.biconditional.evaluate` | `logic.connectives.evaluate` |
| `skill.logic.props.biconditional.formalize` | `logic.connectives.formalize` |
| `skill.logic.props.biconditional.distinguish` | `logic.equivalence.check` |
| `skill.logic.props.compound_evaluation.parse` | `logic.connectives.scope` |
| `skill.logic.props.compound_evaluation.evaluate_steps` | `logic.truth_tables.evaluate` |
| `skill.logic.props.compound_evaluation.enumerate` | `logic.truth_tables.construct` |
| `skill.logic.props.compound_evaluation.verify` | `logic.truth_tables.evaluate`, `logic.truth_tables.construct` |
| `skill.logic.props.proposition.recognize` | `logic.statements.recognize` |
| `skill.logic.props.proposition.truth_status` | `logic.statements.truth` |
| `skill.logic.props.predicate.recognize` | `logic.statements.recognize`, `logic.statements.predicate` |
| `skill.logic.props.predicate.identify_variables` | `logic.statements.predicate` |
| `skill.logic.props.predicate.identify_domain` | `logic.statements.predicate` |
| `skill.logic.props.predicate.evaluate` | `logic.statements.substitute` |
| `skill.logic.props.predicate.construct` | `logic.statements.construct` |
| `skill.logic.implies.converse.recognize` | `logic.conditionals.identify` |
| `skill.logic.implies.converse.construct` | `logic.conditionals.converse` |
| `skill.logic.implies.converse.verbalize` | `logic.conditionals.converse` |
| `skill.logic.implies.converse.truth_table` | `logic.truth_tables.construct` |
| `skill.logic.implies.converse.compare` | `logic.conditionals.compare`, `logic.inference.fallacy` |
| `skill.logic.implies.converse.apply` | `logic.conditionals.compare` |
| `skill.logic.implies.inverse.recognize` | `logic.conditionals.identify` |
| `skill.logic.implies.inverse.construct` | `logic.conditionals.inverse` |
| `skill.logic.implies.inverse.verbalize` | `logic.conditionals.inverse` |
| `skill.logic.implies.inverse.truth_table` | `logic.truth_tables.construct` |
| `skill.logic.implies.inverse.compare` | `logic.conditionals.negate` |
| `skill.logic.implies.inverse.apply` | `logic.conditionals.compare` |
| `skill.logic.implies.contrapositive.recognize` | `logic.conditionals.identify` |
| `skill.logic.implies.contrapositive.construct` | `logic.conditionals.contrapositive` |
| `skill.logic.implies.contrapositive.verbalize` | `logic.conditionals.contrapositive` |
| `skill.logic.implies.contrapositive.truth_table` | `logic.truth_tables.construct` |
| `skill.logic.implies.contrapositive.justify_equivalence` | `logic.equivalence.contrapositive` |
| `skill.logic.implies.contrapositive.apply` | `logic.inference.modus_tollens`, `logic.contrapositive_proof.construct` |
| `skill.logic.implies.contrapositive.evaluate` | `logic.connectives.evaluate`, `logic.truth_tables.evaluate`, `logic.conditionals.compare` |
| `skill.logic.implies.conditions.identify_necessary` | `logic.conditionals.conditions` |
| `skill.logic.implies.conditions.identify_sufficient` | `logic.conditionals.conditions` |
| `skill.logic.implies.conditions.formalize` | `logic.conditionals.formalize` |
| `skill.logic.implies.conditions.distinguish` | `logic.conditionals.conditions` |
| `skill.logic.implies.conditions.justify` | `logic.conditionals.conditions` |
| `skill.logic.implies.formula_equivalence.compare_tables` | `logic.equivalence.check` |
| `skill.logic.implies.formula_equivalence.disprove` | `logic.equivalence.disprove` |
| `skill.logic.implies.formula_equivalence.justify` | `logic.equivalence.check`, `logic.equivalence.rewrite` |
| `skill.logic.proof.direct_inference.read_inference_notation` | `logic.inference.read` |
| `skill.logic.proof.direct_inference.apply_modus_ponens` | `logic.inference.modus_ponens` |
| `skill.logic.proof.direct_inference.apply_modus_tollens` | `logic.inference.modus_tollens` |
| `skill.logic.proof.counterexample` | `logic.counterexample.construct` |
| `skill.logic.proof.valid_inference` | `logic.inference.validate` |
| `skill.logic.contradiction.negating_goal` | `logic.contradiction.assume`, `logic.contradiction.derive` |
| `skill.logic.contradiction.contrapositive_proof` | `logic.contrapositive_proof.choose` |
| `skill.logic.quantifiers.quantification.identify_scope` | `logic.quantifiers.scope` |
| `skill.logic.quantifiers.quantification.formalize` | `logic.quantifiers.formalize` |
| `skill.logic.quantifiers.quantification.interpret` | `logic.quantifiers.interpret` |
| `skill.logic.quantifiers.quantification.evaluate` | `logic.quantifiers.evaluate` |
| `skill.logic.quantifiers.quantification.justify_truth` | `logic.quantifiers.evaluate`, `logic.counterexample.construct`, `logic.counterexample.disprove_existence`, `logic.existence.witness` |
| `skill.logic.quantifiers.quantification.witness_dependency` | `logic.quantifiers.dependency` |
| `skill.logic.quantifiers.negation.semantic_negation` | `logic.quantifiers.negate` |
| `skill.logic.quantifiers.negation.dual_quantifier` | `logic.quantifiers.negate` |
| `skill.logic.quantifiers.negation.preserve_scope` | `logic.quantifiers.negate` |
| `skill.logic.quantifiers.negation.negate_predicate` | `logic.quantifiers.negate` |
| `skill.logic.quantifiers.negation.construct_negation` | `logic.quantifiers.negate` |
| `skill.logic.induction.base_step` | `logic.induction.base`, `logic.induction.step` |
| `skill.logic.induction.proposition_choice` | `logic.induction.statement` |
| `skill.logic.well_ordering.least_element_principle` | `logic.well_ordering.least` |

## Проверки

Проверены уникальность ID, отсутствие отсутствующих концов связей и циклов, покрытие всех старых ID таблицей соответствий, неизменность остальных категорий, синхронизация встроенного JSON в HTML и источника. Полное независимое математическое ревью, браузер, тесты Python и переиндексация LS не выполнялись.
