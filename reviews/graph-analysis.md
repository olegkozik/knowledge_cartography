# Анализ, многомерные конструкции и мера

16.12.2026 · Предметное ревью ИИ. Статус candidate. Стрелка от предпосылки к цели. Проверяется конкретное действие в критерии, не владение всей темой.

В 219 критериях действие встроено в общий шаблон, ещё в 26 доказательствах объект уточняет заголовок. Одноимённые действия в соседних темах (например, суммы Римана, признак Даламбера, пределы слева и справа в составе общей проверки) не образуют цепь только по порядку тем. Для отдельного уточнения: фразу «по всем направлениям» в многомерной непрерывности заменить требованием совместного предела. У xy²/(x²+y⁴) при продолжении нулём все прямые через начало дают нулевой предел, путь x=y² даёт 1/2. Для опровержения равномерной сходимости нужна ошибка, отделённая от нуля вдоль подпоследовательности, одной ненулевой ошибки мало. Вспомогательный инструмент — график частичных сумм. Альтернативы для пределов — оценки, эквивалентности, разложения, правило Лопиталя при выполнении условий.


## Только при условии (вне JSON)

- `analysis.function_limits.disprove_existence` → `analysis.multivariable.disprove_limit` — Сравнивают значения вдоль путей приближения.
- `analysis.function_limits.disprove_existence` → `analysis.multivariable_limits.path_counterexample` — Два пути дают несовместимые предельные значения.
- `linalg.invertibility.compute_inverse` → `analysis.inverse_function_theorem.inverse_derivative` — Для матричного представления обращают производную исходного отображения.
- `analysis.reals.prove_archimedean_property` → `analysis.reals.prove_rational_density` — Если предварительно требуется доказать свойство Архимеда.
- `analysis.reals.prove_nested_intervals` → `analysis.continuous_functions.prove_intermediate_value` — При доказательстве вложенными отрезками.
- `analysis.bounds.approximate_supremum` → `analysis.continuous_functions.prove_intermediate_value` — При доказательстве через точную верхнюю грань.
- `analysis.subsequences.construct` → `analysis.sequence_limits.disprove_convergence` — При двух подпоследовательностях с разными пределами.
- `analysis.mean_value.prove_fermat` → `analysis.mean_value.prove_rolle` — Если лемму Ферма требуется заново доказать.
- `analysis.mean_value.prove_rolle` → `analysis.mean_value.prove_lagrange` — Если требуется самостоятельный вывод используемой теоремы Ролля.
- `analysis.mean_value.prove_cauchy` → `analysis.mean_value.prove_lhopital_zero_over_zero` — При развёрнутом доказательстве вспомогательной теоремы Коши.
- `analysis.convexity.second_derivative_test` → `analysis.curve_sketching.convexity` — Через вторую производную.
- `algebra.quadratic.complete_square` → `analysis.integration_methods.rational_functions` — При интегрировании дробей с неприводимым квадратным знаменателем.
- `analysis.series.convergence_definition` → `linalg.dynamics.matrix_exponential` — Если экспоненту вычисляют рядом через частичные суммы.
- `analysis.limit_bounds.limsup` → `analysis.power_series.convergence_radius` — Для формулы Коши–Адамара.
- `analysis.function_sequences.uniform_test` → `analysis.limit_interchange.integration` — Для равномерной сходимости на отрезке.
- `analysis.integral_limits.dominated_convergence` → `analysis.limit_interchange.integration` — Если дана интегрируемая мажоранта.
- `linalg.vector_geometry.cross_product` → `analysis.surface_integrals.area_element` — Для параметризации поверхности в трёхмерном пространстве через векторное произведение.
- `geometry.radial.coordinate_regions` → `analysis.change_of_variables.polar_coordinates` — При переходе от кольца к прямоугольнику в полярных координатах.
- `analysis.hessian.construct` → `analysis.unconstrained_extrema.hessian_test` — Если матрица не дана и строится по функции.
- `analysis.constrained_extrema.lagrange_system` → `analysis.constrained_extrema.candidates` — При регулярных ограничениях и выборе множителей.
- `analysis.divergence_theorem.convert_to_volume_integral` → `analysis.divergence_theorem.closed_surface_flux` — При применении формулы Гаусса.
- `analysis.lebesgue_integral.signed_integrability` → `analysis.lp_spaces.membership` — При конечном p проверяют интегрируемость степени модуля.
- `analysis.sequence_limits.arithmetic` → `skill.prob.convergence.thinking.probability` — При вычислении числового предела через арифметические правила.

## Новые прямые кандидаты

