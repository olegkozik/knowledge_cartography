# Вероятностные модели, законы и предельные переходы

16.12.2026 · Предметное ревью ИИ. Статус candidate. Стрелка от предпосылки к цели. Проверяется конкретное действие в критерии, не владение всей темой.

Критерии обоснования равновозможности (обоснование равных весов механизмом опыта) пересекаются. Аналогично пересекаются проверка разбиения и полная группа. Между дублирующими формулировками стрелку не проводим. Для отдельного согласования нужны критерии чтения F(x)=P(X≤x), применения готовых границ Маркова и Чебышёва и сходимости почти наверное. Доказательство оценки не требуется для её применения. Для ЗБЧ качественная интерпретация доступна до доказательства, для ЦПТ отличаем стандартизацию суммы от нормальности слагаемых.


## Только при условии (вне JSON)

- `algebra.identities.square_sum` → `skill.prob.variance.computation.compute_centered_second_moment` — При предварительном раскрытии квадрата.
- `geometry.area.basic_formulas` → `skill.prob.geometric.measure_ratio.compute_region_measure` — Для плоских областей с элементарной формулой площади.
- `geometry.radial.coordinate_regions` → `skill.prob.geometric.measure_ratio.describe_favorable_region` — Когда событие задано радиальным ограничением.
- `analysis.fundamental_theorem.substitution` → `skill.prob.continuous.thinking.density_transform` — При замене переменной в интеграле.
- `analysis.improper_integrals.evaluate` → `skill.prob.continuous.continuous_model.validate_density` — Для несобственного интеграла на неограниченной оси.
- `analysis.lebesgue_integral.signed_integrability` → `skill.prob.expectation.thinking.existence` — При проверке по Лебегу.
- `analysis.convexity.definition_test` → `skill.prob.inequalities.thinking.jensen` — Если выпуклость доказывают определением.
- `analysis.convexity.second_derivative_test` → `skill.prob.inequalities.thinking.jensen` — При двукратной дифференцируемости через знак второй производной.
- `skill.prob.joint.joint_table.compute_conditional_from_joint` → `skill.prob.conditional_expectation.thinking.compute` — Для дискретной таблицы.
- `skill.prob.expectation.weighted_mean.compute_weighted_expectation` → `skill.prob.conditional_expectation.thinking.total` — При суммировании по дискретным значениям.
- `analysis.iterated_integrals.fubini` → `skill.prob.conditional_expectation.thinking.total` — При перестановке интегралов с выполненными условиями Фубини.
- `skill.prob.joint.variable_independence.verify_variable_independence` → `skill.prob.cov.thinking.uncorrelated_counter` — При проверке зависимости конечной таблицей.
- `logic.counterexample.construct` → `skill.prob.independence.thinking.pairwise_counter` — Если строят опровержение универсального вывода.
- `skill.comb.rules.sum_rule.sum_disjoint_case_counts` → `skill.prob.count.combinatorial_probability.count_event_outcomes` — При разбиении события на непересекающиеся случаи.
- `algebra.geom_progression.finite_sum` → `skill.prob.geometric_dist.tail_properties.compute_geometric_interval` — При суммировании геометрической прогрессии.
- `skill.prob.space.experiment_model.probability_preserving_symmetry` → `skill.prob.count.thinking.symmetry_test` — Если равновозможность выводят симметрией.

## Новые прямые кандидаты