От | К | Зачем нужно исходное действие
---|---|---
`algebra.ineq.transform` | `analysis.reals.order_properties` | Знак множителя определяет направление оценки.
`algebra.abs.distance_conditions` | `analysis.reals.absolute_value_bounds` | Двойное ограничение задаёт интервал расстояний от нуля.
`analysis.bounds.upper_bound` | `analysis.reals.completeness_axiom` | Аксиома требует наличия верхней границы непустого множества.
`analysis.bounds.supremum` | `analysis.reals.necessity_of_completeness` | Рациональная граница должна быть наименьшей для супремума.
`logic.contradiction.assume` | `analysis.reals.prove_archimedean_property` | Отрицают неограниченность натуральных, предполагая верхнюю границу.
`analysis.bounds.upper_bound` | `analysis.reals.prove_archimedean_property` | Отрицают неограниченность натуральных, предполагая верхнюю границу.
`analysis.bounds.supremum` | `analysis.reals.prove_nested_intervals` | Общая точка задаётся точной верхней гранью левых концов.
`analysis.bounds.upper_bound` | `analysis.bounds.supremum` | Минимальность проверяется среди верхних границ.
`analysis.bounds.lower_bound` | `analysis.bounds.infimum` | Максимальность проверяется среди нижних границ.
`sets.inclusion.membership` | `analysis.bounds.maximum_vs_supremum` | Грань является максимумом лишь при принадлежности множеству.
`logic.quantifiers.scope` | `analysis.bounds.approximate_supremum` | Элемент выбирается после задания допуска.
`algebra.function_definition.evaluate` | `analysis.functions.image` | Достижимость требует аргумента с нужным значением.
`algebra.function_graph.plotting_interpretation` | `analysis.functions.read_graph` | Свойства считывают по точкам графика.
`algebra.function_definition.evaluate` | `analysis.functions.piecewise_definition` | На границах частей согласуют значения.
`analysis.functions.domain` | `analysis.functions.evenness` | Сравнение значений при противоположных аргументах требует симметрии области.
`algebra.function_definition.evaluate` | `analysis.functions.evenness` | Сравнение значений при противоположных аргументах требует симметрии области.
`analysis.functions.domain` | `analysis.functions.periodicity` | Сдвиг сохраняет область и значения.
`algebra.function_definition.evaluate` | `analysis.functions.periodicity` | Сдвиг сохраняет область и значения.
`algebra.function_definition.evaluate` | `analysis.functions.monotonicity` | Сравнивают значения на упорядоченных аргументах.
`algebra.function_definition.evaluate` | `analysis.functions.injectivity` | Проверяют совпадение значений у разных аргументов.
`analysis.functions.composition_domain` | `analysis.functions.inverse` | Обратное соответствие проверяют двумя композициями.
`analysis.functions.domain` | `analysis.functions.composition_domain` | Внешняя функция ограничивает допустимые значения внутренней.
`analysis.functions.domain` | `analysis.elementary_functions.power` | Показатель определяет допустимые аргументы.
`algebra.rational.cancel` | `analysis.elementary_functions.rational` | При сокращении сохраняют исключённые точки.
`analysis.functions.monotonicity` | `analysis.elementary_functions.exponential` | Направление монотонности определяется основанием.
`algebra.logarithm.definition_domain` | `analysis.elementary_functions.logarithmic` | Логарифмическая связь задаётся обратным показательным равенством.
`algebra.trig.unit_circle` | `analysis.elementary_functions.trigonometric` | На окружности определяют знаки и нули.
`analysis.elementary_functions.trigonometric` | `analysis.elementary_functions.inverse_trigonometric` | Ветвь выбирают с учётом периодичности.
`algebra.function_graph.plotting_interpretation` | `analysis.elementary_functions.graph_transformations` | Изменяют координаты точек исходного графика.
`analysis.metric_spaces.verify_axioms` | `analysis.metric_spaces.construct_metrics` | Предложенное расстояние проверяют по аксиомам.
`algebra.ineq.relation_symbolization` | `analysis.metric_topology.open_balls` | Расстояния ограничивают строгим неравенством.
`analysis.metric_topology.open_balls` | `analysis.metric_topology.openness` | В метрическом пространстве ищут шар вокруг каждой точки.
`analysis.metric_topology.openness` | `analysis.metric_topology.interior` | Внутренность состоит из открытых окрестностей внутри множества.
`sets.families.union` | `analysis.compactness.open_cover_test` | Из открытого покрытия выбирают конечное подпокрытие с тем же охватом.
`analysis.metric_topology.closedness` | `analysis.compactness.heine_borel` | В евклидовом пространстве проверяют замкнутость и ограниченность.
`analysis.bounds.boundedness` | `analysis.compactness.heine_borel` | В евклидовом пространстве проверяют замкнутость и ограниченность.
`analysis.subsequences.construct` | `analysis.compactness.prove_sequential_compactness` | Из произвольной последовательности нужно выделить сходящуюся.
`logic.counterexample.construct` | `analysis.compactness.counterexamples` | Нужен свидетель нарушения критерия компактности.
`analysis.connectedness.test` | `analysis.connectedness.prove_interval_connected` | Исключается разделение интервала на две открытые части.
`analysis.connectedness.test` | `analysis.connectedness.construct_disconnected_set` | Проверяют существование разделения.
`analysis.metric_completeness.test` | `analysis.metric_completeness.prove_closed_subspace_complete` | Всякая фундаментальная последовательность должна иметь предел в подпространстве.
`analysis.metric_completeness.test` | `analysis.metric_completeness.construct_incomplete_space` | Предъявляют фундаментальную последовательность без предела внутри.
`analysis.metric_completeness.test` | `analysis.metric_completeness.contraction_principle` | Проверяют полноту пространства действия сжатия.
`analysis.sequences.representation` | `analysis.sequences.explicit_formula` | Явную запись сверяют с правилом и начальными данными.
`analysis.sequences.evaluate_terms` | `analysis.sequences.plot` | Ординатами служат члены с натуральными индексами.
`analysis.bounds.boundedness` | `analysis.sequences.boundedness` | Общие границы ищут для множества значений.
`arithmetic.powers.evaluate` | `analysis.sequences.geometric_progression` | Повторное умножение выражается степенью знаменателя.
`logic.quantifiers.scope` | `analysis.sequence_limits.definition` | Порог зависит от допуска и предшествует выбору индекса.
`analysis.sequence_limits.definition` | `analysis.sequence_limits.epsilon_proof` | Выбирают порог для произвольного допуска.
`analysis.sequence_limits.tail_interpretation` | `analysis.sequence_limits.prove_uniqueness` | Хвост должен попасть одновременно в две непересекающиеся окрестности.
`analysis.sequence_limits.tail_interpretation` | `analysis.sequence_limits.prove_boundedness` | Оценки хвоста и конечного начала объединяют в одну границу.
`analysis.sequences.boundedness` | `analysis.sequence_limits.prove_boundedness` | Оценки хвоста и конечного начала объединяют в одну границу.
`analysis.sequence_limits.definition` | `analysis.sequence_limits.prove_sum_rule` | Допуск делится между двумя слагаемыми, ошибки суммируются.
`analysis.reals.triangle_inequality_proof` | `analysis.sequence_limits.prove_sum_rule` | Допуск делится между двумя слагаемыми, ошибки суммируются.
`analysis.sequence_limits.definition` | `analysis.sequence_limits.prove_squeeze_theorem` | Выбирают общий порог для обеих границ.
`analysis.monotone_sequences.state_convergence_theorem` | `analysis.monotone_sequences.prove_convergence_theorem` | Доказывают переход от ограниченной монотонности к пределу.
`analysis.sequences.boundedness` | `analysis.monotone_sequences.apply_convergence_theorem` | Обе гипотезы проверяют для данной последовательности.
`analysis.sequences.monotonicity` | `analysis.monotone_sequences.apply_convergence_theorem` | Обе гипотезы проверяют для данной последовательности.
`analysis.sequences.monotonicity` | `analysis.monotone_sequences.recursive_convergence` | Рекурсия должна сохранять интервал и порядок соседних членов.
`analysis.sequences.representation` | `analysis.monotone_sequences.recursive_convergence` | Рекурсия должна сохранять интервал и порядок соседних членов.
`analysis.sequences.representation` | `analysis.monotone_sequences.recursive_limit` | При непрерывности предел подставляют в правило рекурсии.
`analysis.continuity.definition_at_point` | `analysis.monotone_sequences.recursive_limit` | При непрерывности предел подставляют в правило рекурсии.
`analysis.sequence_limits.disprove_convergence` | `analysis.monotone_sequences.weakened_hypotheses_counterexamples` | Нужно показать расходимость при сохранении одной гипотезы.
`analysis.subsequences.construct` | `analysis.subsequences.prove_limit_preservation` | Возрастающие индексы пересекают порог исходной последовательности.
`analysis.sequence_limits.definition` | `analysis.subsequences.prove_limit_preservation` | Возрастающие индексы пересекают порог исходной последовательности.
`analysis.sequences.boundedness` | `analysis.subsequences.apply_bolzano_weierstrass` | Проверяют ограниченность перед выводом о подпоследовательности.
`analysis.subsequences.construct` | `analysis.subsequences.prove_bolzano_weierstrass` | Из последовательных интервалов выбирают члены с растущими индексами.
`logic.quantifiers.scope` | `analysis.subsequences.state_cauchy_criterion` | Оба индекса следуют за общим порогом.
`analysis.subsequences.state_cauchy_criterion` | `analysis.subsequences.prove_cauchy_criterion` | Доказывают обе импликации между фундаментальностью и сходимостью.
`analysis.sequence_limits.definition` | `analysis.subsequences.prove_cauchy_criterion` | Доказывают обе импликации между фундаментальностью и сходимостью.
`analysis.subsequences.state_cauchy_criterion` | `analysis.subsequences.apply_cauchy_criterion` | Оценивают произвольную пару в хвосте.
`analysis.limit_bounds.limsup` | `analysis.limit_bounds.convergence_by_equality` | Сопоставляют верхний и нижний пределы, проверяя конечность.
`analysis.limit_bounds.liminf` | `analysis.limit_bounds.convergence_by_equality` | Сопоставляют верхний и нижний пределы, проверяя конечность.
`logic.quantifiers.scope` | `analysis.cauchy_sequences.state_criterion` | Один порог выбирается для всех пар поздних индексов.
`analysis.cauchy_sequences.state_criterion` | `analysis.cauchy_sequences.verify_definition` | Проверка следует условию Коши.
`logic.quantifiers.negate` | `analysis.cauchy_sequences.disprove_cauchy` | При отрицании один допуск нарушается после любого порога.
`analysis.cauchy_sequences.state_criterion` | `analysis.cauchy_sequences.prove_real_criterion` | В R связывают условие Коши с существованием предела.
`analysis.sequence_limits.definition` | `analysis.cauchy_sequences.prove_real_criterion` | В R связывают условие Коши с существованием предела.
`logic.quantifiers.scope` | `analysis.function_limits.epsilon_delta_definition` | Радиус зависит от допуска и выбирается до аргумента.
`analysis.function_limits.epsilon_delta_definition` | `analysis.function_limits.epsilon_delta_proof` | Оценка должна работать на всей проколотой окрестности.
`analysis.function_limits.one_sided_limits` | `analysis.function_limits.two_sided_existence` | Сравнивают конечные пределы с обеих сторон.
`analysis.sequence_limits.definition` | `analysis.function_limits.apply_sequential_criterion` | Предел проверяют на всех допустимых сходящихся последовательностях.
`logic.quantifiers.negate` | `analysis.function_limits.prove_sequential_criterion` | Отрицание определения даёт точки нарушения на каждом масштабе.
`analysis.function_limits.epsilon_delta_definition` | `analysis.function_limits.prove_sequential_criterion` | Отрицание определения даёт точки нарушения на каждом масштабе.
`analysis.one_sided_limits.left` | `analysis.one_sided_limits.two_sided_existence` | Левый и правый пределы должны совпасть.
`analysis.one_sided_limits.right` | `analysis.one_sided_limits.two_sided_existence` | Левый и правый пределы должны совпасть.
`logic.quantifiers.scope` | `analysis.one_sided_limits.prove_infinite_limit` | Для любой границы выбирают окрестность.
`arithmetic.fractions.reciprocal` | `analysis.infinitesimals.reciprocal_relation` | Переход к обратной связывает рост модуля и стремление к нулю.
`analysis.infinitesimals.recognize` | `analysis.infinitesimals.reciprocal_relation` | Переход к обратной связывает рост модуля и стремление к нулю.
`analysis.infinitesimals.recognize_infinite` | `analysis.infinitesimals.reciprocal_relation` | Переход к обратной связывает рост модуля и стремление к нулю.
`analysis.reals.triangle_inequality_proof` | `analysis.infinitesimals.prove_sum_rule` | Модуль суммы ограничивают суммой исчезающих ошибок.
`analysis.infinitesimals.recognize` | `analysis.infinitesimals.prove_sum_rule` | Модуль суммы ограничивают суммой исчезающих ошибок.
`analysis.bounds.boundedness` | `analysis.infinitesimals.prove_bounded_product` | Общая граница множителя оставляет стремление к нулю.
`analysis.infinitesimals.recognize` | `analysis.infinitesimals.prove_bounded_product` | Общая граница множителя оставляет стремление к нулю.
`logic.counterexample.construct` | `analysis.infinitesimals.indeterminate_forms` | Разные результаты опровергают однозначность формы.
`analysis.infinitesimals.recognize` | `analysis.asymptotics.little_o` | Отношение должно быть бесконечно малым.
`analysis.asymptotics.equivalence` | `analysis.asymptotics.substitute_equivalent_factors` | Замену множителя обосновывают отношением с пределом один.
`analysis.asymptotics.equivalence` | `analysis.asymptotics.cancellation_counterexample` | Исходные эквивалентности сохраняются, но главные члены сокращаются.
`algebra.function_definition.evaluate` | `analysis.continuity.definition_at_point` | Сравнивают предел со значением в точке.
`analysis.continuity.definition_at_point` | `analysis.continuity.epsilon_delta_proof` | В определение предела подставляют значение функции.
`analysis.function_limits.epsilon_delta_definition` | `analysis.continuity.epsilon_delta_proof` | В определение предела подставляют значение функции.
`analysis.continuity.definition_at_point` | `analysis.continuity.on_domain` | Условие проверяют в каждой точке относительно области.
`analysis.continuity.definition_at_point` | `analysis.continuity.arithmetic` | Сохранение непрерывности требует соответствующих свойств операндов.
`analysis.functions.composition_domain` | `analysis.continuity.prove_composition` | Внешний допуск определяет требование к внутренней функции.
`analysis.continuity.epsilon_delta_proof` | `analysis.continuity.prove_composition` | Внешний допуск определяет требование к внутренней функции.
`analysis.continuity.definition_at_point` | `analysis.continuity.removable_discontinuity` | Конечный предел задаёт значение непрерывного продолжения.
`analysis.function_limits.one_sided_limits` | `analysis.continuity.jump_discontinuity` | Скачок задают разные конечные односторонние пределы.
`analysis.function_limits.one_sided_limits` | `analysis.continuity.second_kind_discontinuity` | Проверяют отсутствие конечного предела хотя бы с одной стороны.
`analysis.function_limits.two_sided_existence` | `analysis.continuity.piecewise_matching` | В точке склейки пределы сравнивают между собой и со значением.
`analysis.continuity.definition_at_point` | `analysis.continuity.piecewise_matching` | В точке склейки пределы сравнивают между собой и со значением.
`analysis.continuity.removable_discontinuity` | `analysis.discontinuities.remove` | В точке ставят найденный предел.
`analysis.continuity.second_kind_discontinuity` | `analysis.discontinuities.construct_second_kind` | Пример обязан иметь нарушение хотя бы с одной стороны.
`analysis.continuity.on_domain` | `analysis.continuous_functions.intermediate_value` | Для промежуточного значения проверяют непрерывность на отрезке.
`analysis.continuity.on_domain` | `analysis.continuous_functions.root_existence` | Требуются непрерывность на отрезке и смена знака.
`analysis.continuity.on_domain` | `analysis.continuous_functions.extreme_value` | Для достижения экстремума проверяют непрерывность.
`analysis.subsequences.apply_bolzano_weierstrass` | `analysis.continuous_functions.prove_extreme_value` | Выделяют сходящуюся подпоследовательность.
`analysis.subsequences.apply_bolzano_weierstrass` | `analysis.continuous_functions.prove_boundedness` | Из предположения неограниченности строят противоречие компактности.
`logic.contradiction.assume` | `analysis.continuous_functions.prove_boundedness` | Из предположения неограниченности строят противоречие компактности.
`logic.counterexample.construct` | `analysis.continuous_functions.noncompact_counterexamples` | Пример сохраняет непрерывность и нарушает заключение.
`analysis.continuity.on_domain` | `analysis.continuous_functions.noncompact_counterexamples` | Пример сохраняет непрерывность и нарушает заключение.
`analysis.functions.monotonicity` | `analysis.continuous_functions.inverse_continuity` | Учитывают строгую монотонность и непрерывность на интервале.
`analysis.continuity.on_domain` | `analysis.continuous_functions.inverse_continuity` | Учитывают строгую монотонность и непрерывность на интервале.
`logic.quantifiers.scope` | `analysis.uniform_continuity.definition` | Один радиус выбирают до пары точек.
`analysis.uniform_continuity.definition` | `analysis.uniform_continuity.compare_pointwise` | Сравнивают зависимость радиуса от точки в двух определениях.
`analysis.continuity.definition_at_point` | `analysis.uniform_continuity.compare_pointwise` | Сравнивают зависимость радиуса от точки в двух определениях.
`analysis.uniform_continuity.definition` | `analysis.uniform_continuity.prove` | Требуется общая оценка на всю область.
`analysis.uniform_continuity.definition` | `analysis.uniform_continuity.disprove` | Отрицают существование единого радиуса.
`analysis.uniform_continuity.definition` | `analysis.uniform_continuity.prove_heine_cantor` | Из локального условия выводят равномерное на компакте.
`analysis.continuity.definition_at_point` | `analysis.uniform_continuity.prove_heine_cantor` | Из локального условия выводят равномерное на компакте.
`analysis.uniform_continuity.definition` | `analysis.uniform_continuity.lipschitz_bound` | Постоянная Липшица задаёт единый радиус.
`analysis.metric_topology.openness` | `analysis.continuous_maps.open_preimages` | Проверяют открытость прообразов.
`analysis.sequence_limits.definition` | `analysis.continuous_maps.sequential_test` | Следят за пределами образов последовательностей.
`analysis.derivative.definition` | `analysis.derivative.compute_by_definition` | Предел берут именно у разностного отношения.
`algebra.function_linear.coefficients` | `analysis.derivative.tangent_slope` | Производная выражает угловой коэффициент касательной.
`analysis.function_limits.one_sided_limits` | `analysis.derivative.one_sided_derivatives` | Сравнивают односторонние пределы отношения приращений.
`analysis.derivative.definition` | `analysis.derivative.prove_continuity` | Исчезновение приращения выводят из конечного предела отношения.
`analysis.continuity.definition_at_point` | `analysis.derivative.prove_continuity` | Исчезновение приращения выводят из конечного предела отношения.
`analysis.continuity.definition_at_point` | `analysis.derivative.continuous_nondifferentiable_example` | Нужны непрерывность и нарушение дифференцируемости в одной точке.
`analysis.derivative.differentiability` | `analysis.derivative.continuous_nondifferentiable_example` | Нужны непрерывность и нарушение дифференцируемости в одной точке.
`analysis.derivative.rate_interpretation` | `analysis.derivative.physical_interpretation` | Локальная скорость получает физические единицы.
`analysis.derivative.one_sided_derivatives` | `analysis.derivative.piecewise_differentiability` | В склейке проверяют непрерывность и оба односторонних отношения.
`analysis.continuity.definition_at_point` | `analysis.derivative.piecewise_differentiability` | В склейке проверяют непрерывность и оба односторонних отношения.
`analysis.functions.monotonicity` | `analysis.derivative.local_vs_global` | Монотонность требует сравнения на интервале.
`analysis.functions.composition_domain` | `analysis.differentiation.chain_rule` | Выделяют внутренний аргумент и внешнюю функцию.
`analysis.functions.injectivity` | `analysis.differentiation.inverse_rule` | Для обратной ветви нужна однозначная обратимость.
`analysis.derivative.definition` | `analysis.differentiation.prove_product_rule` | Раскладывается отношение приращения произведения к шагу.
`analysis.differentials.definition` | `analysis.differentiation.prove_chain_rule` | Линейные части компонуются с контролем остатков.
`analysis.asymptotics.little_o` | `analysis.differentiation.prove_chain_rule` | Линейные части компонуются с контролем остатков.
`analysis.differentiation.higher_derivatives` | `analysis.higher_derivatives.apply_leibniz_rule` | В сумме участвуют производные разных порядков с биномиальными весами.
`skill.comb.combinations.unordered_selection.compute_binomial_coefficient` | `analysis.higher_derivatives.apply_leibniz_rule` | В сумме участвуют производные разных порядков с биномиальными весами.
`analysis.differentiation.higher_derivatives` | `analysis.higher_derivatives.smoothness` | Проверяется непрерывность производных требуемых порядков.
`analysis.continuity.on_domain` | `analysis.higher_derivatives.smoothness` | Проверяется непрерывность производных требуемых порядков.
`analysis.derivative.definition` | `analysis.differentials.prove_linear_approximation_equivalence` | Остаток после деления на приращение стремится к нулю.
`analysis.asymptotics.little_o` | `analysis.differentials.prove_linear_approximation_equivalence` | Остаток после деления на приращение стремится к нулю.
`arithmetic.round.error_bounds` | `analysis.differentials.absolute_vs_relative_error` | Абсолютную ошибку относят к ненулевой базе.
`arithmetic.fractions.meaning` | `analysis.differentials.absolute_vs_relative_error` | Абсолютную ошибку относят к ненулевой базе.
`analysis.derivative.one_sided_derivatives` | `analysis.mean_value.prove_fermat` | Знаки слева и справа ограничивают общую производную.
`analysis.continuous_functions.extreme_value` | `analysis.mean_value.prove_rolle` | Используют достижение экстремума на отрезке.
`algebra.function_linear.coefficients` | `analysis.mean_value.prove_lagrange` | Из функции вычитают линейную секущую.
`analysis.continuity.on_domain` | `analysis.mean_value.apply_lagrange` | На отрезке нужна непрерывность, внутри — дифференцируемость.
`analysis.derivative.differentiability` | `analysis.mean_value.apply_lagrange` | На отрезке нужна непрерывность, внутри — дифференцируемость.
`analysis.lhopital.check_conditions` | `analysis.mean_value.apply_lhopital` | Правило применяют после проверки гипотез.
`analysis.mean_value.apply_lagrange` | `analysis.mean_value.prove_zero_derivative_constant` | К каждой паре точек применяют оценку приращения.
`analysis.lhopital.check_conditions` | `analysis.lhopital.compute_limit` | До дифференцирования проверяют форму и условия.
`analysis.lhopital.check_conditions` | `analysis.lhopital.inapplicable_case` | Выявляют конкретную нарушенную гипотезу.
`analysis.differentiation.higher_derivatives` | `analysis.taylor.polynomial` | Коэффициенты определяются производными в центре.
`analysis.asymptotics.little_o` | `analysis.taylor.peano_remainder` | Малое o задаёт порядок ошибки.
`analysis.higher_derivatives.smoothness` | `analysis.taylor.lagrange_remainder` | Для остатка указывают требуемую гладкость.
`analysis.differentiation.higher_derivatives` | `analysis.taylor.bound_remainder` | Оценивают производную нужного порядка.
`analysis.asymptotics.leading_term` | `analysis.taylor.limits_by_expansion` | После сокращений нужен первый ненулевой член.
`analysis.asymptotics.leading_term` | `analysis.taylor.local_behavior` | Сопоставляют знак главного члена и величину ошибки.
`analysis.differentiation.higher_derivatives` | `analysis.convexity.second_derivative_test` | Анализируют знак второй производной.
`analysis.convexity.definition_test` | `analysis.convexity.prove_finite_jensen` | Неравенство для двух весов задаёт выпуклость.
`analysis.derivative.differentiability` | `analysis.curve_sketching.critical_points` | Внутри области учитывают и отсутствие производной.
`analysis.extrema.stationary_points` | `analysis.curve_sketching.second_derivative_test` | Вторую производную проверяют в стационарной точке.
`analysis.differentiation.higher_derivatives` | `analysis.curve_sketching.second_derivative_test` | Вторую производную проверяют в стационарной точке.
`analysis.curve_sketching.convexity` | `analysis.curve_sketching.inflection_points` | Перегиб требует изменения выпуклости.
`analysis.function_limits.one_sided_limits` | `analysis.curve_sketching.vertical_asymptotes` | Проверяют неограниченный рост хотя бы с одной стороны.
`analysis.function_limits.infinite_limit` | `analysis.curve_sketching.vertical_asymptotes` | Проверяют неограниченный рост хотя бы с одной стороны.
`analysis.function_limits.limit_at_infinity` | `analysis.curve_sketching.oblique_asymptotes` | Коэффициенты и остаток определяют при уходе аргумента на бесконечность.
`analysis.functions.domain` | `analysis.curve_sketching.plot` | При построении согласуют область, ход и изгиб графика.
`analysis.curve_sketching.monotonic_intervals` | `analysis.curve_sketching.plot` | При построении согласуют область, ход и изгиб графика.
`analysis.curve_sketching.convexity` | `analysis.curve_sketching.plot` | При построении согласуют область, ход и изгиб графика.
`algebra.expr.modeling_substitution` | `analysis.curve_sketching.optimization` | Зависимости условия превращают в целевую функцию.
`algebra.function_linear.coefficients` | `analysis.parametric_curves.tangent_slope` | Наклон задаётся коэффициентом касательной при её невертикальности.
`arithmetic.round.error_bounds` | `analysis.root_finding.bisection_error` | Отклонение корня ограничивают длиной оставшегося отрезка.
`analysis.antiderivatives.definition` | `analysis.antiderivatives.verify` | Сравнивают производную ответа с подынтегральной функцией.
`analysis.antiderivatives.definition` | `analysis.antiderivatives.prove_constant_difference` | Разность первообразных имеет нулевую производную.
`analysis.differentiation.sum_rule` | `analysis.antiderivatives.prove_constant_difference` | Разность первообразных имеет нулевую производную.
`analysis.antiderivatives.definition` | `analysis.antiderivatives.constants_on_components` | Условие на производную действует на каждой компоненте.
`analysis.differentiation.chain_rule` | `analysis.integration_methods.justify_substitution` | У подставленной первообразной берут производную композиции.
`analysis.antiderivatives.definition` | `analysis.integration_methods.justify_substitution` | У подставленной первообразной берут производную композиции.
`analysis.differentiation.product_rule` | `analysis.integration_methods.derive_parts` | Интегрируют два слагаемых производной произведения.
`analysis.integration_methods.substitution` | `analysis.integration_methods.trigonometric_substitution` | Тригонометрическая замена требует преобразования дифференциала.
`analysis.antiderivatives.verify` | `analysis.integration_methods.compare_methods` | Выбор метода завершают проверкой первообразной.
`analysis.riemann_integral.partition` | `analysis.integral_sums.riemann_sum` | Сумму строят по частям разбиения.
`analysis.riemann_integral.partition` | `analysis.integral_sums.upper_darboux_sum` | На каждом участке берут супремум.
`analysis.bounds.supremum` | `analysis.integral_sums.upper_darboux_sum` | На каждом участке берут супремум.
`analysis.riemann_integral.partition` | `analysis.integral_sums.lower_darboux_sum` | На каждом участке берут инфимум.
`analysis.bounds.infimum` | `analysis.integral_sums.lower_darboux_sum` | На каждом участке берут инфимум.
`analysis.integral_sums.upper_darboux_sum` | `analysis.integral_sums.darboux_gap` | Сравнивают две суммы на общем разбиении.
`analysis.integral_sums.lower_darboux_sum` | `analysis.integral_sums.darboux_gap` | Сравнивают две суммы на общем разбиении.
`analysis.riemann_integral.partition` | `analysis.riemann_integral.tagged_sum` | Длины частей и метки относятся к одним узлам.
`analysis.riemann_integral.partition` | `analysis.riemann_integral.integrability_definition` | Предел контролируется мелкостью разбиения.
`analysis.riemann_integral.tagged_sum` | `analysis.riemann_integral.limit_of_sums` | Вычисляют предел последовательности размеченных сумм.
`analysis.sequence_limits.arithmetic` | `analysis.riemann_integral.limit_of_sums` | Вычисляют предел последовательности размеченных сумм.
`analysis.bounds.supremum` | `analysis.riemann_integral.darboux_sums` | Верхние и нижние грани выбирают по частям.
`analysis.bounds.infimum` | `analysis.riemann_integral.darboux_sums` | Верхние и нижние грани выбирают по частям.
`analysis.riemann_integral.partition` | `analysis.riemann_integral.darboux_sums` | Верхние и нижние грани выбирают по частям.
`analysis.riemann_integral.darboux_sums` | `analysis.riemann_integral.darboux_criterion` | Разность верхней и нижней сумм делают малой.
`analysis.uniform_continuity.definition` | `analysis.riemann_integral.prove_continuous_integrability` | Общая мелкость контролирует колебания на всех частях.
`analysis.riemann_integral.darboux_sums` | `analysis.riemann_integral.nonintegrable_example` | Ненулевая разность сумм сохраняется при измельчении.
`analysis.riemann_integral.bounds` | `analysis.integral_properties.bound_by_extrema` | Границы функции умножают на длину отрезка.
`analysis.continuity.definition_at_point` | `analysis.fundamental_theorem.prove_integral_derivative` | Отклонение среднего ограничивают локальным колебанием.
`analysis.antiderivatives.definition` | `analysis.fundamental_theorem.prove_newton_leibniz` | Используют общую производную интеграла и первообразной.
`algebra.function_definition.evaluate` | `analysis.fundamental_theorem.apply_newton_leibniz` | Вычисляют значения первообразной на концах.
`analysis.fundamental_theorem.state_integral_derivative` | `analysis.fundamental_theorem.variable_limits` | Дифференцируют композицию интеграла и переменной границы.
`analysis.differentiation.chain_rule` | `analysis.fundamental_theorem.variable_limits` | Дифференцируют композицию интеграла и переменной границы.
`algebra.function_graph.equation_intersections` | `analysis.integral_applications.area_between_graphs` | По пересечениям определяют порядок графиков.
`analysis.parametric_curves.construct` | `analysis.integral_applications.arc_length` | Скорость относится к выбранному параметру кривой.
`arithmetic.fractions.meaning` | `analysis.integral_applications.mean_value` | Интеграл нормируют длиной промежутка.
`analysis.riemann_integral.tagged_sum` | `analysis.integral_applications.derive_from_sums` | Вклад малых частей суммируют до перехода к пределу.
`analysis.riemann_integral.partition` | `analysis.quadrature.rectangles` | Прямоугольники строят на частях отрезка.
`analysis.riemann_integral.partition` | `analysis.quadrature.trapezoids` | Основания трапеций задаются значениями в узлах.
`analysis.riemann_integral.partition` | `analysis.quadrature.simpson` | Квадратура использует согласованные группы узлов.
`analysis.improper_integrals.definition` | `analysis.improper_integrals.evaluate` | Вычисляют определяющий предел усечённых интегралов.
`analysis.improper_integrals.definition` | `analysis.improper_integrals.power_integrals` | Особенности у нуля и на бесконечности требуют отдельных пределов.
`analysis.improper_integrals.definition` | `analysis.improper_integrals.comparison` | Сравнивают на участке с особенностью.
`analysis.improper_integrals.definition` | `analysis.improper_integrals.limit_comparison` | Предел отношения берут у проблемной границы.
`analysis.improper_integrals.definition` | `analysis.improper_integrals.absolute_vs_conditional` | Сопоставляют сходимость исходного интеграла и интеграла модуля.
`algebra.absolute_value.interpret` | `analysis.improper_integrals.absolute_vs_conditional` | Сопоставляют сходимость исходного интеграла и интеграла модуля.
`analysis.improper_integrals.definition` | `analysis.improper_integrals.principal_value` | Односторонние пределы рассматривают раздельно.
`analysis.riemann_integral.partition` | `analysis.bounded_variation.total_variation` | Суммируют модули приращений по разбиению.
`algebra.absolute_value.interpret` | `analysis.bounded_variation.total_variation` | Суммируют модули приращений по разбиению.
`analysis.riemann_integral.partition` | `analysis.stieltjes.sums` | Приращения интегратора берут на частях разбиения.
`analysis.sequence_limits.definition` | `analysis.series.convergence_definition` | Рассматривается числовая последовательность частичных сумм.
`analysis.series.convergence_definition` | `analysis.series.prove_term_test` | Член выражают разностью соседних частичных сумм.
`analysis.sequence_limits.arithmetic` | `analysis.series.ratio_test` | Проверяется предел последовательности отношений.
`analysis.limit_bounds.limsup` | `analysis.series.root_test` | Берут верхний предел корней модулей.
`arithmetic.roots.evaluate` | `analysis.series.root_test` | Берут верхний предел корней модулей.
`analysis.sequences.monotonicity` | `analysis.series.alternating_test` | Модули должны убывать к нулю.
`algebra.absolute_value.interpret` | `analysis.series.absolute_vs_conditional` | Сравнивают ряд модулей и исходный.
`analysis.monotone_sequences.apply_convergence_theorem` | `analysis.series.prove_comparison` | Ограниченные монотонные частичные суммы сходятся.
`analysis.improper_integrals.definition` | `analysis.positive_series.integral_test` | Сходимость ряда связывают с интегралом на луче.
`algebra.absolute_value.interpret` | `analysis.absolute_convergence.test_absolute` | Исследуется ряд модулей.
`analysis.series.absolute_vs_conditional` | `analysis.absolute_convergence.test_conditional` | Нужна сходимость без абсолютной сходимости.
`analysis.series.convergence_definition` | `analysis.series_operations.absolute_rearrangement` | Контролируют частичные суммы до и после перестановки.
`algebra.sigma.indexing` | `analysis.series_operations.cauchy_product` | Индексы сомножителей имеют фиксированную сумму.
`analysis.sequence_limits.arithmetic` | `analysis.function_sequences.pointwise_limit` | При фиксированном аргументе остаётся числовая последовательность.
`logic.quantifiers.scope` | `analysis.function_sequences.uniform_definition` | Порог выбирают одновременно для всех точек.
`analysis.function_sequences.uniform_definition` | `analysis.function_sequences.uniform_test` | Одна верхняя грань ошибки контролирует всю область.
`analysis.bounds.supremum` | `analysis.function_sequences.uniform_test` | Одна верхняя грань ошибки контролирует всю область.
`analysis.function_sequences.uniform_definition` | `analysis.function_sequences.disprove_uniform_convergence` | Нарушают условие общего порога.
`analysis.series.convergence_definition` | `analysis.function_sequences.weierstrass_test` | Числовые мажоранты образуют сходящийся ряд.
`analysis.reals.triangle_inequality_proof` | `analysis.function_sequences.prove_limit_continuity` | Оценивают два равномерных отклонения и разность значений непрерывной функции.
`analysis.function_sequences.uniform_definition` | `analysis.function_sequences.prove_limit_continuity` | Оценивают два равномерных отклонения и разность значений непрерывной функции.
`analysis.function_sequences.uniform_test` | `analysis.function_sequences.termwise_integration` | Для интеграла остатка используют общую оценку на отрезке.
`analysis.riemann_integral.bounds` | `analysis.function_sequences.termwise_integration` | Для интеграла остатка используют общую оценку на отрезке.
`analysis.sequence_limits.definition` | `analysis.uniform_convergence.prove_pointwise` | Порог допускается выбирать для фиксированного аргумента.
`analysis.bounds.supremum` | `analysis.uniform_convergence.supremum_error_test` | Супремум ошибки должен стремиться к нулю.
`analysis.function_sequences.uniform_definition` | `analysis.uniform_convergence.supremum_error_test` | Супремум ошибки должен стремиться к нулю.
`analysis.function_sequences.uniform_definition` | `analysis.uniform_convergence.disprove` | Нарушают равномерность по точкам.
`analysis.subsequences.state_cauchy_criterion` | `analysis.function_series.uniform_cauchy_criterion` | Условие на хвост применяют с общим порогом по области.
`analysis.series.convergence_definition` | `analysis.function_series.convergence_domain` | Выделяют аргументы со сходящимся числовым рядом.
`analysis.function_sequences.uniform_definition` | `analysis.limit_interchange.prove_uniform_limit_continuity` | Из равномерной оценки получают непрерывность в точке.
`analysis.continuity.definition_at_point` | `analysis.limit_interchange.prove_uniform_limit_continuity` | Из равномерной оценки получают непрерывность в точке.
`logic.counterexample.construct` | `analysis.limit_interchange.counterexample` | Контрпример должен нарушать допустимость обмена пределов.
`analysis.series.convergence_definition` | `analysis.power_series.endpoints` | На каждом конце исследуют числовой ряд.
`analysis.series.comparison` | `analysis.power_series.prove_interior_absolute_convergence` | Внутри радиуса модули сравнивают с геометрической мажорантой.
`algebra.sigma.indexing` | `analysis.power_series.differentiate` | При дифференцировании смещают индекс и меняют коэффициент.
`algebra.sigma.indexing` | `analysis.power_series.integrate` | Интегрирование меняет степень и делитель.
`analysis.higher_derivatives.arbitrary_order` | `analysis.taylor_series.construct` | Для общего коэффициента требуется производная порядка n.
`analysis.higher_derivatives.smoothness` | `analysis.taylor_series.smooth_nonanalytic_example` | Гладкость сохраняется при нарушении аналитичности.
`logic.quantifiers.scope` | `analysis.equicontinuity.verify` | Для семейства один радиус работает для всех функций в точке.
`analysis.equicontinuity.verify` | `analysis.equicontinuity.disprove` | Отрицают общий для семейства контроль.
`analysis.equicontinuity.verify` | `analysis.equicontinuity.arzela_ascoli` | Проверяют равностепенную непрерывность семейства.
`linalg.orthogonality.test` | `analysis.fourier_series.trigonometric_orthogonality` | Нули попарных скалярных произведений отделяют гармоники.
`sets.notation.set_builder` | `analysis.multivariable.domain` | Допустимые наборы аргументов задают условиями на точки.
`analysis.functions.read_graph` | `analysis.multivariable.level_curves` | Уровень соответствует сечению графика.
`linalg.norms.compute` | `analysis.multivariable.prove_limit` | Отклонение контролируется нормой смещения.
`linalg.norms.compute` | `analysis.multivariable_limits.norm_estimate` | Аргумент ограничивается по норме.
`algebra.function_definition.evaluate` | `analysis.partial_derivatives.compute` | Остальные аргументы фиксируются как параметры.
`analysis.partial_derivatives.total_differentiability` | `analysis.partial_derivatives.gradient_and_directional_derivative` | Проверяют полную дифференцируемость и собирают компоненты градиента.
`analysis.gradient.compute` | `analysis.partial_derivatives.gradient_and_directional_derivative` | Проверяют полную дифференцируемость и собирают компоненты градиента.
`analysis.total_differential.normalized_remainder` | `analysis.partial_derivatives.total_differentiability` | Остаток должен быть мал по сравнению с нормой шага.
`linalg.matrices.dimensions` | `analysis.partial_derivatives.chain_rule` | Матрицы производных должны иметь согласованные размеры.
`analysis.derivative_map.jacobian_matrix` | `analysis.partial_derivatives.chain_rule` | Матрицы производных должны иметь согласованные размеры.
`analysis.gradient.compute` | `analysis.partial_derivatives.stationary_point_test` | Решают уравнение для градиента и проверяют форму вторых производных.
`analysis.hessian.construct` | `analysis.partial_derivatives.stationary_point_test` | Решают уравнение для градиента и проверяют форму вторых производных.
`linalg.quadratic_forms.definiteness` | `analysis.partial_derivatives.stationary_point_test` | Решают уравнение для градиента и проверяют форму вторых производных.
`analysis.partial_derivatives.compute` | `analysis.partial_derivatives.partials_insufficient_counterexample` | В примере частные производные есть, линейного приближения нет.
`analysis.partial_derivatives.total_differentiability` | `analysis.partial_derivatives.partials_insufficient_counterexample` | В примере частные производные есть, линейного приближения нет.
`analysis.partial_derivatives.compute` | `analysis.gradient.compute` | Компоненты градиента являются частными производными.
`analysis.gradient.compute` | `analysis.gradient.steepest_ascent` | Для дифференцируемой функции используют направление ненулевого градиента.
`analysis.multivariable.level_curves` | `analysis.gradient.level_surface_normal` | Градиент задаёт нормаль в регулярной точке уровня.
`analysis.gradient.compute` | `analysis.gradient.level_surface_normal` | Градиент задаёт нормаль в регулярной точке уровня.
`analysis.total_differential.normalized_remainder` | `analysis.total_differential.definition_test` | Определение требует малости нормированного остатка.
`linalg.norms.compute` | `analysis.total_differential.normalized_remainder` | Отношение ошибки к длине приращения должно исчезать.
`analysis.asymptotics.little_o` | `analysis.total_differential.normalized_remainder` | Отношение ошибки к длине приращения должно исчезать.
`analysis.partial_derivatives.compute` | `analysis.total_differential.partials_insufficient_counterexample` | Пример сохраняет частные производные при отсутствии дифференциала.
`analysis.partial_derivatives.total_differentiability` | `analysis.total_differential.partials_insufficient_counterexample` | Пример сохраняет частные производные при отсутствии дифференциала.
`analysis.partial_derivatives.compute` | `analysis.derivative_map.jacobian_matrix` | По строкам собирают частные производные компонент.
`linalg.linear_maps.test_linearity` | `analysis.derivative_map.linear_map_interpretation` | Линейная часть приращения сохраняет линейные комбинации.
`analysis.derivative_map.linear_map_interpretation` | `analysis.derivative_map.vector_differentiability` | Проверяют существование линейной части с малым остатком.
`linalg.matrix_representation.derive_composition_rule` | `analysis.multivariable_chain_rule.derive_matrix_formula` | Матрица композиции производных есть произведение матриц.
`analysis.multivariable_chain_rule.apply` | `analysis.multivariable_chain_rule.nested_composition` | Правило последовательно применяют к вложенным отображениям.
`analysis.partial_derivatives.compute` | `analysis.hessian.mixed_partials` | Дифференцируют по разным координатам последовательно.
`analysis.hessian.mixed_partials` | `analysis.hessian.construct` | Вне диагонали стоят смешанные производные.
`analysis.hessian.second_differential` | `analysis.multivariable_taylor.quadratic_approximation` | Квадратичный член задаёт второй дифференциал.
`analysis.partial_derivatives.compute` | `analysis.multivariable_taylor.polynomial` | Коэффициенты получают дифференцированием по координатам.
`analysis.taylor.polynomial` | `analysis.multivariable_taylor.derive_along_line` | На прямой используется одномерная формула Тейлора.
`linalg.quadratic_forms.definiteness` | `analysis.unconstrained_extrema.hessian_test` | Знак формы определяет тип невырожденной точки.
`analysis.gradient.compute` | `analysis.constrained_extrema.lagrange_system` | Связывают градиенты цели и ограничений.
`linalg.rank_nullity.rank` | `analysis.constrained_extrema.constraint_regularity` | Проверяют полноту ранга ограничений.
`analysis.derivative_map.jacobian_matrix` | `analysis.inverse_function_theorem.hypotheses` | Проверяют невырожденность производной.
`logic.counterexample.construct` | `analysis.inverse_function_theorem.global_counterexample` | Пример сохраняет локальную обратимость при нарушении глобальной.
`analysis.inverse_function_theorem.local_vs_global` | `analysis.inverse_function_theorem.global_counterexample` | Пример сохраняет локальную обратимость при нарушении глобальной.
`analysis.derivative_map.jacobian_matrix` | `analysis.implicit_function_theorem.hypotheses` | Проверяют блок производной по зависимым переменным.
`analysis.implicit_function_theorem.hypotheses` | `analysis.implicit_function_theorem.solvable_variables` | Выбирают блок с выполненными условиями разрешимости.
`logic.counterexample.construct` | `analysis.implicit_function_theorem.singular_jacobian_counterexample` | Сохраняют вырождение и проверяют требуемое нарушение.
`analysis.multiple_integrals.domain` | `analysis.multiple_integrals.change_order` | Ту же область описывают сечениями в другом порядке.
`analysis.change_of_variables.transform_domain` | `analysis.multiple_integrals.change_coordinates` | Меняют область и элемент объёма.
`analysis.change_of_variables.jacobian` | `analysis.multiple_integrals.change_coordinates` | Меняют область и элемент объёма.
`analysis.multiple_integrals.domain` | `analysis.iterated_integrals.integration_bounds` | Границы сечений становятся пределами интегрирования.
`analysis.iterated_integrals.integration_bounds` | `analysis.iterated_integrals.change_order` | Переписывают границы в обратном порядке.
`analysis.derivative_map.jacobian_matrix` | `analysis.change_of_variables.jacobian` | Якобиан есть определитель матрицы производных.
`linalg.determinants.compute` | `analysis.change_of_variables.jacobian` | Якобиан есть определитель матрицы производных.
`algebra.trig.unit_circle` | `analysis.change_of_variables.polar_coordinates` | Полярное преобразование задаёт координаты через синус и косинус.
`algebra.trig.unit_circle` | `analysis.change_of_variables.cylindrical_and_spherical` | Угловые координаты переводят в декартовы тригонометрическими функциями.
`analysis.parameter_integrals.differentiate_under_integral` | `analysis.parameter_integrals.leibniz_rule` | Суммируют внутреннее изменение и вклады подвижных концов.
`analysis.fundamental_theorem.variable_limits` | `analysis.parameter_integrals.leibniz_rule` | Суммируют внутреннее изменение и вклады подвижных концов.
`analysis.improper_integrals.definition` | `analysis.parameter_integrals.uniform_improper_convergence` | Предел усечённых интегралов контролируют равномерно по параметру.
`analysis.function_sequences.uniform_definition` | `analysis.parameter_integrals.uniform_improper_convergence` | Предел усечённых интегралов контролируют равномерно по параметру.
`analysis.integral_applications.arc_length` | `analysis.line_integrals.scalar` | Элемент длины взвешивается значением функции.
`analysis.parametric_curves.construct` | `analysis.line_integrals.vector` | Компоненты формы берут вдоль параметризованной кривой.
`analysis.surface_integrals.area_element` | `analysis.surface_integrals.scalar` | Подынтегральную функцию умножают на элемент площади.
`analysis.surface_integrals.consistent_orientation` | `analysis.surface_integrals.flux` | Знак потока зависит от выбранной нормали.
`analysis.line_integrals.vector` | `analysis.vector_fields.circulation` | Циркуляция есть интеграл поля вдоль замкнутой кривой.
`analysis.partial_derivatives.compute` | `analysis.vector_calculus.divergence` | Суммируют производные соответствующих компонент.
`analysis.partial_derivatives.compute` | `analysis.vector_calculus.curl` | Компоненты ротора задаются разностями производных.
`analysis.hessian.equality_conditions` | `analysis.vector_calculus.prove_curl_identities` | Сокращение смешанных членов требует перестановочности производных.
`analysis.gradient.compute` | `analysis.potential_fields.find_potential` | Градиент найденной функции должен совпасть с полем.
`analysis.green_theorem.statement` | `analysis.green_theorem.hypotheses` | Условия сверяют с формулировкой Грина.
`analysis.green_theorem.hypotheses` | `analysis.green_theorem.convert_to_double_integral` | До замены проверяют поле и границу.
`analysis.surface_integrals.consistent_orientation` | `analysis.stokes_theorem.boundary_orientation` | Направление обхода определяет выбранная нормаль.
`analysis.stokes_theorem.boundary_orientation` | `analysis.stokes_theorem.apply` | Ориентация контура должна соответствовать поверхности.
`analysis.divergence_theorem.statement` | `analysis.divergence_theorem.hypotheses` | Для перехода к объёму проверяют условия формулы.
`analysis.divergence_theorem.hypotheses` | `analysis.divergence_theorem.convert_to_volume_integral` | Интегрируют дивергенцию по области при выполнении условий.
`analysis.vector_calculus.divergence` | `analysis.divergence_theorem.convert_to_volume_integral` | Интегрируют дивергенцию по области при выполнении условий.
`analysis.partial_derivatives.compute` | `analysis.differential_forms.exterior_derivative` | Дифференцируют коэффициенты формы.
`analysis.differential_forms.exterior_derivative` | `analysis.differential_forms.closed_and_exact` | Для замкнутости проверяют нулевую внешнюю производную.
`analysis.differential_forms.pullback` | `analysis.manifolds.integrate_in_chart` | Форму переносят в область параметров карты.
`analysis.differential_forms.exterior_derivative` | `analysis.manifolds.general_stokes` | Внешняя производная интегрируется с учётом ориентации.
`analysis.manifolds.orientation` | `analysis.manifolds.general_stokes` | Внешняя производная интегрируется с учётом ориентации.
`sets.operations.complement` | `analysis.measurability.sigma_algebra` | Требуют замкнутость по дополнению и счётному объединению.
`sets.families.union` | `analysis.measurability.sigma_algebra` | Требуют замкнутость по дополнению и счётному объединению.
`sets.families.union` | `analysis.measurability.prove_measurable_limit` | Множества уровня предела задаются счётными операциями.
`sets.families.intersection` | `analysis.measurability.prove_measurable_limit` | Множества уровня предела задаются счётными операциями.
`analysis.measurability.measurable_function` | `analysis.measurability.simple_approximations` | Простые приближения должны оставаться измеримыми.
`sets.families.union` | `analysis.lebesgue_measure.countable_additivity` | Складывают меры счётного дизъюнктного семейства.
`analysis.lebesgue_measure.countable_additivity` | `analysis.lebesgue_measure.prove_continuity` | Переход к пределу сводится к сумме мер приращений.
`analysis.lebesgue_integral.simple_function` | `analysis.lebesgue_integral.nonnegative_function` | Используется супремум интегралов простых минорирующих функций.
`logic.counterexample.construct` | `analysis.integral_limits.missing_majorant_counterexample` | Строят нарушение вывода при снятии гипотезы.
`algebra.absolute_value.interpret` | `analysis.lp_spaces.norm` | В интеграл входит степень модуля.