От | К | Зачем нужно исходное действие
---|---|---
`skill.prob.space.experiment_model.define_event_from_condition` | `skill.prob.space.experiment_model.probability_preserving_symmetry` | Симметрия сопоставляет события в одном пространстве.
`skill.prob.space.experiment_model.encode_outcomes` | `skill.prob.space.experiment_model.construct_sample_space` | Полнота списка проверяется по различимым исходам.
`sets.inclusion.subset` | `skill.prob.space.experiment_model.define_event_from_condition` | Событие содержит только элементы пространства.
`skill.prob.space.experiment_model.encode_outcomes` | `skill.prob.space.experiment_model.assign_finite_weights` | Вес присваивают конкретному элементарному исходу.
`sets.operations.union` | `skill.prob.space.event_operations.represent_event_operations` | Операции над событиями выполняют как операции над подмножествами одного универсума.
`sets.operations.intersection` | `skill.prob.space.event_operations.represent_event_operations` | Операции над событиями выполняют как операции над подмножествами одного универсума.
`sets.operations.complement` | `skill.prob.space.event_operations.represent_event_operations` | Операции над событиями выполняют как операции над подмножествами одного универсума.
`skill.prob.space.experiment_model.define_event_from_condition` | `skill.prob.space.event_operations.represent_event_operations` | Операции над событиями выполняют как операции над подмножествами одного универсума.
`skill.prob.space.event_operations.represent_event_operations` | `skill.prob.space.event_operations.translate_event_conditions` | Связки условия определяют операции над событиями.
`logic.connectives.interpret` | `skill.prob.space.event_operations.translate_event_conditions` | Связки условия определяют операции над событиями.
`skill.prob.space.experiment_model.define_event_from_condition` | `skill.prob.space.thinking.partition` | Разбиение состоит из классов исходов.
`skill.prob.axioms.probability_frequency.state_probability_axioms` | `skill.prob.axioms.probability_frequency.check_axiom_constraints` | Нарушение выявляют сопоставлением с аксиомами.
`skill.prob.axioms.probability_frequency.interpret_relative_frequency` | `skill.prob.axioms.probability_frequency.distinguish_probability_frequency` | Случайную долю отделяют от параметра модели.
`skill.prob.space.event_operations.represent_event_operations` | `skill.prob.axioms.addition_complement.compute_union_probability` | В сумме корректируют общее пересечение.
`sets.operations.complement` | `skill.prob.axioms.addition_complement.compute_complement_probability` | Дополнение берут относительно всего пространства.
`sets.operations.difference` | `skill.prob.axioms.addition_complement.compute_difference_probability` | Из первого события удаляют общую часть.
`sets.operations.intersection` | `skill.prob.axioms.addition_complement.compute_difference_probability` | Из первого события удаляют общую часть.
`skill.prob.space.event_operations.represent_event_operations` | `skill.prob.axioms.addition_complement.compute_symmetric_difference_probability` | Требуются две взаимоисключающие части объединения.
`skill.prob.axioms.probability_frequency.state_probability_axioms` | `skill.prob.axioms.addition_complement.justify_overlap_correction` | Аддитивность применяют к отдельным частям, общая встречается дважды.
`skill.prob.axioms.thinking.prove_inclusion` | `skill.prob.axioms.addition_complement.justify_overlap_correction` | Аддитивность применяют к отдельным частям, общая встречается дважды.
`sets.families.union` | `skill.prob.axioms.addition_complement.apply_inclusion_exclusion` | Семейство объединяется с поправками по пересечениям подсемейств.
`sets.families.intersection` | `skill.prob.axioms.addition_complement.apply_inclusion_exclusion` | Семейство объединяется с поправками по пересечениям подсемейств.
`skill.prob.axioms.probability_frequency.state_probability_axioms` | `skill.prob.axioms.addition_complement.check_probability_consistency` | Проверяют диапазон вероятности полученного объединения.
`skill.prob.axioms.addition_complement.compute_union_probability` | `skill.prob.axioms.addition_complement.check_probability_consistency` | Проверяют диапазон вероятности полученного объединения.
`skill.prob.axioms.probability_frequency.state_probability_axioms` | `skill.prob.axioms.thinking.prove_complement` | Событие с дополнением исчерпывает пространство.
`sets.operations.complement` | `skill.prob.axioms.thinking.prove_complement` | Событие с дополнением исчерпывает пространство.
`skill.prob.axioms.probability_frequency.state_probability_axioms` | `skill.prob.axioms.thinking.prove_monotonicity` | Остаток большего события имеет неотрицательную меру.
`sets.inclusion.subset` | `skill.prob.axioms.thinking.prove_monotonicity` | Остаток большего события имеет неотрицательную меру.
`sets.operations.difference` | `skill.prob.axioms.thinking.prove_monotonicity` | Остаток большего события имеет неотрицательную меру.
`skill.prob.space.event_operations.represent_event_operations` | `skill.prob.axioms.thinking.prove_inclusion` | Разность удаляет общий фрагмент объединения.
`sets.operations.difference` | `skill.prob.axioms.thinking.prove_inclusion` | Разность удаляет общий фрагмент объединения.
`skill.prob.axioms.probability_frequency.state_probability_axioms` | `skill.prob.axioms.thinking.prove_union_bound` | Верхняя граница использует аддитивность для несовместных частей.
`skill.prob.axioms.probability_frequency.state_probability_axioms` | `skill.prob.axioms.thinking.prove_empty` | Используются нормировка и аддитивность.
`analysis.lebesgue_measure.countable_additivity` | `skill.prob.axioms.thinking.continuity` | Суммируют меры непересекающихся приращений и переходят к дополнениям.
`skill.prob.axioms.thinking.prove_complement` | `skill.prob.axioms.thinking.continuity` | Суммируют меры непересекающихся приращений и переходят к дополнениям.
`skill.prob.space.experiment_model.encode_outcomes` | `skill.prob.count.equiprobable_model.justify_equiprobability` | Механизм должен одинаково взвешивать именно выбранные исходы.
`skill.prob.space.experiment_model.assign_finite_weights` | `skill.prob.count.equiprobable_model.reject_unequal_aggregation` | Сравнивают суммарные веса полученных групп.
`skill.prob.space.experiment_model.encode_outcomes` | `skill.prob.count.combinatorial_probability.choose_counting_representation` | Благоприятные исходы кодируют в той же модели.
`skill.prob.space.experiment_model.define_event_from_condition` | `skill.prob.count.combinatorial_probability.choose_counting_representation` | Благоприятные исходы кодируют в той же модели.
`skill.prob.space.experiment_model.define_event_from_condition` | `skill.prob.count.combinatorial_probability.count_event_outcomes` | Подсчитывается мощность подмножества события.
`sets.finite.count` | `skill.prob.count.combinatorial_probability.count_event_outcomes` | Подсчитывается мощность подмножества события.
`skill.prob.count.combinatorial_probability.choose_counting_representation` | `skill.prob.count.combinatorial_probability.check_counting_consistency` | Проверяют единицу счёта и повторное включение результата.
`skill.comb.inclusion.partition_choice.detect_overlap` | `skill.prob.count.combinatorial_probability.check_counting_consistency` | Проверяют единицу счёта и повторное включение результата.
`skill.prob.space.experiment_model.encode_outcomes` | `skill.prob.count.thinking.symmetry_test` | Равенство проверяется для различимых элементарных исходов.
`skill.prob.space.experiment_model.assign_finite_weights` | `skill.prob.count.thinking.counter_model` | Контрпример сравнивает взвешенную вероятность с отношением численностей.
`skill.prob.count.equiprobable_model.count_probability_ratio` | `skill.prob.count.thinking.counter_model` | Контрпример сравнивает взвешенную вероятность с отношением численностей.
`skill.prob.space.experiment_model.define_event_from_condition` | `skill.prob.conditional.conditional_space.identify_condition` | Условие и цель имеют смысл событий.
`skill.prob.conditional.conditional_space.identify_condition` | `skill.prob.conditional.conditional_space.check_positive_condition` | Проверяют вероятность именно обусловливающего события.
`skill.prob.conditional.conditional_space.check_positive_condition` | `skill.prob.conditional.conditional_space.compute_conditional_probability` | В числителе общая часть, в знаменателе положительная вероятность условия.
`sets.operations.intersection` | `skill.prob.conditional.conditional_space.compute_conditional_probability` | В числителе общая часть, в знаменателе положительная вероятность условия.
`arithmetic.fractions.meaning` | `skill.prob.conditional.conditional_space.compute_conditional_probability` | В числителе общая часть, в знаменателе положительная вероятность условия.
`skill.prob.conditional.conditional_space.check_positive_condition` | `skill.prob.conditional.conditional_space.restrict_sample_space` | Нормируют относительно положительной массы оставшейся части.
`skill.prob.conditional.conditional_space.identify_condition` | `skill.prob.conditional.multiplication_rule.compute_joint_from_conditionals` | Нужно отличать множитель условия от вероятности при нём.
`skill.prob.conditional.multiplication_rule.compute_joint_from_conditionals` | `skill.prob.conditional.multiplication_rule.apply_chain_rule` | Каждое последующее пересечение добавляет условный множитель.
`skill.prob.conditional.multiplication_rule.compute_joint_from_conditionals` | `skill.prob.conditional.multiplication_rule.construct_probability_tree` | Путь взвешивается последовательным умножением.
`skill.prob.conditional.conditional_space.compute_conditional_probability` | `skill.prob.conditional.thinking.prove_chain` | В произведении сокращаются положительные знаменатели.
`skill.prob.conditional.conditional_space.check_positive_condition` | `skill.prob.conditional.thinking.condition_space` | После ограничения веса делят на массу условия.
`skill.prob.space.experiment_model.assign_finite_weights` | `skill.prob.conditional.thinking.condition_space` | После ограничения веса делят на массу условия.
`skill.prob.conditional.conditional_space.identify_condition` | `skill.prob.conditional.thinking.information_effect` | Сравнивается одно событие до и после информации.
`skill.prob.conditional.thinking.information_effect` | `skill.prob.conditional.thinking.condition_counter` | Отбирают модели с противоположными знаками изменения.
`sets.cartesian.tuples` | `skill.prob.independence.independence_check.finite_weighted_product` | Вероятность кортежа есть произведение весов независимых компонент.
`skill.prob.independence.independence_check.use_independent_event_product` | `skill.prob.independence.independence_check.finite_weighted_product` | Вероятность кортежа есть произведение весов независимых компонент.
`sets.operations.intersection` | `skill.prob.independence.independence_check.check_product_equality` | Сравнивают массу одновременного наступления с произведением.
`sets.operations.intersection` | `skill.prob.independence.independence_check.use_independent_event_product` | Искомое событие есть пересечение.
`skill.prob.conditional.conditional_space.check_positive_condition` | `skill.prob.independence.independence_check.check_conditional_equivalence` | Равенство с условной вероятностью проверяется только на положительном условии.
`skill.prob.independence.independence_check.check_product_equality` | `skill.prob.independence.disjointness_independence.distinguish_disjoint_independent` | Несовместность даёт нуль слева в критерии факторизации.
`skill.prob.independence.independence_check.check_product_equality` | `skill.prob.independence.disjointness_independence.check_pairwise_independence` | Проверка повторяется для каждой пары.
`sets.families.intersection` | `skill.prob.independence.disjointness_independence.check_mutual_independence` | Нужны пересечения произвольных подсемейств.
`skill.prob.independence.independence_check.check_product_equality` | `skill.prob.independence.thinking.prove_complements` | Из массы A вычитают совместную и выделяют множитель дополнения.
`skill.prob.axioms.addition_complement.compute_complement_probability` | `skill.prob.independence.thinking.prove_complements` | Из массы A вычитают совместную и выделяют множитель дополнения.
`skill.prob.independence.disjointness_independence.check_pairwise_independence` | `skill.prob.independence.thinking.pairwise_counter` | Контрпример должен пройти все парные проверки и нарушить общую.
`skill.prob.independence.disjointness_independence.check_mutual_independence` | `skill.prob.independence.thinking.pairwise_counter` | Контрпример должен пройти все парные проверки и нарушить общую.
`skill.prob.conditional.conditional_space.check_positive_condition` | `skill.prob.independence.thinking.conditional_independence` | Условные массы относятся к общей области и пересечению событий.
`sets.operations.intersection` | `skill.prob.independence.thinking.conditional_independence` | Условные массы относятся к общей области и пересечению событий.
`skill.prob.independence.independence_check.check_product_equality` | `skill.prob.independence.thinking.conditioning_counter` | До и после ограничения нужны две разные проверки факторизации.
`skill.prob.independence.thinking.conditional_independence` | `skill.prob.independence.thinking.conditioning_counter` | До и после ограничения нужны две разные проверки факторизации.
`skill.prob.geometric.uniform_model.choose_geometric_space` | `skill.prob.geometric.uniform_model.justify_uniform_measure` | Равномерность имеет смысл относительно фиксированной меры.
`skill.prob.geometric.uniform_model.justify_uniform_measure` | `skill.prob.geometric.uniform_model.check_parameterization` | Сопоставляются массы областей до и после смены параметра.
`skill.prob.space.experiment_model.define_event_from_condition` | `skill.prob.geometric.measure_ratio.describe_favorable_region` | Ограничение на точки задаёт событие.
`skill.prob.geometric.uniform_model.justify_uniform_measure` | `skill.prob.geometric.measure_ratio.compute_geometric_probability` | Доля меры допустима при установленной равномерности и конечной положительной мере.
`arithmetic.fractions.meaning` | `skill.prob.geometric.measure_ratio.compute_geometric_probability` | Доля меры допустима при установленной равномерности и конечной положительной мере.
`skill.prob.geometric.uniform_model.justify_uniform_measure` | `skill.prob.geometric.thinking.geometric_assumption` | Сравнение механизмов требует обосновать исходную равномерность.
`skill.prob.geometric.uniform_model.choose_geometric_space` | `skill.prob.geometric.thinking.geometric_counter` | Сравнивают законы на геометрическом пространстве.
`skill.prob.space.experiment_model.define_event_from_condition` | `skill.prob.total.partition.identify_partition` | Части полной группы являются событиями.
`skill.prob.total.partition.identify_partition` | `skill.prob.total.partition.construct_event_partition` | Части должны исчерпывать нужную область без пересечений.
`skill.prob.space.event_operations.represent_event_operations` | `skill.prob.total.partition.verify_partition` | Проверяют пустые пересечения и полноту объединения.
`skill.prob.conditional.conditional_space.check_positive_condition` | `skill.prob.total.partition.check_condition_weights` | Аддитивность допускает нулевые части, деление на их массу невозможно.
`skill.prob.axioms.probability_frequency.state_probability_axioms` | `skill.prob.total.partition.check_condition_weights` | Аддитивность допускает нулевые части, деление на их массу невозможно.
`skill.prob.total.partition.identify_partition` | `skill.prob.total.marginalization.identify_total_probability_terms` | Каждому классу соответствует вес и вероятность события при этом классе.
`skill.prob.conditional.conditional_space.identify_condition` | `skill.prob.total.marginalization.identify_total_probability_terms` | Каждому классу соответствует вес и вероятность события при этом классе.
`skill.prob.total.marginalization.identify_total_probability_terms` | `skill.prob.total.marginalization.compute_total_probability` | Суммируют произведения согласованных весов и условных вероятностей.
`skill.prob.total.marginalization.identify_total_probability_terms` | `skill.prob.total.marginalization.verify_weight_normalization` | Проверка касается суммы весов и допустимости каждого условия.
`skill.prob.conditional.conditional_space.check_positive_condition` | `skill.prob.total.marginalization.verify_weight_normalization` | Проверка касается суммы весов и допустимости каждого условия.
`skill.prob.total.partition.construct_event_partition` | `skill.prob.total.thinking.prove_total` | По частям применяют правило умножения и складывают массы.
`skill.prob.conditional.multiplication_rule.compute_joint_from_conditionals` | `skill.prob.total.thinking.prove_total` | По частям применяют правило умножения и складывают массы.
`skill.prob.axioms.probability_frequency.state_probability_axioms` | `skill.prob.total.thinking.prove_total` | По частям применяют правило умножения и складывают массы.
`skill.prob.conditional.conditional_space.identify_condition` | `skill.prob.bayes.reverse_condition.distinguish_conditional_directions` | При обмене гипотезы и данных меняется условие.
`skill.prob.bayes.reverse_condition.distinguish_conditional_directions` | `skill.prob.bayes.reverse_condition.identify_prior_likelihood_posterior` | Правдоподобие и апостериорный вес различаются направлением.
`skill.prob.bayes.reverse_condition.identify_prior_likelihood_posterior` | `skill.prob.bayes.reverse_condition.interpret_evidence_update` | Сравниваются исходный и обновлённый веса.
`skill.prob.conditional.multiplication_rule.compute_joint_from_conditionals` | `skill.prob.bayes.formula_application.compute_bayes_numerator` | Совместная вероятность равна априорному весу на правдоподобие.
`skill.prob.total.marginalization.compute_total_probability` | `skill.prob.bayes.formula_application.normalize_posterior` | Сумма совместных масс даёт нормирующую вероятность наблюдения.
`skill.prob.bayes.formula_application.compute_bayes_numerator` | `skill.prob.bayes.formula_application.normalize_posterior` | Сумма совместных масс даёт нормирующую вероятность наблюдения.
`skill.prob.total.partition.identify_partition` | `skill.prob.bayes.formula_application.check_bayes_applicability` | Проверяют полную группу и положительность вероятности данных.
`skill.prob.conditional.conditional_space.check_positive_condition` | `skill.prob.bayes.formula_application.check_bayes_applicability` | Проверяют полную группу и положительность вероятности данных.
`skill.prob.conditional.multiplication_rule.compute_joint_from_conditionals` | `skill.prob.bayes.thinking.prove_bayes` | Раскладывают совместную массу в двух направлениях и нормируют полной вероятностью.
`skill.prob.total.marginalization.compute_total_probability` | `skill.prob.bayes.thinking.prove_bayes` | Раскладывают совместную массу в двух направлениях и нормируют полной вероятностью.
`skill.prob.bayes.reverse_condition.identify_prior_likelihood_posterior` | `skill.prob.bayes.thinking.base_rate` | Меняют априорные веса, фиксируя правдоподобия.
`skill.prob.bayes.reverse_condition.identify_prior_likelihood_posterior` | `skill.prob.bayes.thinking.sequential` | Апостериорный вес меняет роль на следующем шаге.
`algebra.function_definition.single_valuedness` | `skill.prob.rv.random_variable.define_random_variable` | Одному исходу соответствует одно число.
`skill.prob.rv.random_variable.define_random_variable` | `skill.prob.rv.random_variable.identify_value_set` | Значения образуют образ отображения исходов.
`skill.prob.rv.random_variable.define_random_variable` | `skill.prob.rv.random_variable.describe_preimage_event` | Прообраз ограничения на значения задаёт событие.
`skill.prob.space.experiment_model.define_event_from_condition` | `skill.prob.rv.random_variable.describe_preimage_event` | Прообраз ограничения на значения задаёт событие.
`skill.prob.rv.random_variable.identify_value_set` | `skill.prob.rv.discrete_distribution.construct_probability_mass` | Группируют исходы по одинаковому значению.
`skill.prob.axioms.probability_frequency.state_probability_axioms` | `skill.prob.rv.discrete_distribution.validate_probability_mass` | Массы одноточечных событий неотрицательны и дают единицу.
`skill.prob.rv.random_variable.identify_value_set` | `skill.prob.rv.discrete_distribution.compute_value_event_probability` | Складывают массы значений, удовлетворяющих условию.
`skill.prob.rv.random_variable.describe_preimage_event` | `skill.prob.rv.thinking.transform` | Условие на композицию переносят к исходам.
`algebra.function_definition.compose_formula` | `skill.prob.rv.thinking.transform` | Условие на композицию переносят к исходам.
`skill.prob.axioms.thinking.prove_monotonicity` | `skill.prob.rv.thinking.cdf_properties` | Монотонность следует из вложения событий, пределы из непрерывности меры.
`skill.prob.axioms.thinking.continuity` | `skill.prob.rv.thinking.cdf_properties` | Монотонность следует из вложения событий, пределы из непрерывности меры.
`skill.prob.rv.random_variable.identify_value_set` | `skill.prob.expectation.weighted_mean.compute_weighted_expectation` | Взвешиваются значения величины, а не метки исходов.
`analysis.absolute_convergence.test_absolute` | `skill.prob.expectation.weighted_mean.check_expectation_existence` | Проверяют сходимость суммы модулей взвешенных значений.
`skill.prob.space.experiment_model.define_event_from_condition` | `skill.prob.expectation.interpretation.use_indicator_expectation` | Каждый индикатор отвечает за одно событие.
`skill.prob.expectation.interpretation.use_indicator_expectation` | `skill.prob.expectation.thinking.indicator` | Ожидания индикаторов складываются по линейности.
`skill.prob.expectation.interpretation.apply_linearity` | `skill.prob.expectation.thinking.indicator` | Ожидания индикаторов складываются по линейности.
`skill.prob.expectation.weighted_mean.compute_weighted_expectation` | `skill.prob.expectation.thinking.prove_indicator` | Подставляются значения нуль и единица с их весами.
`skill.prob.expectation.weighted_mean.compute_weighted_expectation` | `skill.prob.expectation.thinking.expectation_counter` | Для примера сопоставляют взвешенную сумму с носителем.
`skill.prob.variance.thinking.moments` | `skill.prob.variance.computation.compute_variance_from_moments` | Нужны существующие первый и второй начальные моменты.
`arithmetic.roots.evaluate` | `skill.prob.variance.computation.compute_standard_deviation` | Из неотрицательной дисперсии извлекают корень.
`skill.prob.variance.thinking.moments` | `skill.prob.variance.computation.check_variance_validity` | Проверяют существование второго центрального момента.
`skill.prob.cov.correlation_coefficient.compute_covariance` | `skill.prob.variance.transformations.combine_variances` | Смешанные члены требуют ковариаций.
`skill.prob.variance.transformations.transform_variance` | `skill.prob.variance.transformations.interpret_spread_change` | Масштаб изменения задаёт квадрат коэффициента.
`algebra.identities.square_sum` | `skill.prob.variance.thinking.prove_second` | После раскрытия квадрата ожидание распределяют по членам.
`skill.prob.expectation.interpretation.apply_linearity` | `skill.prob.variance.thinking.prove_second` | После раскрытия квадрата ожидание распределяют по членам.
`skill.prob.expectation.interpretation.apply_linearity` | `skill.prob.variance.thinking.prove_scale` | Центрирование устраняет постоянное слагаемое по линейности.
`arithmetic.powers.evaluate` | `skill.prob.variance.thinking.moments` | Степень применяется к исходной или центрированной величине.
`sets.operations.complement` | `skill.prob.bernoulli.trial_model.identify_success_event` | Неудача дополняет успех.
`skill.prob.bernoulli.trial_model.identify_success_event` | `skill.prob.bernoulli.trial_model.verify_identical_trials` | Сравнивают параметры одного типа успеха.
`skill.prob.bernoulli.trial_model.verify_identical_trials` | `skill.prob.bernoulli.thinking.bernoulli_model` | Отдельно проверяют постоянство параметра и независимость.
`skill.prob.bernoulli.trial_model.verify_trial_independence` | `skill.prob.bernoulli.thinking.bernoulli_model` | Отдельно проверяют постоянство параметра и независимость.
`skill.comb.combinations.unordered_selection.compute_binomial_coefficient` | `skill.prob.binomial.success_count_probabilities.compute_binomial_mass` | Формула массы использует число наборов позиций и степени p и 1−p.
`arithmetic.powers.evaluate` | `skill.prob.binomial.success_count_probabilities.compute_binomial_mass` | Формула массы использует число наборов позиций и степени p и 1−p.
`skill.comb.combinations.unordered_selection.recognize_unordered_selection` | `skill.prob.binomial.success_count_probabilities.derive_binomial_mass` | Выбирают позиции успехов и перемножают вероятности испытаний.
`skill.prob.independence.independence_check.use_independent_event_product` | `skill.prob.binomial.success_count_probabilities.derive_binomial_mass` | Выбирают позиции успехов и перемножают вероятности испытаний.
`skill.prob.binomial.success_count_probabilities.compute_binomial_mass` | `skill.prob.binomial.success_count_probabilities.compute_binomial_range` | Диапазон составляют из точечных масс, в том числе через дополнение.
`skill.prob.bernoulli.trial_model.identify_success_event` | `skill.prob.binomial.distribution_properties.compute_binomial_moments` | Параметр успеха входит в np и np(1−p).
`skill.prob.expectation.thinking.indicator` | `skill.prob.binomial.distribution_properties.derive_moments_with_indicators` | Суммируют индикаторы, независимость обнуляет ковариации.
`skill.prob.variance.transformations.combine_variances` | `skill.prob.binomial.distribution_properties.derive_moments_with_indicators` | Суммируют индикаторы, независимость обнуляет ковариации.
`skill.prob.binomial.distribution_properties.compute_binomial_moments` | `skill.prob.binomial.distribution_properties.analyze_binomial_parameters` | Проверяют формулы на границах параметров.
`skill.comb.combinations.unordered_selection.recognize_unordered_selection` | `skill.prob.binomial.thinking.prove_binomial` | Выбирают k мест и находят вес последовательности.
`skill.prob.independence.independence_check.use_independent_event_product` | `skill.prob.binomial.thinking.prove_binomial` | Выбирают k мест и находят вес последовательности.
`skill.prob.binomial.distribution_properties.compute_binomial_moments` | `skill.prob.binomial.thinking.binomial_parameters` | Сравнивают значения среднего и дисперсии при изменении параметров.
`skill.prob.bernoulli.trial_model.identify_success_event` | `skill.prob.geometric_dist.waiting_for_success.choose_waiting_convention` | Номер успеха на единицу больше числа предшествующих неудач.
`skill.prob.geometric_dist.waiting_for_success.choose_waiting_convention` | `skill.prob.geometric_dist.waiting_for_success.compute_first_success_mass` | Показатель числа неудач определяется началом отсчёта.
`skill.prob.geometric_dist.thinking.prove_geometric` | `skill.prob.geometric_dist.waiting_for_success.derive_geometric_mass` | Вероятности последовательных неудач и успеха перемножаются.
`skill.prob.independence.independence_check.use_independent_event_product` | `skill.prob.geometric_dist.waiting_for_success.derive_geometric_mass` | Вероятности последовательных неудач и успеха перемножаются.
`skill.prob.geometric_dist.waiting_for_success.choose_waiting_convention` | `skill.prob.geometric_dist.tail_properties.compute_geometric_tail` | Сдвиг отсчёта меняет границу хвоста.
`skill.prob.geometric_dist.waiting_for_success.choose_waiting_convention` | `skill.prob.geometric_dist.tail_properties.compute_geometric_interval` | Обе схемы требуют верно определить концы интервала.
`skill.prob.geometric_dist.thinking.memoryless_discrete` | `skill.prob.geometric_dist.tail_properties.justify_geometric_memorylessness` | Сравнивают условный хвост с исходным.
`skill.prob.bernoulli.trial_model.identify_success_event` | `skill.prob.geometric_dist.thinking.prove_geometric` | Первый успех исключает успехи ранее.
`skill.prob.conditional.conditional_space.compute_conditional_probability` | `skill.prob.geometric_dist.thinking.memoryless_discrete` | Пересечение вложенных хвостов делят на вероятность условия.
`skill.prob.geometric_dist.tail_properties.compute_geometric_tail` | `skill.prob.geometric_dist.thinking.memoryless_discrete` | Пересечение вложенных хвостов делят на вероятность условия.
`skill.prob.continuous.continuous_model.interpret_density_area` | `skill.prob.continuous.continuous_model.validate_density` | Полная площадь под неотрицательной плотностью равна единице.
`skill.prob.continuous.continuous_model.interpret_density_area` | `skill.prob.continuous.continuous_model.compute_density_interval` | Вероятность получается интегрированием на области события.
`skill.prob.continuous.continuous_model.validate_density` | `skill.prob.continuous.thinking.continuous_uniform` | Нормировка задаёт высоту прямоугольника.
`skill.prob.rv.random_variable.describe_preimage_event` | `skill.prob.continuous.thinking.pit` | Условие на F(X) заменяют условием на X.
`skill.prob.gaussian.shape_parameters.identify_normal_parameters` | `skill.prob.gaussian.shape_parameters.compare_normal_shapes` | Сдвиг задаёт положение, масштаб меняет ширину.
`skill.prob.continuous.continuous_model.interpret_density_area` | `skill.prob.gaussian.shape_parameters.interpret_normal_density` | Ордината нормальной кривой не является площадью.
`skill.prob.gaussian.shape_parameters.identify_normal_parameters` | `skill.prob.gaussian.graphical_probabilities.standardize_normal_value` | Центр вычитают, на положительный масштаб делят.
`skill.prob.gaussian.shape_parameters.identify_normal_parameters` | `skill.prob.gaussian.graphical_probabilities.find_normal_quantile` | Квантиль возвращают к исходному центру и масштабу.
`skill.prob.gaussian.graphical_probabilities.standardize_normal_value` | `skill.prob.gaussian.thinking.normal_standard` | Для стандартизованной переменной преобразуют плотность.
`skill.prob.continuous.thinking.density_transform` | `skill.prob.gaussian.thinking.normal_standard` | Для стандартизованной переменной преобразуют плотность.
`skill.prob.exponential_dist.waiting_time_model.identify_exponential_model` | `skill.prob.exponential_dist.waiting_time_model.relate_rate_scale` | Обратная интенсивность задаёт масштаб времени.
`skill.prob.exponential_dist.waiting_time_model.relate_rate_scale` | `skill.prob.exponential_dist.waiting_time_model.justify_exponential_assumptions` | Для проверки параметризации различают скорость и время.
`skill.prob.exponential_dist.waiting_time_model.identify_exponential_model` | `skill.prob.exponential_dist.interval_probabilities.compute_exponential_tail` | Положительная интенсивность определяет спад хвоста.
`skill.prob.exponential_dist.waiting_time_model.identify_exponential_model` | `skill.prob.exponential_dist.interval_probabilities.compute_exponential_interval` | Нижняя граница носителя равна нулю.
`skill.prob.exponential_dist.thinking.memoryless_continuous` | `skill.prob.exponential_dist.interval_probabilities.justify_exponential_memorylessness` | Отношение экспоненциальных хвостов оставляет только приращение времени.
`skill.prob.exponential_dist.interval_probabilities.compute_exponential_tail` | `skill.prob.exponential_dist.interval_probabilities.justify_exponential_memorylessness` | Отношение экспоненциальных хвостов оставляет только приращение времени.
`skill.prob.conditional.conditional_space.compute_conditional_probability` | `skill.prob.exponential_dist.thinking.memoryless_continuous` | Условная вероятность вложенного хвоста есть отношение вероятностей.
`skill.prob.conditional.conditional_space.identify_condition` | `skill.prob.exponential_dist.thinking.hazard` | Учитывается выживание к началу интервала.
`skill.prob.axioms.probability_frequency.distinguish_probability_frequency` | `skill.prob.lln.frequency_mean.explain_frequency_stabilization` | Различаются стабилизирующаяся доля и её ориентир.
`skill.prob.expectation.interpretation.distinguish_mean_guarantee` | `skill.prob.lln.frequency_mean.explain_mean_stabilization` | Стабилизация среднего не гарантирует отдельный результат.
`skill.prob.lln.limitations.interpret_probability_deviation` | `skill.prob.lln.limitations.distinguish_convergence_guarantee` | Вероятность отклонения может быть малой без точного совпадения.
`skill.prob.lln.frequency_mean.explain_frequency_stabilization` | `skill.prob.lln.limitations.reject_lln_misconception` | Стабилизация допускает локальные удаления от предела.
`skill.prob.variance.transformations.combine_variances` | `skill.prob.lln.thinking.prove_weak` | Для среднего дисперсия убывает как 1/n, оценка даёт предел вероятности отклонения.
`skill.prob.variance.transformations.transform_variance` | `skill.prob.lln.thinking.prove_weak` | Для среднего дисперсия убывает как 1/n, оценка даёт предел вероятности отклонения.
`skill.prob.convergence.thinking.probability` | `skill.prob.lln.thinking.prove_weak` | Для среднего дисперсия убывает как 1/n, оценка даёт предел вероятности отклонения.
`skill.prob.lln.frequency_mean.check_lln_assumptions` | `skill.prob.lln.thinking.lln_conditions` | Условия зависят от выбранной версии закона.
`skill.prob.axioms.probability_frequency.state_probability_axioms` | `skill.prob.joint.joint_table.compute_marginal_from_joint` | Складывают массы непересекающихся ячеек.
`skill.prob.conditional.conditional_space.compute_conditional_probability` | `skill.prob.joint.joint_table.compute_conditional_from_joint` | Знаменатель есть положительная сумма по строке или столбцу.
`skill.prob.joint.joint_table.compute_marginal_from_joint` | `skill.prob.joint.joint_table.compute_conditional_from_joint` | Знаменатель есть положительная сумма по строке или столбцу.
`skill.prob.axioms.probability_frequency.state_probability_axioms` | `skill.prob.joint.joint_table.validate_joint_table` | Полная масса таблицы единична и ячейки неотрицательны.
`skill.prob.joint.variable_independence.check_joint_factorization` | `skill.prob.joint.variable_independence.verify_variable_independence` | Равенство требуется для каждой пары значений.
`skill.prob.joint.variable_independence.verify_variable_independence` | `skill.prob.joint.variable_independence.construct_dependence_counterexample` | Строят провал факторизации вне проверенной части.
`arithmetic.fractions.meaning` | `skill.prob.joint.thinking.conditional_law` | Совместный закон нормируют делением на положительную маргинальную величину.
`analysis.change_of_variables.jacobian` | `skill.prob.joint.thinking.jacobian` | Масштаб объёма определяется модулем якобиана обратного отображения.
`skill.prob.cov.dependence.read_scatter_direction` | `skill.prob.cov.dependence.compare_scatter_strength` | Влияние выброса оценивается относительно направления облака.
`skill.prob.variance.thinking.moments` | `skill.prob.cov.correlation_coefficient.compute_covariance` | Для смешанного момента проверяют центрирование и существование.
`skill.prob.cov.correlation_coefficient.compute_covariance` | `skill.prob.cov.correlation_coefficient.compute_correlation` | Числитель есть ковариация, знаменатель — произведение положительных стандартных отклонений.
`skill.prob.variance.computation.compute_standard_deviation` | `skill.prob.cov.correlation_coefficient.compute_correlation` | Числитель есть ковариация, знаменатель — произведение положительных стандартных отклонений.
`algebra.identities.square_sum` | `skill.prob.cov.thinking.prove_var_sum` | При раскрытии квадрата появляются смешанные центрированные произведения.
`skill.prob.cov.correlation_coefficient.compute_covariance` | `skill.prob.cov.thinking.prove_var_sum` | При раскрытии квадрата появляются смешанные центрированные произведения.
`skill.prob.cov.correlation_coefficient.compute_covariance` | `skill.prob.cov.thinking.uncorrelated_counter` | Контрпример обязан дать нулевую ковариацию.
`skill.prob.space.experiment_model.encode_outcomes` | `skill.prob.simulation.event_frequency.design_random_generator` | Генерируемый результат должен однозначно задавать исход.
`skill.prob.space.experiment_model.define_event_from_condition` | `skill.prob.simulation.event_frequency.implement_event_indicator` | Предикат попадания определяет событие.
`skill.prob.axioms.probability_frequency.interpret_relative_frequency` | `skill.prob.simulation.event_frequency.run_repeated_simulation` | Частота вычисляется по числу попаданий и повторов.
`skill.prob.simulation.event_frequency.run_repeated_simulation` | `skill.prob.simulation.event_frequency.validate_simulation_estimate` | Сравнивают частотные оценки на сериях разной длины.
`skill.prob.variance.computation.compute_standard_deviation` | `skill.prob.simulation.thinking.mc_error` | Ошибка есть стандартное отклонение среднего.
`skill.prob.simulation.event_frequency.run_repeated_simulation` | `skill.prob.simulation.thinking.mc_validate` | С ориентиром сравнивают результат серии.
`skill.prob.conditional_expectation.thinking.compute` | `skill.prob.conditional_expectation.thinking.variance` | Отклонение разбивается добавлением и вычитанием условного среднего.
`skill.prob.space.experiment_model.define_event_from_condition` | `skill.prob.inequalities.thinking.markov` | Индикатор строится по событию превышения порога.
`skill.prob.variance.computation.compute_centered_second_moment` | `skill.prob.inequalities.thinking.chebyshev` | Квадрат отклонения неотрицателен, его ожидание равно дисперсии.
`skill.comb.combinations.unordered_selection.model_composition_constraints` | `skill.prob.additional_distributions.thinking.hypergeometric` | Выборки фиксированного состава делят на все равновероятные выборки.
`skill.prob.count.equiprobable_model.count_probability_ratio` | `skill.prob.additional_distributions.thinking.hypergeometric` | Выборки фиксированного состава делят на все равновероятные выборки.
`skill.prob.exponential_dist.waiting_time_model.identify_exponential_model` | `skill.prob.additional_distributions.thinking.gamma` | Слагаемые интерпретируют как времена ожидания.
`analysis.sequence_limits.definition` | `skill.prob.convergence.thinking.probability` | Предел к нулю берут для числовой последовательности вероятностей.
`analysis.sequence_limits.definition` | `skill.prob.convergence.thinking.distribution` | Для фиксированной точки непрерывности проверяют числовой предел.
`skill.prob.convergence.thinking.distribution` | `skill.prob.clt.thinking.apply` | Стандартизованная сумма сходится по распределению.
`sets.operations.complement` | `skill.prob.measure.thinking.sigma` | Проверяются дополнения и объединения счётных семейств.
`sets.families.union` | `skill.prob.measure.thinking.sigma` | Проверяются дополнения и объединения счётных семейств.
`skill.prob.rv.random_variable.describe_preimage_event` | `skill.prob.measure.thinking.measurable` | Прообразы ограничений должны быть событиями.

## После прохода

553 рёбер, 513 связанных. Размеры слабых компонент (размер × число): 439 × 1, 6 × 2, 5 × 3, 4 × 1, 3 × 5, 2 × 14, 1 × 938. Циклов и дублей нет. Транзитивных рёбер: 0.

Категория / тема | Навыки | Внутри | Вход извне | Выход наружу | Связаны | Изолированы | %
---|---:|---:|---:|---:|---:|---:|---:
**Арифметика** | 72 | 27 | 4 | 39 | 38 | 34 | 52.8
**Алгебра** | 104 | 46 | 9 | 20 | 59 | 45 | 56.7
**Геометрия** | 107 | 101 | 29 | 0 | 98 | 9 | 91.6
**Множества** | 43 | 14 | 1 | 33 | 21 | 22 | 48.8
**Логика** | 61 | 13 | 0 | 3 | 22 | 39 | 36.1
**Комбинаторика** | 75 | 60 | 21 | 6 | 73 | 2 | 97.3
**Дискретная математика** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Теория графов** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Теория чисел** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Линейная алгебра** | 293 | 0 | 2 | 10 | 11 | 282 | 3.8
**Математический анализ** | 497 | 0 | 4 | 5 | 7 | 490 | 1.4
**Теория вероятностей** | 199 | 176 | 46 | 0 | 184 | 15 | 92.5
**Статистика** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Дифференциальные уравнения** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Абстрактная алгебра** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Топология** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Численные методы** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Оптимизация** | 0 | 0 | 0 | 0 | 0 | 0 | —