## После прохода

1153 рёбер, 1093 связанных. Размеры слабых компонент (размер × число): 909 × 1, 6 × 2, 5 × 5, 4 × 7, 3 × 15, 2 × 37, 1 × 358. Циклов и дублей нет. Транзитивных рёбер: 0.

Категория / тема | Навыки | Внутри | Вход извне | Выход наружу | Связаны | Изолированы | %
---|---:|---:|---:|---:|---:|---:|---:
**Арифметика** | 72 | 27 | 4 | 48 | 38 | 34 | 52.8
**Алгебра** | 104 | 46 | 9 | 60 | 65 | 39 | 62.5
**Геометрия** | 107 | 101 | 28 | 2 | 98 | 9 | 91.6
**Множества** | 43 | 14 | 1 | 45 | 22 | 21 | 51.2
**Логика** | 61 | 13 | 0 | 28 | 23 | 38 | 37.7
**Комбинаторика** | 75 | 60 | 21 | 7 | 73 | 2 | 97.3
**Дискретная математика** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Теория графов** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Теория чисел** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Линейная алгебра** | 293 | 215 | 24 | 20 | 235 | 58 | 80.2
**Математический анализ** | 497 | 285 | 83 | 5 | 355 | 142 | 71.4
**Теория вероятностей** | 199 | 176 | 46 | 1 | 184 | 15 | 92.5
**Статистика** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Дифференциальные уравнения** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Абстрактная алгебра** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Топология** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Численные методы** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Оптимизация** | 0 | 0 | 0 | 0 | 0 | 0 | —
