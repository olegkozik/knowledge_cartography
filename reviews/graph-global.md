# Сквозная проверка и уточнение границ

16.12.2026 · Предметное ревью ИИ. Статус candidate. Стрелка от предпосылки к цели. Проверяется конкретное действие в критерии, не владение всей темой.

Повторная проверка учитывает и прежние условные таблицы P2/P3. При конкурирующих трактовках приоритет у этого прохода. В частности, измерение в пространстве допускает прямую трёхмерную формулу, составная площадь может быть дана суммой известных площадей, а раскрытие модуля допускает работу без интерпретации расстояния. Частные методы исключены из прямых. Корни без входа — точки входа, не свидетельства освоения. Изоляты ниже оставлены, если есть несколько маршрутов, не хватает карточки определения или граница слишком широка. Среди них отношение соседних коэффициентов можно получить алгеброй или подсчётом, а максимум — отношениями или симметрической инъекцией. Для разложения Жордана не навязываем конкретную процедуру поиска блоков. Для интегральных преобразований нужно уточнение класса функций и типа сходимости.


## Только при условии (вне JSON)

- `geometry.coord.distance` → `geometry.spatial_coord.distance_3d` — При выводе из плоского расстояния через проекцию. Снято с прямых.
- `geometry.area.basic_formulas` → `geometry.area.composite_figures` — Если площади частей нужно вычислить по формулам. Снято с прямых.
- `algebra.abs.distance_conditions` → `analysis.reals.absolute_value_bounds` — При переводе через расстояние на прямой. Снято с прямых.
- `algebra.poly_eq.integer_roots_multiplicity` → `linalg.characteristic_polynomial.algebraic_multiplicity` — Только для многочлена, где ищут рациональные корни. Спектр может содержать иррациональные и комплексные числа. Снято с прямых.
- `skill.prob.axioms.probability_frequency.state_probability_axioms` → `linalg.stochastic_matrices.verify` — Если обосновывают стохастичность через законы вероятности. Для проверки чисел достаточно неотрицательности и суммы один. Снято с прямых.
- `sets.finite.count` → `skill.comb.rules.uniform_multiplicity.construct_representations` — Если дополнительно считают представления. Задание отображения само по себе подсчёта не требует. Снято с прямых.
- `arithmetic.powers.evaluate` → `skill.prob.variance.thinking.moments` — Если вычисляют конкретные степени. Различение центрального и начального моментов возможно символически. Снято с прямых.
- `skill.prob.cov.correlation_coefficient.compute_covariance` → `skill.prob.variance.transformations.combine_variances` — Если ковариации не даны и их нужно вычислить. Снято с прямых.
- `skill.prob.cov.correlation_coefficient.compute_covariance` → `skill.prob.cov.thinking.prove_var_sum` — Если после символического вывода дополнительно подставляют данные. Снято с прямых.
- `linalg.matrices.matrix_vector_product` → `linalg.coordinates.change_basis` — При смене координат с готовой матрицей. Возможна перепись разложения без матрицы. Снято с прямых.
- `algebra.function_linear.coefficients` → `analysis.mean_value.prove_lagrange` — При явном расчёте коэффициентов секущей. Достаточно символической конструкции. Снято с прямых.
- `algebra.ineq.relation_symbolization` → `analysis.metric_topology.open_balls` — При записи шара неравенством в координатах. Снято с прямых.
- `linalg.vectors.coordinates` → `linalg.vectors.add` — Если компоненты требуется сначала получить из базиса. Снято с прямых.
- `algebra.absolute_value.interpret` → `linalg.determinants.volume_scaling` — При вычислении численного коэффициента через модуль. Интерпретация возможна на готовой величине. Снято с прямых.
- `analysis.functions.composition_domain` → `analysis.differentiation.chain_rule` — При построении композиции до дифференцирования. Для выделения внутренней функции не обязательно строить композицию заново. Снято с прямых.
- `analysis.sequence_limits.arithmetic` → `analysis.function_sequences.pointwise_limit` — Если числовой предел считают арифметическими правилами. Снято с прямых.
- `analysis.sequence_limits.arithmetic` → `analysis.riemann_integral.limit_of_sums` — При вычислении предела сумм арифметическими правилами. Снято с прямых.
- `algebra.function_definition.evaluate` → `analysis.partial_derivatives.compute` — Если сначала подставляют конкретные значения остальных переменных. Снято с прямых.
- `algebra.function_linear.coefficients` → `analysis.parametric_curves.tangent_slope` — Если составляют ещё и уравнение касательной. Снято с прямых.
- `linalg.inner_products.compute` → `linalg.adjoints.riesz_representation` — При вычислении значения представленного функционала в конкретной точке. Снято с прямых.
- `linalg.inner_products.verify_axioms` → `linalg.inner_products.prove_cauchy_schwarz` — При предварительной проверке нестандартного скалярного произведения. Снято с прямых.
- `linalg.matrices.multiply` → `linalg.invertibility.prove_inverse_uniqueness` — При проверке на числовых матрицах. Доказательство единственности символическое. Снято с прямых.
- `skill.prob.convergence.thinking.distribution` → `skill.prob.clt.thinking.apply` — Если сходимость требуется проверять непосредственно по функциям распределения. В применении ЦПТ её даёт теорема. Снято с прямых.
- `skill.prob.variance.computation.compute_centered_second_moment` → `skill.prob.inequalities.thinking.chebyshev` — Если дополнительно вычисляют численную дисперсию. В доказательстве достаточно узнать второй центральный момент. Снято с прямых.
- `skill.prob.conditional_expectation.thinking.compute` → `skill.prob.conditional_expectation.thinking.variance` — Если наряду с доказательством вычисляют условное среднее для примера. Снято с прямых.
- `algebra.absolute_value.interpret` → `analysis.lp_spaces.norm` — Если раскрывают модуль вещественного аргумента по знаку. Снято с прямых.
- `analysis.hessian.construct` → `analysis.partial_derivatives.stationary_point_test` — Если гессиан требуется построить самостоятельно. Снято с прямых.
- `analysis.taylor.polynomial` → `analysis.multivariable_taylor.derive_along_line` — Если сначала строят одномерный полином явно. Снято с прямых.
- `linalg.subspaces.criterion` → `linalg.kernel_image.prove_kernel_subspace` — Если подпространство проверяют отдельным критерием замкнутости. Снято с прямых.
- `linalg.subspaces.criterion` → `linalg.kernel_image.prove_image_subspace` — Если пользуются сокращённым признаком подпространства. Снято с прямых.
- `algebra.absolute_value.interpret` → `analysis.metric_spaces.function_distance` — В равномерной метрике берут модуль разности.
- `analysis.metric_topology.closure` → `analysis.metric_topology.boundary` — При вычислении через замыкание исключают внутренность.
- `algebra.sign_chart.sign_product` → `analysis.extrema.monotonicity_by_derivative` — Исследуется знак произведения.
- `geometry.area.basic_formulas` → `analysis.integral_applications.volume_by_sections` — Площадь сечения вычисляют по плоской фигуре.
- `analysis.infinitesimals.recognize` → `analysis.power_series.taylor_vs_function` — Для доказательства совпадения нужен исчезающий остаток.
- `skill.prob.axioms.addition_complement.compute_complement_probability` → `skill.prob.gaussian.graphical_probabilities.read_normal_probability` — Верхний хвост получается дополнением.
- `linalg.vector_geometry.scalar_triple_product` → `linalg.exterior_algebra.oriented_volume` — Если объём в трёхмерном пространстве вычисляют смешанным произведением.

## Новые прямые кандидаты

От | К | Зачем нужно исходное действие
---|---|---
`arithmetic.natural.place_value` | `arithmetic.natural.comparison` | Для десятичного сравнения сопоставляют разряды.
`arithmetic.numeral_systems.positional_notation` | `arithmetic.numeral_systems.conversion` | При переходе между основаниями меняются веса разрядов.
`arithmetic.numeral_systems.positional_notation` | `arithmetic.numeral_systems.arithmetic` | Перенос в соседний разряд определяется основанием.
`arithmetic.add_sub.meaning_inverse` | `arithmetic.add_sub.computation` | Сложение и вычитание реализуют прямую и обратную операции.
`arithmetic.mul_div.meaning_inverse` | `arithmetic.mul_div.computation` | Для деления учитывают обратимость умножения.
`arithmetic.fractions.meaning` | `arithmetic.fractions.mixed_convert` | Целая часть даёт целое число групп долей.
`arithmetic.fractions.meaning` | `arithmetic.fractions.compare` | Дроби сравнивают как доли одной единицы.
`arithmetic.divisibility.divisibility_remainder` | `arithmetic.divisibility.gcd` | Общий делитель обязан делить оба числа.
`arithmetic.divisibility.divisibility_remainder` | `arithmetic.divisibility.lcm` | Проверяют делимость кандидата на оба числа.
`logic.well_ordering.least` | `arithmetic.divisibility.division_algorithm_proof` | Остаток получают как наименьшую неотрицательную разность.
`arithmetic.natural.place_value` | `arithmetic.decimals.compare` | Десятичные значения сравниваются по весам разрядов.
`arithmetic.ratios.ratios_scale` | `arithmetic.ratios.direct_proportionality` | Сравнивают отношения при ненулевом аргументе.
`arithmetic.signed.number_line` | `arithmetic.signed.add_sub` | Знак суммы противоположно направленных величин зависит от порядка модулей.
`arithmetic.percent.find_rate` | `arithmetic.percent.percentage_change` | Относительное изменение выражается долей начального значения.
`arithmetic.divisibility.division_remainder` | `arithmetic.modular.residue_arithmetic` | Остаток приводят к допустимому диапазону.
`arithmetic.divisibility.divisibility_remainder` | `arithmetic.modular.euclidean_algorithm_integer_problems` | Разложение или остаток должны обосновать делимость.
`arithmetic.roots.evaluate` | `arithmetic.roots.simplify` | При выносе множителя извлекают корень из точной степени.
`algebra.absolute_value.interpret` | `algebra.absolute_value.equation` | Число решений определяется неотрицательностью модуля и расстоянием.
`algebra.absolute_value.interpret` | `algebra.abs_eq.inequalities` | Правая часть сравнивается с неотрицательным модулем.
`algebra.equivalence.equivalent_transformations` | `algebra.linear.solution_count` | После преобразований проверяют, осталось условие или тождество.
`algebra.expr.modeling_substitution` | `algebra.linear.equation_modeling` | Уравнение выражает условие через переменную.
`algebra.rational.domain` | `algebra.radicals.rationalize_monomial` | Сохраняют запрет нулевого знаменателя.
`arithmetic.roots.evaluate` | `algebra.quadratic.discriminant` | Действительные корни при положительном дискриминанте используют квадратный корень.
`algebra.rational.domain` | `algebra.rational_eq.transformation_choice` | Выбор метода не должен вернуть исключённые знаменатели.
`algebra.sigma.indexing` | `algebra.sigma.sum_transformations` | Преобразование суммы сохраняет соответствие индексов.
`analysis.elementary_functions.exponential` | `algebra.exp_eq.inequalities` | Сравнение показателей зависит от направления монотонности.
`algebra.radicals.domain` | `algebra.radical_eq.condition_systems` | Сохраняют условия существования радикалов.
`algebra.logarithm.definition_domain` | `algebra.log_eq.combined_methods` | В комбинированном решении нужны ограничения всех логарифмов.
`algebra.function_linear.coefficients` | `algebra.function_linear.line_plotting` | Формула прямой согласует наклон и свободный член.
`arithmetic.ratios.inverse_proportionality` | `algebra.function_rational.hyperbola` | При ненулевом коэффициенте произведение координат постоянно.
`algebra.rational.domain` | `algebra.function_rational.linear_fractional` | Знаменатель исключает полюс или выколотую точку.
`algebra.function_quadratic.parabola` | `algebra.function_quadratic.analysis` | Вершина определяет границу значений параболы.
`algebra.function_graph.plotting_interpretation` | `algebra.function_exponential.graphs_models` | Строят и интерпретируют график роста или спада.
`algebra.logarithm.definition_domain` | `algebra.function_logarithmic.composite_relationships` | Внутренний аргумент должен оставаться положительным.
`algebra.trig.unit_circle` | `algebra.trig_id.double_half` | Знак половинного угла выбирают по четверти.
`geometry.triangles.angles_sides` | `geometry.trig_triangle.circumradius_sine` | Выделяют угол напротив заданной стороны.
`geometry.coord.line_incidence` | `geometry.coord.line_circle` | Сравнивают условия принадлежности прямой и окружности.
`geometry.coord.circle_equation` | `geometry.coord.line_circle` | Сравнивают условия принадлежности прямой и окружности.
`sets.inclusion.membership` | `sets.notation.enumerate` | Каждый перечисленный объект проверяют на принадлежность.
`logic.statements.construct` | `sets.notation.predicate` | Множество описывается открытым условием.
`logic.statements.predicate` | `sets.notation.set_builder` | Для записи задают область переменной и условие.
`sets.inclusion.membership` | `sets.notation.empty` | Различие пустого множества и одноэлементного устанавливается по членству.
`sets.inclusion.membership` | `sets.notation.equality` | Сравнивается состав элементов.
`sets.inclusion.subset` | `sets.inclusion.distinguish` | Включение отличают от единичного членства.
`sets.notation.equality` | `sets.inclusion.proper` | Строгость требует несовпадения множеств.
`sets.inclusion.membership` | `sets.operations.union` | Проверяют членство хотя бы в одном операнде.
`sets.inclusion.membership` | `sets.operations.intersection` | Для пересечения членство требуется в обоих множествах.
`sets.inclusion.membership` | `sets.operations.difference` | Проверяют принадлежность первому и отсутствие во втором.
`sets.inclusion.membership` | `sets.operations.complement` | Инвертируют членство внутри универсума.
`logic.connectives.interpret` | `sets.operations.membership_logic` | Отношения членства кодируют логическими связками.
`sets.cartesian.tuples` | `sets.cartesian.construct` | Элементы произведения — упорядоченные кортежи.
`sets.cartesian.tuples` | `sets.cartesian.plot` | Точки изображают упорядоченные пары.
`sets.cartesian.tuples` | `sets.cartesian.plot_defined` | Проверяют условие на пару координат.
`sets.families.interpret` | `sets.families.union` | Объединение пробегает члены индексированного семейства.
`sets.families.interpret` | `sets.families.intersection` | Пересечение проверяет каждый член семейства.
`logic.quantifiers.scope` | `sets.families.quantifiers` | Условие на индекс переводят в существование или всеобщность.
`sets.families.union` | `sets.families.quantifiers` | Условие на индекс переводят в существование или всеобщность.
`sets.families.intersection` | `sets.families.quantifiers` | Условие на индекс переводят в существование или всеобщность.
`sets.finite.count` | `sets.finite.count_description` | Подсчёт относится к различным допустимым элементам.
`sets.inclusion.subset` | `sets.finite.count_complement` | Вычитают мощность вложенного исключаемого класса.
`sets.finite.count` | `sets.finite.count_complement` | Вычитают мощность вложенного исключаемого класса.
`sets.finite.types` | `sets.finite.multiplicity` | Считают вхождения каждого типа.
`sets.finite.multiplicity` | `sets.finite.representation` | Координаты вектора равны кратностям.
`sets.finite.multiplicity` | `sets.finite.equality` | Сравнивают кратности всех типов.
`sets.finite.multiplicity` | `sets.finite.size` | Общее число объектов есть сумма кратностей.
`arithmetic.add_sub.meaning_inverse` | `sets.finite.size` | Общее число объектов есть сумма кратностей.
`sets.inclusion.proper` | `sets.infinite.inclusion_cardinality` | Строгое включение рассматривают отдельно от сравнения мощностей.
`logic.statements.predicate` | `logic.statements.substitute` | После допустимой подстановки устанавливают истинность.
`logic.statements.truth` | `logic.statements.substitute` | После допустимой подстановки устанавливают истинность.
`logic.statements.predicate` | `logic.statements.construct` | Сохраняют свободные переменные и их области.
`logic.connectives.interpret` | `logic.connectives.formalize` | Семантика связок определяет формулу.
`logic.connectives.evaluate` | `logic.connectives.constraints` | Проверяют выполнение ограничений на значения связок.
`logic.connectives.scope` | `logic.truth_tables.evaluate` | При вычислении нужен порядок вложенных операций.
`logic.connectives.interpret` | `logic.conditionals.identify` | В импликации различают роли её аргументов.
`logic.conditionals.identify` | `logic.conditionals.converse` | Условие и заключение меняют местами.
`logic.conditionals.identify` | `logic.conditionals.inverse` | Отрицают обе распознанные части.
`logic.connectives.negate` | `logic.conditionals.inverse` | Отрицают обе распознанные части.
`logic.conditionals.identify` | `logic.conditionals.contrapositive` | Отрицания записывают в обратном порядке.
`logic.connectives.negate` | `logic.conditionals.contrapositive` | Отрицания записывают в обратном порядке.
`logic.conditionals.identify` | `logic.conditionals.compare` | Сопоставляют истинность исходной импликации и варианта.
`logic.connectives.evaluate` | `logic.conditionals.compare` | Сопоставляют истинность исходной импликации и варианта.
`logic.conditionals.identify` | `logic.conditionals.negate` | Отрицание сохраняет условие и отрицает заключение.
`logic.conditionals.identify` | `logic.conditionals.conditions` | Необходимость и достаточность зависят от направления.
`logic.conditionals.identify` | `logic.conditionals.formalize` | Перевод сохраняет направление условия.
`logic.connectives.evaluate` | `logic.equivalence.disprove` | Набор должен давать различные значения.
`logic.connectives.interpret` | `logic.equivalence.normal_forms` | Нормальная форма строится из конъюнкций, дизъюнкций и отрицаний.
`logic.quantifiers.scope` | `logic.quantifiers.formalize` | При переводе сохраняют область каждого квантора.
`logic.quantifiers.scope` | `logic.quantifiers.interpret` | При чтении учитывают порядок и область действия.
`logic.quantifiers.scope` | `logic.quantifiers.dependency` | Зависимость переменных задаётся вложенностью.
`logic.conditionals.identify` | `logic.inference.modus_ponens` | Из условия получают следствие.
`logic.conditionals.identify` | `logic.inference.modus_tollens` | Отрицание следствия позволяет отрицать условие.
`logic.connectives.negate` | `logic.inference.modus_tollens` | Отрицание следствия позволяет отрицать условие.
`logic.inference.read` | `logic.inference.validate` | Вывод проверяют для выделенных посылок и заключения.
`logic.conditionals.identify` | `logic.inference.fallacy` | Ошибочный вывод меняет роли условия и следствия.
`logic.direct_proof.setup` | `logic.direct_proof.construct` | Цель и допущения определяют допустимую цепочку вывода.
`logic.inference.read` | `logic.direct_proof.review` | Оценивают обоснованность перехода от посылок.
`logic.conditionals.contrapositive` | `logic.contrapositive_proof.choose` | Выбор метода опирается на корректную контрапозицию.
`logic.connectives.negate` | `logic.contradiction.assume` | Временно принимают отрицание доказываемого тезиса.
`logic.induction.statement` | `logic.induction.strong` | Сильный шаг использует утверждение с заданной областью индексов.
`sets.finite.multiplicity` | `skill.comb.permutations.multiset_permutations.multiplicities` | Фиксируют число вхождений каждого типа.
`sets.finite.types` | `skill.comb.combinations.multiset_selection.recognize_model` | Повторения требуют отличать тип от отдельных экземпляров.
`logic.quantifiers.scope` | `skill.comb.existence.pigeonhole.bound` | Вывод о существовании класса отличается от утверждения обо всех.
`linalg.matrices.dimensions` | `linalg.matrices.scale` | Скаляр действует на все позиции исходной размерности.
`linalg.matrices.dimensions` | `linalg.determinants.cofactor_expansion` | Строки и столбцы удаляют по соответствующим индексам.
`arithmetic.signed.number_line` | `linalg.determinants.orientation_sign` | Ориентацию определяет знак ненулевого определителя.
`algebra.function_definition.evaluate` | `linalg.linear_maps.evaluate` | К аргументу применяют заданное правило.
`linalg.orthogonality.test` | `linalg.projections.onto_subspace` | Для ортогональной проекции остаток ортогонален подпространству.
`linalg.eigenvectors.definition` | `linalg.eigenvectors.find_eigenvalues` | Искомые скаляры допускают ненулевой собственный вектор.
`linalg.matrices.multiply` | `linalg.jordan_form.block_powers` | Возводят матричный блок в степень.
`arithmetic.signed.number_line` | `linalg.quadratic_forms.inertia` | Подсчитывают положительные и отрицательные квадраты.
`linalg.matrices.matrix_vector_product` | `linalg.numerical_stability.residual_vs_error` | Невязка сравнивает вычисленную левую часть с правой.
`linalg.systems.matrix_equation` | `linalg.iterative_methods.jacobi` | В итерации разделяют коэффициенты системы и правую часть.
`linalg.systems.matrix_equation` | `linalg.iterative_methods.gauss_seidel` | В очередном уравнении используют обновлённые компоненты.
`linalg.matrices.matrix_vector_product` | `linalg.dynamics.discrete_model` | Шаг линейной дискретной модели действует матрицей на состояние.
`linalg.matrices.dimensions` | `linalg.graphs.adjacency_matrix` | По вершинам индексируют строки и столбцы.
`linalg.matrices.dimensions` | `linalg.graphs.incidence_matrix` | Одна размерность соответствует вершинам, другая рёбрам.
`linalg.matrices.dimensions` | `linalg.data_matrix.construct` | Согласуют оси наблюдений и признаков.
`linalg.multilinear_maps.verify` | `linalg.multilinear_maps.construct_form` | Результат должен быть линейным по каждому аргументу.
`sets.inclusion.subset` | `analysis.reals.number_systems` | Отношения числовых систем выражают включениями.
`arithmetic.fractions.meaning` | `analysis.density.rational_between_reals` | Для предъявления дроби между границами учитывают знаменатель.
`analysis.connectedness.test` | `analysis.connectedness.path_connectedness_comparison` | Сопоставляют связность с существованием путей.
`analysis.reals.order_properties` | `analysis.sequence_limits.squeeze_theorem` | Для зажатия обосновывают обе оценки.
`logic.quantifiers.scope` | `analysis.asymptotics.big_o` | При выборе константы оценка должна работать во всей окрестности.
`analysis.differentials.definition` | `analysis.derivative.local_linearization` | Линейная часть задаёт локальное приближение.
`algebra.rational.domain` | `analysis.differentiation.quotient_rule` | Исключают нули знаменателя.
`analysis.differentials.definition` | `analysis.differentials.linear_approximation` | Приращение заменяют его линейной частью.
`arithmetic.round.error_bounds` | `analysis.differentials.error_bound` | Отклонение от линейной модели ограничивают сверху.
`logic.counterexample.construct` | `analysis.mean_value.missing_hypothesis_counterexample` | Контрпример сохраняет прочие предпосылки и нарушает вывод.
`analysis.curve_sketching.monotonic_intervals` | `analysis.curve_sketching.local_extrema` | Смена знака определяет смену монотонности.
`algebra.rational.domain` | `analysis.integration_methods.rational_functions` | Разложение на простейшие дроби сохраняет исключения.
`algebra.function_definition.evaluate` | `analysis.fundamental_theorem.substitution` | Новые границы определяют значениями подстановки.
`geometry.circle.elements_tangents` | `analysis.integral_applications.solid_of_revolution` | Радиусы вращения измеряют от оси.
`arithmetic.measure.dimensions_modeling` | `analysis.integral_applications.accumulation_model` | Единицы накопления получаются из единиц скорости и аргумента.
`analysis.integral_applications.accumulation_model` | `analysis.physical_integrals.mass_from_density` | Масса накапливается интегрированием плотности.
`analysis.continuity.definition_at_point` | `analysis.bounded_variation.continuous_unbounded_example` | Пример сохраняет непрерывность и опровергает ограниченность вариации.
`logic.counterexample.construct` | `analysis.bounded_variation.continuous_unbounded_example` | Пример сохраняет непрерывность и опровергает ограниченность вариации.
`analysis.sequences.monotonicity` | `analysis.absolute_convergence.alternating_test` | В признаке проверяют убывание модулей членов.
`analysis.series.absolute_vs_conditional` | `analysis.series_operations.conditional_rearrangement` | Анализируется перестановка сходящегося ряда без абсолютной сходимости.
`analysis.series.convergence_definition` | `analysis.function_series.weierstrass_test` | Мажоранты должны давать сходящийся числовой ряд.
`analysis.function_sequences.uniform_definition` | `analysis.function_series.uniform_remainder` | Одна оценка остатка действует на всей области.
`analysis.functions.composition_domain` | `analysis.multivariable_limits.composition_continuity` | Выделяют внутреннее и внешнее отображения.
`analysis.derivative_map.linear_map_interpretation` | `analysis.total_differential.linear_approximation` | Линейная часть задаёт первый порядок приближения.
`analysis.derivative_map.linear_map_interpretation` | `analysis.derivative_map.differential` | Дифференциал действует линейно на приращение.
`analysis.partial_derivatives.compute` | `analysis.unconstrained_extrema.critical_points` | Проверяют частные производные во внутренних точках.
`algebra.function_definition.evaluate` | `analysis.constrained_extrema.compare_feasible_values` | Сравнивают значения целевой функции на допустимых кандидатах.
`analysis.multiple_integrals.domain` | `analysis.iterated_integrals.split_domain` | Исходная область должна покрываться без пропусков.
`linalg.vectors.coordinates` | `analysis.vector_fields.coordinates` | Значение поля записывают в базисе.
`algebra.function_definition.evaluate` | `analysis.potential_fields.work_by_potential` | Вычисляют разность значений потенциала на концах.
`analysis.line_integrals.vector` | `analysis.green_theorem.area_by_contour` | Формула площади по контуру использует интеграл второго рода.
`analysis.surface_integrals.consistent_orientation` | `analysis.divergence_theorem.closed_surface_flux` | Знак потока согласуют с внешней нормалью.
`sets.families.union` | `analysis.lebesgue_measure.intervals_and_unions` | Мера дизъюнктного объединения определяется по частям.
`analysis.measurability.measurable_function` | `analysis.integral_limits.monotone_convergence` | Для монотонной сходимости проверяют измеримость членов.
`analysis.measurability.measurable_function` | `analysis.integral_limits.fatou` | Лемма требует измеримых функций.
`analysis.measurability.measurable_function` | `analysis.integral_limits.dominated_convergence` | Для предельного перехода нужна измеримость последовательности.
`skill.prob.bernoulli.trial_model.verify_trial_independence` | `skill.prob.independence.disjointness_independence.identify_independent_repetitions` | При моделировании повторений проверяют независимость.
`analysis.bounds.infimum` | `skill.prob.rv.thinking.quantile` | Обобщённая обратная определяется нижней гранью множества достижения порога.
`logic.counterexample.construct` | `skill.prob.cov.correlation_coefficient.distinguish_correlation_independence_causality` | Различие понятий проверяют контрпримером.
`skill.prob.variance.computation.compute_standard_deviation` | `skill.prob.clt.thinking.apply` | Для стандартизации используют положительное стандартное отклонение.

## После прохода

1281 рёбер, 1219 связанных. Размеры слабых компонент (размер × число): 1000 × 1, 13 × 1, 7 × 1, 6 × 2, 5 × 6, 4 × 10, 3 × 15, 2 × 36, 1 × 232. Циклов и дублей нет. Транзитивных рёбер: 0.

Категория / тема | Навыки | Внутри | Вход извне | Выход наружу | Связаны | Изолированы | %
---|---:|---:|---:|---:|---:|---:|---:
**Арифметика** | 72 | 43 | 5 | 55 | 60 | 12 | 83.3
↳ Натуральные числа и ноль | 4 | 1 | 0 | 6 | 2 | 2 | 50.0
↳ Системы счисления | 3 | 2 | 0 | 0 | 3 | 0 | 100.0
↳ Сложение и вычитание | 3 | 1 | 0 | 3 | 2 | 1 | 66.7
↳ Величины и единицы измерения | 2 | 0 | 0 | 1 | 1 | 1 | 50.0
↳ Умножение и деление | 3 | 1 | 0 | 2 | 2 | 1 | 66.7
↳ Числовые выражения | 2 | 0 | 0 | 0 | 0 | 2 | 0.0
↳ Обыкновенные дроби | 13 | 12 | 0 | 16 | 13 | 0 | 100.0
↳ Делимость целых чисел | 7 | 3 | 1 | 2 | 6 | 1 | 85.7
↳ Степени | 5 | 4 | 2 | 9 | 5 | 0 | 100.0
↳ Десятичные дроби | 6 | 0 | 7 | 0 | 6 | 0 | 100.0
↳ Отношения и пропорции | 4 | 1 | 0 | 11 | 4 | 0 | 100.0
↳ Целые числа и знаки | 3 | 1 | 0 | 3 | 3 | 0 | 100.0
↳ Приближения и порядок величины | 4 | 0 | 1 | 4 | 2 | 2 | 50.0
↳ Проценты | 4 | 1 | 3 | 0 | 4 | 0 | 100.0
↳ Рациональные числа | 1 | 0 | 0 | 0 | 0 | 1 | 0.0
↳ Остатки и сравнения по модулю | 2 | 0 | 2 | 0 | 2 | 0 | 100.0
↳ Числовые промежутки | 2 | 1 | 1 | 3 | 2 | 0 | 100.0
↳ Корни | 3 | 2 | 1 | 8 | 3 | 0 | 100.0
↳ Действительные числа | 1 | 0 | 0 | 0 | 0 | 1 | 0.0
**Алгебра** | 104 | 61 | 12 | 58 | 83 | 21 | 79.8
↳ Абсолютная величина | 7 | 6 | 1 | 9 | 7 | 0 | 100.0
↳ Многочлены и разложение на множители | 11 | 4 | 8 | 0 | 7 | 4 | 63.6
↳ Переменные и алгебраические выражения | 3 | 0 | 1 | 4 | 3 | 0 | 100.0
↳ Раскрытие скобок и подобные слагаемые | 2 | 0 | 0 | 4 | 2 | 0 | 100.0
↳ Линейные уравнения | 3 | 0 | 3 | 3 | 3 | 0 | 100.0
↳ Равносильность и тождества | 2 | 0 | 0 | 7 | 1 | 1 | 50.0
↳ Системы линейных уравнений | 2 | 0 | 0 | 0 | 0 | 2 | 0.0
↳ Формулы сокращенного умножения | 3 | 0 | 0 | 7 | 3 | 0 | 100.0
↳ Иррациональные выражения | 4 | 1 | 4 | 2 | 4 | 0 | 100.0
↳ Линейные неравенства | 6 | 1 | 3 | 4 | 6 | 0 | 100.0
↳ Алгебраические дроби | 4 | 3 | 1 | 7 | 4 | 0 | 100.0
↳ Квадратные уравнения | 4 | 0 | 2 | 0 | 2 | 2 | 50.0
↳ Дробно-рациональные уравнения | 2 | 0 | 3 | 0 | 2 | 0 | 100.0
↳ Геометрическая прогрессия | 1 | 0 | 0 | 1 | 1 | 0 | 100.0
↳ Суммы и произведения с индексами | 2 | 1 | 0 | 6 | 2 | 0 | 100.0
↳ Арифметическая прогрессия | 1 | 0 | 0 | 0 | 0 | 1 | 0.0
↳ Метод интервалов | 3 | 2 | 2 | 0 | 3 | 0 | 100.0
↳ Уравнения высших степеней | 2 | 0 | 0 | 0 | 0 | 2 | 0.0
↳ Уравнения и неравенства с параметрами | 2 | 0 | 0 | 0 | 0 | 2 | 0.0
↳ Логарифмы | 4 | 3 | 0 | 5 | 4 | 0 | 100.0
↳ Показательные уравнения и неравенства | 3 | 0 | 1 | 0 | 1 | 2 | 33.3
↳ Иррациональные уравнения | 2 | 0 | 3 | 0 | 2 | 0 | 100.0
↳ Логарифмические уравнения и неравенства | 3 | 0 | 4 | 0 | 3 | 0 | 100.0
↳ Комплексные числа | 3 | 1 | 1 | 1 | 3 | 0 | 100.0
↳ Графики и координаты | 2 | 0 | 0 | 5 | 2 | 0 | 100.0
↳ Функция как отображение | 3 | 2 | 0 | 16 | 3 | 0 | 100.0
↳ Линейные и аффинные функции | 2 | 1 | 0 | 1 | 2 | 0 | 100.0
↳ Обратная пропорциональность и дробно-рациональные функции | 2 | 0 | 2 | 0 | 2 | 0 | 100.0
↳ Квадратичная функция | 2 | 1 | 0 | 0 | 2 | 0 | 100.0
↳ Показательная функция | 1 | 0 | 1 | 0 | 1 | 0 | 100.0
↳ Логарифмическая функция | 1 | 0 | 1 | 0 | 1 | 0 | 100.0
↳ Тригонометрические функции: вычисления | 3 | 1 | 0 | 10 | 2 | 1 | 66.7
↳ Тригонометрические тождества | 5 | 0 | 3 | 0 | 3 | 2 | 60.0
↳ Тригонометрические уравнения и неравенства | 3 | 0 | 1 | 0 | 1 | 2 | 33.3
↳ Нелинейные системы уравнений | 1 | 0 | 1 | 0 | 1 | 0 | 100.0
**Геометрия** | 107 | 102 | 28 | 3 | 99 | 8 | 92.5
↳ Расстояние и радиальные области | 1 | 0 | 2 | 0 | 1 | 0 | 100.0
↳ Площади плоских фигур | 4 | 2 | 1 | 2 | 3 | 1 | 75.0
↳ Точки, прямые, углы | 4 | 3 | 0 | 19 | 4 | 0 | 100.0
↳ Параллельность и перпендикулярность | 3 | 1 | 2 | 8 | 3 | 0 | 100.0
↳ Треугольники и равенство | 11 | 5 | 10 | 5 | 11 | 0 | 100.0
↳ Окружность и круг | 11 | 9 | 5 | 2 | 10 | 1 | 90.9
↳ Геометрические построения и места точек | 4 | 3 | 2 | 0 | 4 | 0 | 100.0
↳ Подобие и гомотетия | 5 | 1 | 8 | 2 | 5 | 0 | 100.0
↳ Теорема Пифагора | 4 | 1 | 5 | 4 | 3 | 1 | 75.0
↳ Четырехугольники и многоугольники | 8 | 3 | 4 | 0 | 7 | 1 | 87.5
↳ Тригонометрия треугольника | 6 | 2 | 7 | 0 | 6 | 0 | 100.0
↳ Движения плоскости | 4 | 3 | 1 | 0 | 4 | 0 | 100.0
↳ Координатная геометрия | 7 | 4 | 3 | 2 | 6 | 1 | 85.7
↳ Прямые и плоскости в пространстве | 15 | 11 | 3 | 3 | 13 | 2 | 86.7
↳ Многогранники | 6 | 5 | 4 | 0 | 6 | 0 | 100.0
↳ Координаты в пространстве | 4 | 1 | 5 | 0 | 4 | 0 | 100.0
↳ Тела вращения | 7 | 4 | 3 | 0 | 6 | 1 | 85.7
↳ Векторный метод в геометрии | 3 | 0 | 7 | 0 | 3 | 0 | 100.0
**Множества** | 43 | 38 | 6 | 48 | 40 | 3 | 93.0
↳ Запись и описание множеств | 5 | 0 | 5 | 2 | 5 | 0 | 100.0
↳ Принадлежность и подмножества | 6 | 5 | 1 | 16 | 6 | 0 | 100.0
↳ Операции над множествами | 6 | 2 | 5 | 24 | 6 | 0 | 100.0
↳ Тождества и диаграммы Венна | 4 | 0 | 1 | 0 | 1 | 3 | 25.0
↳ Декартово произведение | 5 | 3 | 1 | 3 | 5 | 0 | 100.0
↳ Булеаны | 3 | 0 | 4 | 0 | 3 | 0 | 100.0
↳ Индексированные семейства | 4 | 4 | 3 | 10 | 4 | 0 | 100.0
↳ Конечная мощность и мультимножества | 8 | 6 | 2 | 11 | 8 | 0 | 100.0
↳ Основания теории множеств | 1 | 0 | 1 | 0 | 1 | 0 | 100.0
↳ Отношения | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Отображения | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Бесконечные множества и мощность | 1 | 0 | 1 | 0 | 1 | 0 | 100.0
**Логика** | 61 | 45 | 0 | 38 | 51 | 10 | 83.6
↳ Высказывания и предикаты | 5 | 3 | 0 | 2 | 4 | 1 | 80.0
↳ Логические связки | 6 | 2 | 0 | 14 | 6 | 0 | 100.0
↳ Таблицы истинности | 3 | 1 | 2 | 0 | 2 | 1 | 66.7
↳ Условные утверждения | 8 | 7 | 5 | 6 | 8 | 0 | 100.0
↳ Логическая эквивалентность | 5 | 0 | 3 | 0 | 3 | 2 | 60.0
↳ Кванторы | 6 | 4 | 1 | 14 | 5 | 1 | 83.3
↳ Логический вывод | 5 | 1 | 4 | 1 | 5 | 0 | 100.0
↳ Прямое доказательство | 5 | 1 | 1 | 1 | 4 | 1 | 80.0
↳ Доказательство контрапозицией | 2 | 0 | 2 | 0 | 2 | 0 | 100.0
↳ Доказательство от противного | 3 | 2 | 1 | 2 | 3 | 0 | 100.0
↳ Контрпример и опровержение | 2 | 0 | 0 | 15 | 1 | 1 | 50.0
↳ Доказательство по случаям | 2 | 1 | 0 | 1 | 2 | 0 | 100.0
↳ Доказательство существования и единственности | 3 | 0 | 0 | 0 | 0 | 3 | 0.0
↳ Математическая индукция | 4 | 3 | 0 | 0 | 4 | 0 | 100.0
↳ Принцип хорошей упорядоченности | 2 | 1 | 0 | 1 | 2 | 0 | 100.0
↳ Формальная логика | 0 | 0 | 0 | 0 | 0 | 0 | —
**Комбинаторика** | 75 | 60 | 23 | 7 | 73 | 2 | 97.3
↳ Включения–исключения | 6 | 4 | 3 | 1 | 6 | 0 | 100.0
↳ Правила сложения и умножения | 12 | 10 | 4 | 6 | 12 | 0 | 100.0
↳ Перестановки и размещения | 15 | 13 | 5 | 2 | 15 | 0 | 100.0
↳ Сочетания | 19 | 11 | 6 | 7 | 17 | 2 | 89.5
↳ Бином Ньютона | 8 | 4 | 6 | 0 | 8 | 0 | 100.0
↳ Принципы существования в конечных моделях | 5 | 4 | 2 | 0 | 5 | 0 | 100.0
↳ Комбинаторные доказательства | 6 | 2 | 4 | 0 | 6 | 0 | 100.0
↳ Разбиения и распределения различимых объектов | 4 | 3 | 2 | 0 | 4 | 0 | 100.0
**Дискретная математика** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Теория графов** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Теория чисел** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Линейная алгебра** | 293 | 221 | 24 | 21 | 246 | 47 | 84.0
↳ Векторы | 6 | 2 | 1 | 11 | 6 | 0 | 100.0
↳ Геометрия векторов | 7 | 2 | 7 | 3 | 6 | 1 | 85.7
↳ Матричные операции | 9 | 8 | 3 | 27 | 9 | 0 | 100.0
↳ Специальные матрицы | 7 | 0 | 4 | 7 | 7 | 0 | 100.0
↳ Системы линейных уравнений | 7 | 0 | 8 | 2 | 7 | 0 | 100.0
↳ Метод Гаусса | 7 | 4 | 2 | 4 | 7 | 0 | 100.0
↳ Обратимость | 6 | 0 | 5 | 0 | 5 | 1 | 83.3
↳ Определители | 8 | 1 | 4 | 4 | 7 | 1 | 87.5
↳ Абстрактные векторные пространства | 6 | 3 | 1 | 0 | 4 | 2 | 66.7
↳ Подпространства | 6 | 1 | 5 | 5 | 6 | 0 | 100.0
↳ Линейная оболочка | 5 | 3 | 1 | 15 | 5 | 0 | 100.0
↳ Линейная независимость | 6 | 3 | 3 | 3 | 6 | 0 | 100.0
↳ Базис и размерность | 7 | 3 | 5 | 7 | 6 | 1 | 85.7
↳ Координаты и замена базиса | 6 | 3 | 2 | 4 | 6 | 0 | 100.0
↳ Прямые суммы | 5 | 2 | 4 | 0 | 5 | 0 | 100.0
↳ Факторпространства | 5 | 3 | 1 | 0 | 5 | 0 | 100.0
↳ Двойственные пространства | 5 | 4 | 1 | 1 | 5 | 0 | 100.0
↳ Линейные отображения | 7 | 1 | 6 | 10 | 6 | 1 | 85.7
↳ Ядро и образ | 6 | 0 | 2 | 6 | 5 | 1 | 83.3
↳ Ранг и дефект | 6 | 3 | 2 | 6 | 6 | 0 | 100.0
↳ Четыре фундаментальных подпространства | 6 | 0 | 7 | 1 | 6 | 0 | 100.0
↳ Матричное представление | 5 | 0 | 5 | 2 | 4 | 1 | 80.0
↳ Изоморфизмы и подобие | 5 | 1 | 4 | 0 | 3 | 2 | 60.0
↳ Скалярные произведения | 5 | 1 | 1 | 7 | 4 | 1 | 80.0
↳ Нормы и расстояния | 5 | 0 | 2 | 7 | 2 | 3 | 40.0
↳ Ортогональность | 5 | 3 | 2 | 9 | 5 | 0 | 100.0
↳ Ортонормированные базисы | 5 | 0 | 6 | 3 | 5 | 0 | 100.0
↳ Ортогональные проекции | 5 | 0 | 5 | 1 | 5 | 0 | 100.0
↳ Наименьшие квадраты | 6 | 3 | 0 | 0 | 4 | 2 | 66.7
↳ Сопряжённые операторы | 5 | 3 | 1 | 2 | 5 | 0 | 100.0
↳ Собственные значения и векторы | 7 | 5 | 3 | 4 | 7 | 0 | 100.0
↳ Характеристический многочлен | 5 | 0 | 2 | 0 | 2 | 3 | 40.0
↳ Инвариантные подпространства | 5 | 2 | 2 | 0 | 5 | 0 | 100.0
↳ Многочлены от операторов | 5 | 3 | 1 | 0 | 4 | 1 | 80.0
↳ Диагонализация | 6 | 2 | 5 | 0 | 6 | 0 | 100.0
↳ Жорданова форма | 5 | 2 | 1 | 0 | 4 | 1 | 80.0
↳ Самосопряжённые и нормальные операторы | 6 | 3 | 4 | 1 | 6 | 0 | 100.0
↳ Изометрии и унитарные операторы | 5 | 4 | 4 | 0 | 5 | 0 | 100.0
↳ Билинейные формы | 4 | 0 | 3 | 0 | 3 | 1 | 75.0
↳ Квадратичные формы | 6 | 0 | 2 | 2 | 3 | 3 | 50.0
↳ LU- и CR-разложения | 5 | 0 | 5 | 0 | 4 | 1 | 80.0
↳ QR-разложение | 4 | 0 | 6 | 0 | 3 | 1 | 75.0
↳ Разложение Холецкого | 3 | 0 | 2 | 0 | 2 | 1 | 66.7
↳ Сингулярное разложение (SVD) | 7 | 3 | 1 | 2 | 6 | 1 | 85.7
↳ Псевдообратная матрица | 4 | 0 | 2 | 0 | 2 | 2 | 50.0
↳ Численная устойчивость | 5 | 0 | 1 | 0 | 1 | 4 | 20.0
↳ Итерационные методы | 4 | 0 | 3 | 0 | 3 | 1 | 75.0
↳ Динамические линейные модели | 5 | 0 | 3 | 0 | 2 | 3 | 40.0
↳ Графы и сети | 4 | 0 | 3 | 0 | 3 | 1 | 75.0
↳ Стохастические матрицы | 3 | 0 | 1 | 0 | 1 | 2 | 33.3
↳ Матричное представление данных | 4 | 0 | 3 | 0 | 3 | 1 | 75.0
↳ Многолинейные отображения | 4 | 3 | 1 | 0 | 4 | 0 | 100.0
↳ Тензорные произведения | 4 | 1 | 1 | 0 | 3 | 1 | 75.0
↳ Внешняя алгебра | 4 | 1 | 0 | 0 | 2 | 2 | 50.0
**Математический анализ** | 497 | 301 | 92 | 7 | 384 | 113 | 77.3
↳ Действительные числа и аксиома полноты | 9 | 0 | 9 | 4 | 7 | 2 | 77.8
↳ Грани числовых множеств | 7 | 2 | 2 | 14 | 7 | 0 | 100.0
↳ Архимедово свойство и плотность | 4 | 0 | 1 | 0 | 1 | 3 | 25.0
↳ Функции и способы их представления | 10 | 4 | 8 | 9 | 10 | 0 | 100.0
↳ Элементарные функции | 8 | 1 | 6 | 1 | 7 | 1 | 87.5
↳ Метрические пространства | 4 | 1 | 0 | 0 | 2 | 2 | 50.0
↳ Открытые и замкнутые множества | 6 | 2 | 0 | 2 | 4 | 2 | 66.7
↳ Компактность | 4 | 0 | 5 | 0 | 4 | 0 | 100.0
↳ Связность | 4 | 3 | 0 | 0 | 4 | 0 | 100.0
↳ Полнота метрических пространств | 4 | 3 | 0 | 0 | 4 | 0 | 100.0
↳ Числовые последовательности | 8 | 2 | 2 | 9 | 7 | 1 | 87.5
↳ Предел последовательности | 10 | 5 | 4 | 11 | 10 | 0 | 100.0
↳ Монотонные последовательности | 6 | 1 | 7 | 1 | 6 | 0 | 100.0
↳ Подпоследовательности и предельные точки | 7 | 4 | 4 | 4 | 7 | 0 | 100.0
↳ Верхний и нижний пределы | 4 | 2 | 0 | 1 | 3 | 1 | 75.0
↳ Фундаментальные последовательности | 4 | 2 | 3 | 0 | 4 | 0 | 100.0
↳ Предел функции | 12 | 3 | 3 | 8 | 8 | 4 | 66.7
↳ Односторонние и бесконечные пределы | 4 | 2 | 1 | 0 | 4 | 0 | 100.0
↳ Бесконечно малые и большие величины | 6 | 4 | 4 | 1 | 6 | 0 | 100.0
↳ Асимптотические сравнения | 7 | 2 | 2 | 6 | 6 | 1 | 85.7
↳ Непрерывность функции | 9 | 6 | 6 | 18 | 9 | 0 | 100.0
↳ Точки разрыва | 4 | 0 | 2 | 0 | 2 | 2 | 50.0
↳ Теоремы о непрерывных функциях | 8 | 0 | 10 | 1 | 7 | 1 | 87.5
↳ Равномерная непрерывность | 6 | 5 | 3 | 1 | 6 | 0 | 100.0
↳ Непрерывные отображения метрических пространств | 4 | 0 | 2 | 0 | 2 | 2 | 50.0
↳ Производная и дифференцируемость | 12 | 5 | 7 | 5 | 12 | 0 | 100.0
↳ Правила дифференцирования | 8 | 0 | 5 | 10 | 8 | 0 | 100.0
↳ Производные высших порядков | 4 | 0 | 4 | 3 | 3 | 1 | 75.0
↳ Дифференциалы и локальные приближения | 5 | 1 | 5 | 2 | 5 | 0 | 100.0
↳ Теоремы Ролля, Лагранжа и Коши | 9 | 1 | 6 | 0 | 6 | 3 | 66.7
↳ Правило Лопиталя | 4 | 2 | 0 | 1 | 3 | 1 | 75.0
↳ Формула Тейлора | 8 | 0 | 6 | 0 | 6 | 2 | 75.0
↳ Монотонность и экстремумы | 4 | 0 | 0 | 1 | 1 | 3 | 25.0
↳ Выпуклость функций | 4 | 1 | 1 | 0 | 3 | 1 | 75.0
↳ Исследование и построение графиков | 10 | 4 | 8 | 0 | 10 | 0 | 100.0
↳ Параметрически заданные кривые | 4 | 0 | 0 | 2 | 1 | 3 | 25.0
↳ Численные методы нахождения корней | 4 | 0 | 1 | 0 | 1 | 3 | 25.0
↳ Первообразные | 6 | 3 | 1 | 3 | 4 | 2 | 66.7
↳ Методы интегрирования | 8 | 1 | 5 | 0 | 6 | 2 | 75.0
↳ Суммы Римана и Дарбу | 4 | 2 | 5 | 0 | 4 | 0 | 100.0
↳ Интегрируемость по Риману | 10 | 6 | 3 | 11 | 9 | 1 | 90.0
↳ Свойства определённого интеграла | 4 | 0 | 1 | 0 | 1 | 3 | 25.0
↳ Основная теорема анализа | 6 | 1 | 5 | 1 | 6 | 0 | 100.0
↳ Геометрические приложения интеграла | 7 | 0 | 6 | 2 | 6 | 1 | 85.7
↳ Физические приложения интеграла | 4 | 0 | 1 | 0 | 1 | 3 | 25.0
↳ Численное интегрирование | 4 | 0 | 3 | 0 | 3 | 1 | 75.0
↳ Несобственные интегралы | 7 | 6 | 1 | 2 | 7 | 0 | 100.0
↳ Функции ограниченной вариации | 4 | 0 | 4 | 0 | 2 | 2 | 50.0
↳ Интеграл Римана–Стилтьеса | 4 | 0 | 1 | 0 | 1 | 3 | 25.0
↳ Числовые ряды | 9 | 1 | 8 | 8 | 9 | 0 | 100.0
↳ Признаки сходимости положительных рядов | 5 | 0 | 1 | 0 | 1 | 4 | 20.0
↳ Абсолютная и условная сходимость | 4 | 0 | 3 | 1 | 3 | 1 | 75.0
↳ Перестановка и произведение рядов | 4 | 0 | 3 | 0 | 3 | 1 | 75.0
↳ Функциональные последовательности | 7 | 4 | 5 | 5 | 6 | 1 | 85.7
↳ Поточечная и равномерная сходимость | 4 | 0 | 4 | 0 | 3 | 1 | 75.0
↳ Функциональные ряды | 4 | 0 | 4 | 0 | 4 | 0 | 100.0
↳ Перестановка предельных операций | 4 | 0 | 3 | 0 | 2 | 2 | 50.0
↳ Степенные ряды | 6 | 0 | 4 | 0 | 4 | 2 | 66.7
↳ Ряды Тейлора | 4 | 0 | 2 | 0 | 2 | 2 | 50.0
↳ Равностепенная непрерывность | 4 | 2 | 1 | 0 | 3 | 1 | 75.0
↳ Ряды Фурье | 4 | 0 | 1 | 0 | 1 | 3 | 25.0
↳ Функции нескольких переменных | 5 | 0 | 3 | 1 | 3 | 2 | 60.0
↳ Многомерные пределы и непрерывность | 4 | 0 | 2 | 0 | 2 | 2 | 50.0
↳ Частные производные | 6 | 3 | 6 | 10 | 6 | 0 | 100.0
↳ Производные по направлению и градиент | 4 | 2 | 2 | 4 | 3 | 1 | 75.0
↳ Полный дифференциал | 4 | 1 | 5 | 1 | 4 | 0 | 100.0
↳ Производная отображения и матрица Якоби | 4 | 2 | 2 | 5 | 4 | 0 | 100.0
↳ Сложные отображения и цепное правило | 4 | 1 | 1 | 0 | 3 | 1 | 75.0
↳ Производные высших порядков и матрица Гессе | 4 | 1 | 1 | 2 | 4 | 0 | 100.0
↳ Многомерная формула Тейлора | 4 | 0 | 2 | 0 | 2 | 2 | 50.0
↳ Безусловные экстремумы | 4 | 0 | 2 | 0 | 2 | 2 | 50.0
↳ Условные экстремумы и множители Лагранжа | 4 | 0 | 3 | 0 | 3 | 1 | 75.0
↳ Теорема об обратном отображении | 4 | 1 | 2 | 0 | 3 | 1 | 75.0
↳ Теорема о неявной функции | 4 | 1 | 2 | 0 | 3 | 1 | 75.0
↳ Кратные интегралы | 4 | 1 | 2 | 2 | 3 | 1 | 75.0
↳ Повторное интегрирование | 4 | 1 | 2 | 0 | 3 | 1 | 75.0
↳ Замена переменных и якобиан | 4 | 0 | 4 | 3 | 4 | 0 | 100.0
↳ Интегралы, зависящие от параметра | 4 | 1 | 3 | 0 | 3 | 1 | 75.0
↳ Криволинейные интегралы | 4 | 0 | 2 | 2 | 2 | 2 | 50.0
↳ Поверхностные интегралы | 4 | 2 | 0 | 2 | 4 | 0 | 100.0
↳ Векторные поля | 4 | 0 | 2 | 0 | 2 | 2 | 50.0
↳ Дивергенция и ротор | 4 | 0 | 3 | 1 | 3 | 1 | 75.0
↳ Потенциальные поля | 4 | 0 | 2 | 0 | 2 | 2 | 50.0
↳ Теорема Грина | 4 | 2 | 1 | 0 | 4 | 0 | 100.0
↳ Теорема Стокса | 4 | 1 | 1 | 0 | 2 | 2 | 50.0
↳ Теорема Гаусса–Остроградского | 4 | 2 | 2 | 0 | 4 | 0 | 100.0
↳ Дифференциальные формы | 4 | 1 | 1 | 2 | 3 | 1 | 75.0
↳ Интегрирование на многообразиях | 4 | 1 | 2 | 0 | 3 | 1 | 75.0
↳ Измеримые множества и функции | 4 | 1 | 4 | 3 | 4 | 0 | 100.0
↳ Мера Лебега | 4 | 1 | 2 | 1 | 3 | 1 | 75.0
↳ Интеграл Лебега | 4 | 1 | 0 | 0 | 2 | 2 | 50.0
↳ Предельные теоремы интегрирования | 4 | 0 | 4 | 0 | 4 | 0 | 100.0
↳ Пространства интегрируемых функций | 4 | 0 | 0 | 0 | 0 | 4 | 0.0
↳ Интегральные преобразования | 4 | 0 | 0 | 0 | 0 | 4 | 0.0
**Теория вероятностей** | 199 | 173 | 47 | 0 | 183 | 16 | 92.0
↳ Случайные исходы и события | 9 | 6 | 5 | 20 | 8 | 1 | 88.9
↳ Основные правила вероятности | 17 | 11 | 14 | 10 | 17 | 0 | 100.0
↳ Равновозможные исходы | 8 | 2 | 10 | 1 | 8 | 0 | 100.0
↳ Условная вероятность | 11 | 10 | 4 | 14 | 11 | 0 | 100.0
↳ Независимость событий | 12 | 8 | 9 | 3 | 12 | 0 | 100.0
↳ Геометрическая вероятность | 8 | 5 | 2 | 0 | 7 | 1 | 87.5
↳ Формула полной вероятности | 8 | 5 | 8 | 3 | 8 | 0 | 100.0
↳ Теорема Байеса | 9 | 5 | 7 | 0 | 9 | 0 | 100.0
↳ Случайная величина и распределение | 9 | 5 | 7 | 3 | 9 | 0 | 100.0
↳ Математическое ожидание | 11 | 4 | 3 | 4 | 8 | 3 | 72.7
↳ Дисперсия случайной величины | 10 | 3 | 4 | 7 | 9 | 1 | 90.0
↳ Испытания Бернулли | 4 | 3 | 1 | 4 | 4 | 0 | 100.0
↳ Биномиальное распределение | 8 | 3 | 9 | 0 | 8 | 0 | 100.0
↳ Геометрическое распределение | 8 | 6 | 4 | 0 | 8 | 0 | 100.0
↳ Непрерывные распределения | 6 | 3 | 1 | 2 | 6 | 0 | 100.0
↳ Нормальное распределение | 7 | 4 | 2 | 0 | 6 | 1 | 85.7
↳ Показательное распределение | 8 | 6 | 2 | 1 | 8 | 0 | 100.0
↳ Закон больших чисел | 8 | 3 | 5 | 0 | 8 | 0 | 100.0
↳ Совместное распределение | 8 | 3 | 5 | 0 | 8 | 0 | 100.0
↳ Ковариация и корреляция | 9 | 3 | 4 | 0 | 7 | 2 | 77.8
↳ Имитационное вероятностное моделирование | 6 | 2 | 4 | 0 | 6 | 0 | 100.0
↳ Условное математическое ожидание | 3 | 0 | 0 | 0 | 0 | 3 | 0.0
↳ Вероятностные неравенства | 3 | 0 | 1 | 0 | 1 | 2 | 33.3
↳ Другие дискретные и непрерывные распределения | 3 | 0 | 3 | 0 | 2 | 1 | 66.7
↳ Сходимость случайных величин | 2 | 0 | 2 | 1 | 2 | 0 | 100.0
↳ Центральная предельная теорема | 2 | 0 | 1 | 0 | 1 | 1 | 50.0
↳ Основы теории меры | 2 | 0 | 3 | 0 | 2 | 0 | 100.0
↳ Случайные процессы | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Случайные блуждания | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Цепи Маркова | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Пуассоновские процессы | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Процессы восстановления | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Ветвящиеся процессы | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Мартингалы | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Броуновское движение | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Гауссовские процессы | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Стохастическое интегрирование | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Стохастические дифференциальные уравнения | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Многомерные распределения и копулы | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Теория информации | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Теория надёжности | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Теория массового обслуживания | 0 | 0 | 0 | 0 | 0 | 0 | —
↳ Теория больших уклонений | 0 | 0 | 0 | 0 | 0 | 0 | —
**Статистика** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Дифференциальные уравнения** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Абстрактная алгебра** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Топология** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Численные методы** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Оптимизация** | 0 | 0 | 0 | 0 | 0 | 0 | —

## Слабые компоненты по ID (последняя группа — отдельные изоляты)

1. arithmetic.natural.place_value, arithmetic.natural.comparison, arithmetic.add_sub.meaning_inverse, arithmetic.add_sub.computation, arithmetic.mul_div.meaning_inverse, arithmetic.mul_div.computation, arithmetic.fractions.meaning, arithmetic.fractions.mixed_convert, arithmetic.fractions.simplify, arithmetic.fractions.common_denominator, arithmetic.fractions.compare, arithmetic.fractions.add_sub_same, arithmetic.fractions.add_sub_unlike, arithmetic.fractions.multiply, arithmetic.fractions.divide, arithmetic.fractions.equivalence, arithmetic.fractions.reciprocal, arithmetic.fractions.part_of_quantity, arithmetic.fractions.whole_from_part, arithmetic.powers.evaluate, arithmetic.powers.zero_negative, arithmetic.powers.product_quotient, arithmetic.powers.power_power, arithmetic.powers.rational_exponents, arithmetic.decimals.compare, arithmetic.decimals.convert, arithmetic.decimals.add_sub, arithmetic.decimals.multiply, arithmetic.decimals.divide, arithmetic.decimals.repeating_decimals, arithmetic.ratios.ratios_scale, arithmetic.ratios.proportions, arithmetic.ratios.direct_proportionality, arithmetic.signed.mul_div, arithmetic.round.floor_ceiling, arithmetic.round.error_bounds, arithmetic.percent.find_part, arithmetic.percent.find_rate, arithmetic.percent.percentage_change, arithmetic.percent.original_value, arithmetic.intervals.notation, arithmetic.intervals.operations, arithmetic.roots.evaluate, arithmetic.roots.simplify, arithmetic.roots.root_square, algebra.absolute_value.interpret, algebra.absolute_value.equation, algebra.abs.case_sign, algebra.abs.distance_conditions, algebra.abs_eq.case_equations, algebra.abs_eq.inequalities, algebra.abs.graph, algebra.polynomials.common_factor, algebra.polynomial.operations, algebra.factor.grouping, algebra.factor.identities, algebra.polynomial.add_sub, algebra.polynomial.multiply, algebra.polynomial.divide_monomial, algebra.expr.solve_formula, algebra.expand.distributive_expansion, algebra.expand.like_terms, algebra.linear.isolate_unknown, algebra.linear.solution_count, algebra.equivalence.equivalent_transformations, algebra.identities.square_sum, algebra.identities.difference_squares, algebra.identities.cubic_identities, algebra.radicals.domain, algebra.radicals.expression_transformations, algebra.radicals.rationalize_monomial, algebra.radicals.conjugate, algebra.ineq.transform, algebra.ineq.linear, algebra.ineq.systems_unions, algebra.ineq.relation_symbolization, algebra.ineq.reciprocals, algebra.ineq.square_comparison, algebra.rational.domain, algebra.rational.cancel, algebra.rational.add_sub, algebra.rational.mul_div, algebra.quadratic.discriminant, algebra.quadratic.complete_square, algebra.rational_eq.solving_on_domain, algebra.rational_eq.transformation_choice, algebra.sigma.indexing, algebra.sigma.sum_transformations, algebra.sign_chart.sign_product, algebra.sign_chart.interval_method, algebra.sign_chart.boundaries_multiplicity, algebra.logarithm.definition_domain, algebra.logarithm.evaluation, algebra.logarithm.properties_change, algebra.logarithm.special_bases_conversion, algebra.exp_eq.inequalities, algebra.radical_eq.exponentiation, algebra.radical_eq.condition_systems, algebra.log_eq.equations, algebra.log_eq.inequalities, algebra.log_eq.combined_methods, algebra.complex.algebraic_form, algebra.complex.polar_form, algebra.complex.polar_operations, algebra.function_graph.plotting_interpretation, algebra.function_definition.single_valuedness, algebra.function_definition.evaluate, algebra.function_definition.compose_formula, algebra.function_rational.linear_fractional, algebra.function_exponential.graphs_models, algebra.function_logarithmic.composite_relationships, algebra.trig.unit_circle, algebra.trig.tan_cot, algebra.trig_id.basic_identities, algebra.trig_id.double_half, algebra.trig_id.reduction_symmetry, algebra.trig_eq.basic_equations, algebra.nonlinear_systems.substitution, geometry.radial.coordinate_regions, geometry.area.basic_formulas, geometry.area.equal_base_height, geometry.area.incircle_area, geometry.basics.objects, geometry.basics.measurements_properties, geometry.basics.diagram_constraints, geometry.basics.segment_additivity, geometry.parallel.parallelism, geometry.parallel.perpendicularity, geometry.parallel.angle_converse, geometry.triangles.angles_sides, geometry.triangles.congruence, geometry.triangles.special_lines, geometry.triangles.existence, geometry.triangles.side_angle_order, geometry.triangles.isosceles, geometry.triangles.median_intersection, geometry.triangles.bisector_ratio, geometry.triangles.perpendicular_bisectors, geometry.triangles.incenter, geometry.triangles.orthocenter, geometry.circle.elements_tangents, geometry.circle.inscribed_angles_figures, geometry.circle.chord_distance, geometry.circle.tangent_test, geometry.circle.inscribed_arc, geometry.circle.chord_tangent_angle, geometry.circle.cyclic_quadrilateral, geometry.circle.tangential_quadrilateral, geometry.circle.power_of_point, geometry.circle.intersecting_chord_angles, geometry.construction.compass_straightedge, geometry.construction.loci, geometry.construction.locus_both_directions, geometry.construction.construction_feasibility, geometry.similarity.similarity_criteria, geometry.similarity.scale_proportions, geometry.similarity.intercept_theorem, geometry.similarity.homothety_center, geometry.similarity.similarity_dimensions, geometry.pythagoras.apply, geometry.pythagoras.converse, geometry.pythagoras.altitude_projections, geometry.quadrilaterals.parallelogram_types, geometry.quadrilaterals.trapezoid_midlines, geometry.quadrilaterals.polygon_angles, geometry.quadrilaterals.parallelogram_test, geometry.quadrilaterals.special_diagonals, geometry.quadrilaterals.triangle_midline, geometry.quadrilaterals.regular_polygon_radius, geometry.trig_triangle.side_ratios, geometry.trig_triangle.triangle_solving, geometry.trig_triangle.trigonometric_areas, geometry.trig_triangle.sine_ambiguity, geometry.trig_triangle.circumradius_sine, geometry.trig_triangle.cosine_angle_type, geometry.transforms.symmetry_translation, geometry.transforms.invariants, geometry.transforms.axis_center_recovery, geometry.transforms.symmetry_proof, geometry.coord.distance, geometry.coord.line_circle, geometry.coord.line_incidence, geometry.coord.circle_equation, geometry.coord.line_circle_intersection, geometry.solid_rel.relative_positions, geometry.solid_rel.sections, geometry.solid_rel.plane_determination, geometry.solid_rel.skew_lines, geometry.solid_rel.line_plane_parallel, geometry.solid_rel.line_plane_perpendicular, geometry.solid_rel.planes_perpendicular, geometry.solid_rel.three_perpendiculars, geometry.solid_rel.line_plane_angle, geometry.solid_rel.dihedral_angle, geometry.solid_rel.point_plane_distance, geometry.solid_rel.skew_distance, geometry.solid_rel.section_trace, geometry.polyhedra.structure, geometry.polyhedra.surface_area, geometry.polyhedra.volume, geometry.polyhedra.prism_height, geometry.polyhedra.pyramid_slant_height, geometry.polyhedra.truncated_pyramid, geometry.spatial_coord.angles_planes, geometry.spatial_coord.plane_incidence, geometry.spatial_coord.coordinate_point_plane_distance, geometry.solids_round.cylinder_cone, geometry.solids_round.sphere_ball, geometry.solids_round.axial_sections, geometry.solids_round.cone_slant_height, geometry.solids_round.sphere_section_radius, geometry.solids_round.frustum_cone, geometry.vector_method.collinearity_proof, geometry.vector_method.division_ratio, geometry.vector_method.geometric_vector_identity, sets.notation.enumerate, sets.notation.empty, sets.notation.equality, sets.inclusion.membership, sets.inclusion.distinguish, sets.inclusion.subset, sets.inclusion.proper, sets.inclusion.counterexample, sets.inclusion.double_inclusion, sets.operations.union, sets.operations.intersection, sets.operations.difference, sets.operations.complement, sets.operations.membership_logic, sets.operations.compound, sets.identities.prove, sets.cartesian.tuples, sets.cartesian.construct, sets.cartesian.plot, sets.cartesian.count, sets.cartesian.plot_defined, sets.powerset.construct, sets.powerset.membership, sets.powerset.count, sets.families.interpret, sets.families.union, sets.families.intersection, sets.families.quantifiers, sets.finite.count, sets.finite.count_description, sets.finite.count_complement, sets.finite.types, sets.finite.multiplicity, sets.finite.representation, sets.finite.equality, sets.finite.size, sets.foundations.russell, sets.infinite.inclusion_cardinality, logic.connectives.interpret, logic.connectives.evaluate, logic.connectives.formalize, logic.connectives.scope, logic.connectives.negate, logic.connectives.constraints, logic.truth_tables.evaluate, logic.truth_tables.construct, logic.conditionals.identify, logic.conditionals.converse, logic.conditionals.inverse, logic.conditionals.contrapositive, logic.conditionals.compare, logic.conditionals.negate, logic.conditionals.conditions, logic.conditionals.formalize, logic.equivalence.disprove, logic.equivalence.contrapositive, logic.equivalence.normal_forms, logic.quantifiers.scope, logic.quantifiers.formalize, logic.quantifiers.interpret, logic.quantifiers.dependency, logic.quantifiers.negate, logic.inference.modus_ponens, logic.inference.modus_tollens, logic.inference.fallacy, logic.direct_proof.biconditional, logic.contrapositive_proof.choose, logic.contrapositive_proof.construct, logic.contradiction.assume, logic.contradiction.derive, logic.contradiction.conclude, logic.counterexample.construct, logic.cases.partition, logic.cases.prove, skill.comb.inclusion.two_three_sets.identify_intersections, skill.comb.inclusion.two_three_sets.compute_union_cardinality, skill.comb.inclusion.two_three_sets.verify_multiplicity, skill.comb.inclusion.partition_choice.detect_overlap, skill.comb.inclusion.partition_choice.choose_counting_partition, skill.comb.inclusion.partition_choice.check_partition_coverage, skill.comb.rules.sum_rule.sum_disjoint_case_counts, skill.comb.rules.sum_rule.identify_disjoint_cases, skill.comb.rules.product_rule.check_uniform_continuations, skill.comb.rules.product_rule.distinguish_sum_and_product, skill.comb.rules.product_rule.identify_sequential_stages, skill.comb.rules.product_rule.count_stage_options, skill.comb.rules.product_rule.multiply_stage_counts, skill.comb.rules.product_rule.verify_unique_encoding, skill.comb.rules.uniform_multiplicity.construct_representations, skill.comb.rules.uniform_multiplicity.determine_representation_count, skill.comb.rules.uniform_multiplicity.divide_by_multiplicity, skill.comb.rules.uniform_multiplicity.handle_variable_multiplicity, skill.comb.permutations.factorial_permutations.model_adjacent_block, skill.comb.permutations.factorial_permutations.count_full_permutations, skill.comb.permutations.factorial_permutations.model_fixed_positions, skill.comb.permutations.factorial_permutations.model_relative_order, skill.comb.permutations.arrangements.count_restricted_without_replacement, skill.comb.permutations.arrangements.count_empty_selection, skill.comb.permutations.arrangements.distinguish_ordered_outcomes, skill.comb.permutations.arrangements.count_with_replacement, skill.comb.permutations.arrangements.count_without_replacement, skill.comb.permutations.arrangements.count_restricted_with_replacement, skill.comb.permutations.multiset_permutations.multiplicities, skill.comb.permutations.multiset_permutations.label_objects, skill.comb.permutations.multiset_permutations.class_size, skill.comb.permutations.multiset_permutations.compute, skill.comb.permutations.multiset_permutations.constraints, skill.comb.combinations.unordered_selection.recognize_unordered_selection, skill.comb.combinations.unordered_selection.compute_binomial_coefficient, skill.comb.combinations.unordered_selection.handle_required_forbidden_elements, skill.comb.combinations.unordered_selection.model_composition_constraints, skill.comb.combinations.unordered_selection.justify_combination_formula, skill.comb.combinations.unordered_selection.check_selection_parameters, skill.comb.combinations.properties.apply_binomial_symmetry, skill.comb.combinations.properties.evaluate_boundary_cases, skill.comb.combinations.properties.apply_marked_element_identity, skill.comb.combinations.multiset_selection.recognize_model, skill.comb.combinations.multiset_selection.encode_decode, skill.comb.combinations.multiset_selection.empty_groups, skill.comb.combinations.multiset_selection.lower_bounds, skill.comb.combinations.multiset_selection.upper_bounds, skill.comb.combinations.multiset_selection.nondecreasing, skill.comb.binomial.expansion.model_factor_selection, skill.comb.binomial.expansion.derive_general_term, skill.comb.binomial.expansion.extract_coefficient, skill.comb.binomial.expansion.expand_binomial, skill.comb.binomial.binomial_sums.recognize_binomial_sum, skill.comb.binomial.binomial_sums.choose_substitution, skill.comb.binomial.binomial_sums.compute_weighted_sum, skill.comb.binomial.binomial_sums.apply_vandermonde, skill.comb.existence.pigeonhole.objects, skill.comb.existence.pigeonhole.classify, skill.comb.existence.pigeonhole.bound, skill.comb.existence.pigeonhole.threshold, skill.comb.existence.pigeonhole.interpret, skill.comb.proofs.double_counting.interpret_sides, skill.comb.proofs.double_counting.model, skill.comb.proofs.double_counting.direct_count, skill.comb.proofs.double_counting.partition, skill.comb.proofs.double_counting.verify, skill.comb.proofs.double_counting.parameters, skill.comb.partitions.block_partitions.identify_block_labels, skill.comb.partitions.block_partitions.count_fixed_block_sizes, skill.comb.partitions.block_partitions.build_partition_recurrence, skill.comb.partitions.block_partitions.handle_partition_boundaries, linalg.vectors.coordinates, linalg.vectors.add, linalg.vectors.subtract, linalg.vectors.scale, linalg.vectors.geometric_operations, linalg.vectors.collinearity, linalg.vector_geometry.length, linalg.vector_geometry.distance, linalg.vector_geometry.angle, linalg.vector_geometry.cross_product, linalg.vector_geometry.line_by_direction, linalg.vector_geometry.plane_equation, linalg.matrices.dimensions, linalg.matrices.add, linalg.matrices.scale, linalg.matrices.matrix_vector_product, linalg.matrices.multiply, linalg.matrices.product_by_columns, linalg.matrices.transpose, linalg.matrices.prove_associativity, linalg.matrices.noncommutativity_counterexample, linalg.special_matrices.triangular, linalg.special_matrices.symmetric, linalg.special_matrices.permutation, linalg.special_matrices.block_operations, linalg.special_matrices.nilpotence, linalg.special_matrices.idempotence, linalg.systems.matrix_equation, linalg.systems.row_interpretation, linalg.systems.column_interpretation, linalg.systems.consistency_by_rank, linalg.systems.parameterize_solutions, linalg.elimination.row_operations, linalg.elimination.prove_solution_preservation, linalg.elimination.echelon_form, linalg.elimination.reduced_echelon_form, linalg.elimination.pivot_variables, linalg.elimination.free_variables, linalg.elimination.back_substitution, linalg.invertibility.full_rank_test, linalg.invertibility.compute_inverse, linalg.invertibility.solve_by_inverse, linalg.invertibility.prove_product_inverse, linalg.invertibility.left_and_right_inverses, linalg.determinants.compute, linalg.determinants.cofactor_expansion, linalg.determinants.row_operations, linalg.determinants.prove_multiplicativity, linalg.determinants.prove_invertibility_criterion, linalg.determinants.cramers_rule, linalg.vector_spaces.state_axioms, linalg.vector_spaces.verify_axioms, linalg.vector_spaces.construct_examples, linalg.vector_spaces.axiom_counterexamples, linalg.subspaces.criterion, linalg.subspaces.prove_linear_closure, linalg.subspaces.intersection, linalg.subspaces.sum, linalg.subspaces.union, linalg.subspaces.counterexample, linalg.span.linear_combinations, linalg.span.membership, linalg.span.generating_set, linalg.span.reduce_generators, linalg.span.prove_minimality, linalg.independence.definition, linalg.independence.test, linalg.independence.find_dependence, linalg.independence.express_by_others, linalg.independence.prove_independence, linalg.independence.geometric_interpretation, linalg.bases.verify, linalg.bases.construct, linalg.bases.extend_independent_set, linalg.bases.extract_from_generators, linalg.bases.dimension, linalg.bases.prove_coordinate_uniqueness, linalg.coordinates.find_in_basis, linalg.coordinates.reconstruct_vector, linalg.coordinates.transition_matrix, linalg.coordinates.derive_transition_formula, linalg.coordinates.basis_dependence, linalg.direct_sums.test, linalg.direct_sums.decompose_vector, linalg.direct_sums.find_complement, linalg.direct_sums.prove_unique_decomposition, linalg.direct_sums.derive_dimension_formula, linalg.quotient_spaces.dimension, linalg.dual_spaces.linear_functional, linalg.dual_spaces.dual_basis, linalg.dual_spaces.functional_coordinates, linalg.dual_spaces.annihilator, linalg.dual_spaces.dual_map, linalg.linear_maps.test_linearity, linalg.linear_maps.define_on_basis, linalg.linear_maps.evaluate, linalg.linear_maps.add, linalg.linear_maps.compose, linalg.linear_maps.nonlinear_counterexample, linalg.kernel_image.prove_kernel_subspace, linalg.kernel_image.prove_image_subspace, linalg.kernel_image.injectivity, linalg.kernel_image.surjectivity, linalg.rank_nullity.rank, linalg.rank_nullity.nullity, linalg.rank_nullity.product_rank, linalg.fundamental_subspaces.column_space, linalg.fundamental_subspaces.row_space, linalg.fundamental_subspaces.dimension_relations, linalg.fundamental_subspaces.prove_orthogonality, linalg.matrix_representation.matrix_of_map, linalg.matrix_representation.map_from_matrix, linalg.matrix_representation.derive_composition_rule, linalg.isomorphisms.verify, linalg.isomorphisms.construct, linalg.isomorphisms.matrix_similarity, linalg.inner_products.compute, linalg.inner_products.complex_case, linalg.norms.compute, linalg.norms.derive_from_inner_product, linalg.orthogonality.test, linalg.orthogonality.orthogonal_complement, linalg.orthogonality.prove_pythagorean_theorem, linalg.orthogonality.prove_orthogonal_decomposition, linalg.orthogonality.complement_dimension, linalg.orthonormal_bases.verify, linalg.orthonormal_bases.normalize, linalg.orthonormal_bases.gram_schmidt, linalg.orthonormal_bases.prove_gram_schmidt, linalg.orthonormal_bases.coordinates, linalg.projections.onto_vector, linalg.projections.onto_subspace, linalg.projections.projection_matrix, linalg.projections.derive_formula, linalg.projections.prove_nearest_point, linalg.adjoints.definition, linalg.adjoints.matrix, linalg.adjoints.prove_properties, linalg.adjoints.kernel_image_relations, linalg.adjoints.riesz_representation, linalg.eigenvectors.definition, linalg.eigenvectors.geometric_direction, linalg.eigenvectors.verify, linalg.eigenvectors.find_eigenvalues, linalg.eigenvectors.derive_characteristic_equation, linalg.eigenvectors.prove_independence_distinct_eigenvalues, linalg.characteristic_polynomial.compute, linalg.characteristic_polynomial.geometric_multiplicity, linalg.invariant_subspaces.cyclic_subspace, linalg.invariant_subspaces.commuting_operators, linalg.operator_polynomials.evaluate, linalg.operator_polynomials.annihilating_polynomial, linalg.operator_polynomials.minimal_polynomial, linalg.operator_polynomials.cayley_hamilton, linalg.diagonalization.test, linalg.diagonalization.eigenbasis, linalg.diagonalization.prove_criterion, linalg.diagonalization.counterexample, linalg.jordan_form.block_powers, linalg.spectral_theorem.test_self_adjointness, linalg.spectral_theorem.test_normality, linalg.spectral_theorem.prove_real_spectrum, linalg.spectral_theorem.prove_eigenspace_orthogonality, linalg.spectral_theorem.prove_real_case, linalg.isometries.inner_product_preservation, linalg.isometries.construct_orthogonal, linalg.isometries.construct_unitary, linalg.isometries.prove_norm_preservation, linalg.isometries.unitary_eigenvalues, linalg.bilinear_forms.test_bilinearity, linalg.bilinear_forms.change_basis, linalg.bilinear_forms.rank, linalg.quadratic_forms.definiteness, linalg.quadratic_forms.sylvester_criterion, linalg.factorization.lu, linalg.factorization.plu, linalg.factorization.column_row, linalg.factorization.prove_elimination_relation, linalg.qr.construct, linalg.qr.verify, linalg.qr.derive_by_orthogonalization, linalg.cholesky.factorize, linalg.cholesky.solve_system, linalg.pseudoinverse.moore_penrose_conditions, linalg.pseudoinverse.minimum_norm_solution, linalg.numerical_stability.residual_vs_error, linalg.iterative_methods.jacobi, linalg.iterative_methods.gauss_seidel, linalg.iterative_methods.residual_control, linalg.dynamics.discrete_model, linalg.dynamics.state_by_matrix_powers, linalg.graphs.adjacency_matrix, linalg.graphs.incidence_matrix, linalg.stochastic_matrices.stationary_vector, linalg.data_matrix.construct, linalg.multilinear_maps.verify, linalg.multilinear_maps.construct_form, linalg.multilinear_maps.skew_symmetry, linalg.multilinear_maps.determinant_as_alternating_form, linalg.tensor_products.dimension, analysis.reals.number_systems, analysis.reals.order_properties, analysis.reals.triangle_inequality_proof, analysis.reals.completeness_axiom, analysis.reals.necessity_of_completeness, analysis.reals.prove_archimedean_property, analysis.reals.prove_nested_intervals, analysis.bounds.boundedness, analysis.bounds.upper_bound, analysis.bounds.lower_bound, analysis.bounds.supremum, analysis.bounds.infimum, analysis.bounds.maximum_vs_supremum, analysis.bounds.approximate_supremum, analysis.density.rational_between_reals, analysis.functions.domain, analysis.functions.image, analysis.functions.read_graph, analysis.functions.piecewise_definition, analysis.functions.evenness, analysis.functions.periodicity, analysis.functions.monotonicity, analysis.functions.injectivity, analysis.functions.inverse, analysis.functions.composition_domain, analysis.elementary_functions.power, analysis.elementary_functions.rational, analysis.elementary_functions.exponential, analysis.elementary_functions.logarithmic, analysis.elementary_functions.trigonometric, analysis.elementary_functions.inverse_trigonometric, analysis.elementary_functions.graph_transformations, analysis.metric_topology.closedness, analysis.compactness.open_cover_test, analysis.compactness.heine_borel, analysis.compactness.prove_sequential_compactness, analysis.compactness.counterexamples, analysis.sequences.explicit_formula, analysis.sequences.representation, analysis.sequences.boundedness, analysis.sequences.monotonicity, analysis.sequences.geometric_progression, analysis.sequence_limits.definition, analysis.sequence_limits.tail_interpretation, analysis.sequence_limits.epsilon_proof, analysis.sequence_limits.prove_uniqueness, analysis.sequence_limits.prove_boundedness, analysis.sequence_limits.prove_sum_rule, analysis.sequence_limits.squeeze_theorem, analysis.sequence_limits.prove_squeeze_theorem, analysis.monotone_sequences.apply_convergence_theorem, analysis.monotone_sequences.recursive_convergence, analysis.monotone_sequences.recursive_limit, analysis.subsequences.construct, analysis.subsequences.prove_limit_preservation, analysis.subsequences.apply_bolzano_weierstrass, analysis.subsequences.prove_bolzano_weierstrass, analysis.subsequences.state_cauchy_criterion, analysis.subsequences.prove_cauchy_criterion, analysis.subsequences.apply_cauchy_criterion, analysis.limit_bounds.limsup, analysis.limit_bounds.liminf, analysis.limit_bounds.convergence_by_equality, analysis.cauchy_sequences.state_criterion, analysis.cauchy_sequences.verify_definition, analysis.cauchy_sequences.disprove_cauchy, analysis.cauchy_sequences.prove_real_criterion, analysis.function_limits.epsilon_delta_definition, analysis.function_limits.epsilon_delta_proof, analysis.function_limits.one_sided_limits, analysis.function_limits.two_sided_existence, analysis.function_limits.infinite_limit, analysis.function_limits.apply_sequential_criterion, analysis.function_limits.prove_sequential_criterion, analysis.one_sided_limits.prove_infinite_limit, analysis.infinitesimals.recognize, analysis.infinitesimals.recognize_infinite, analysis.infinitesimals.reciprocal_relation, analysis.infinitesimals.prove_sum_rule, analysis.infinitesimals.prove_bounded_product, analysis.infinitesimals.indeterminate_forms, analysis.asymptotics.little_o, analysis.asymptotics.big_o, analysis.continuity.definition_at_point, analysis.continuity.epsilon_delta_proof, analysis.continuity.on_domain, analysis.continuity.arithmetic, analysis.continuity.prove_composition, analysis.continuity.removable_discontinuity, analysis.continuity.jump_discontinuity, analysis.continuity.second_kind_discontinuity, analysis.continuity.piecewise_matching, analysis.discontinuities.remove, analysis.discontinuities.construct_second_kind, analysis.continuous_functions.intermediate_value, analysis.continuous_functions.root_existence, analysis.continuous_functions.extreme_value, analysis.continuous_functions.prove_extreme_value, analysis.continuous_functions.prove_boundedness, analysis.continuous_functions.noncompact_counterexamples, analysis.continuous_functions.inverse_continuity, analysis.uniform_continuity.definition, analysis.uniform_continuity.compare_pointwise, analysis.uniform_continuity.prove, analysis.uniform_continuity.disprove, analysis.uniform_continuity.prove_heine_cantor, analysis.uniform_continuity.lipschitz_bound, analysis.continuous_maps.sequential_test, analysis.derivative.definition, analysis.derivative.compute_by_definition, analysis.derivative.differentiability, analysis.derivative.one_sided_derivatives, analysis.derivative.prove_continuity, analysis.derivative.continuous_nondifferentiable_example, analysis.derivative.local_linearization, analysis.derivative.piecewise_differentiability, analysis.derivative.local_vs_global, analysis.differentiation.quotient_rule, analysis.differentiation.inverse_rule, analysis.differentiation.higher_derivatives, analysis.differentiation.prove_product_rule, analysis.differentiation.prove_chain_rule, analysis.higher_derivatives.apply_leibniz_rule, analysis.higher_derivatives.smoothness, analysis.differentials.definition, analysis.differentials.prove_linear_approximation_equivalence, analysis.differentials.linear_approximation, analysis.differentials.error_bound, analysis.differentials.absolute_vs_relative_error, analysis.mean_value.prove_fermat, analysis.mean_value.prove_rolle, analysis.mean_value.apply_lagrange, analysis.mean_value.missing_hypothesis_counterexample, analysis.mean_value.prove_zero_derivative_constant, analysis.taylor.polynomial, analysis.taylor.peano_remainder, analysis.taylor.lagrange_remainder, analysis.taylor.bound_remainder, analysis.extrema.stationary_points, analysis.convexity.second_derivative_test, analysis.curve_sketching.critical_points, analysis.curve_sketching.monotonic_intervals, analysis.curve_sketching.local_extrema, analysis.curve_sketching.second_derivative_test, analysis.curve_sketching.convexity, analysis.curve_sketching.inflection_points, analysis.curve_sketching.vertical_asymptotes, analysis.curve_sketching.plot, analysis.root_finding.bisection_error, analysis.integration_methods.rational_functions, analysis.integral_sums.riemann_sum, analysis.integral_sums.upper_darboux_sum, analysis.integral_sums.lower_darboux_sum, analysis.integral_sums.darboux_gap, analysis.riemann_integral.partition, analysis.riemann_integral.tagged_sum, analysis.riemann_integral.integrability_definition, analysis.riemann_integral.limit_of_sums, analysis.riemann_integral.darboux_sums, analysis.riemann_integral.darboux_criterion, analysis.riemann_integral.prove_continuous_integrability, analysis.riemann_integral.bounds, analysis.riemann_integral.nonintegrable_example, analysis.integral_properties.bound_by_extrema, analysis.fundamental_theorem.prove_integral_derivative, analysis.fundamental_theorem.apply_newton_leibniz, analysis.fundamental_theorem.substitution, analysis.integral_applications.solid_of_revolution, analysis.integral_applications.mean_value, analysis.integral_applications.derive_from_sums, analysis.quadrature.rectangles, analysis.quadrature.trapezoids, analysis.quadrature.simpson, analysis.improper_integrals.definition, analysis.improper_integrals.evaluate, analysis.improper_integrals.power_integrals, analysis.improper_integrals.comparison, analysis.improper_integrals.limit_comparison, analysis.improper_integrals.absolute_vs_conditional, analysis.improper_integrals.principal_value, analysis.bounded_variation.total_variation, analysis.bounded_variation.continuous_unbounded_example, analysis.stieltjes.sums, analysis.series.convergence_definition, analysis.series.prove_term_test, analysis.series.root_test, analysis.series.alternating_test, analysis.series.absolute_vs_conditional, analysis.series.prove_comparison, analysis.positive_series.integral_test, analysis.absolute_convergence.test_absolute, analysis.absolute_convergence.test_conditional, analysis.absolute_convergence.alternating_test, analysis.series_operations.absolute_rearrangement, analysis.series_operations.conditional_rearrangement, analysis.series_operations.cauchy_product, analysis.function_sequences.uniform_definition, analysis.function_sequences.uniform_test, analysis.function_sequences.disprove_uniform_convergence, analysis.function_sequences.weierstrass_test, analysis.function_sequences.prove_limit_continuity, analysis.function_sequences.termwise_integration, analysis.uniform_convergence.prove_pointwise, analysis.uniform_convergence.supremum_error_test, analysis.uniform_convergence.disprove, analysis.function_series.weierstrass_test, analysis.function_series.uniform_cauchy_criterion, analysis.function_series.convergence_domain, analysis.function_series.uniform_remainder, analysis.limit_interchange.prove_uniform_limit_continuity, analysis.limit_interchange.counterexample, analysis.power_series.endpoints, analysis.power_series.differentiate, analysis.power_series.integrate, analysis.taylor_series.smooth_nonanalytic_example, analysis.equicontinuity.verify, analysis.equicontinuity.disprove, analysis.equicontinuity.arzela_ascoli, analysis.fourier_series.trigonometric_orthogonality, analysis.multivariable.level_curves, analysis.multivariable.prove_limit, analysis.multivariable_limits.norm_estimate, analysis.multivariable_limits.composition_continuity, analysis.partial_derivatives.compute, analysis.partial_derivatives.gradient_and_directional_derivative, analysis.partial_derivatives.total_differentiability, analysis.partial_derivatives.chain_rule, analysis.partial_derivatives.stationary_point_test, analysis.partial_derivatives.partials_insufficient_counterexample, analysis.gradient.compute, analysis.gradient.steepest_ascent, analysis.gradient.level_surface_normal, analysis.total_differential.definition_test, analysis.total_differential.linear_approximation, analysis.total_differential.normalized_remainder, analysis.total_differential.partials_insufficient_counterexample, analysis.derivative_map.jacobian_matrix, analysis.derivative_map.linear_map_interpretation, analysis.derivative_map.vector_differentiability, analysis.derivative_map.differential, analysis.multivariable_chain_rule.derive_matrix_formula, analysis.hessian.mixed_partials, analysis.hessian.construct, analysis.multivariable_taylor.polynomial, analysis.unconstrained_extrema.critical_points, analysis.unconstrained_extrema.hessian_test, analysis.constrained_extrema.lagrange_system, analysis.constrained_extrema.constraint_regularity, analysis.constrained_extrema.compare_feasible_values, analysis.inverse_function_theorem.hypotheses, analysis.inverse_function_theorem.local_vs_global, analysis.inverse_function_theorem.global_counterexample, analysis.implicit_function_theorem.hypotheses, analysis.implicit_function_theorem.solvable_variables, analysis.implicit_function_theorem.singular_jacobian_counterexample, analysis.multiple_integrals.change_coordinates, analysis.change_of_variables.jacobian, analysis.change_of_variables.transform_domain, analysis.change_of_variables.polar_coordinates, analysis.change_of_variables.cylindrical_and_spherical, analysis.parameter_integrals.uniform_improper_convergence, analysis.vector_fields.coordinates, analysis.vector_calculus.divergence, analysis.vector_calculus.curl, analysis.potential_fields.find_potential, analysis.potential_fields.work_by_potential, analysis.divergence_theorem.statement, analysis.divergence_theorem.hypotheses, analysis.divergence_theorem.convert_to_volume_integral, analysis.differential_forms.exterior_derivative, analysis.differential_forms.closed_and_exact, analysis.manifolds.orientation, analysis.manifolds.general_stokes, analysis.measurability.sigma_algebra, analysis.measurability.prove_measurable_limit, analysis.lebesgue_measure.intervals_and_unions, analysis.lebesgue_measure.countable_additivity, analysis.lebesgue_measure.prove_continuity, analysis.integral_limits.missing_majorant_counterexample, skill.prob.space.experiment_model.probability_preserving_symmetry, skill.prob.space.experiment_model.encode_outcomes, skill.prob.space.experiment_model.construct_sample_space, skill.prob.space.experiment_model.define_event_from_condition, skill.prob.space.experiment_model.assign_finite_weights, skill.prob.space.event_operations.represent_event_operations, skill.prob.space.event_operations.translate_event_conditions, skill.prob.space.thinking.partition, skill.prob.axioms.probability_frequency.interpret_relative_frequency, skill.prob.axioms.probability_frequency.state_probability_axioms, skill.prob.axioms.probability_frequency.check_axiom_constraints, skill.prob.axioms.probability_frequency.distinguish_probability_frequency, skill.prob.axioms.addition_complement.compute_union_probability, skill.prob.axioms.addition_complement.compute_complement_probability, skill.prob.axioms.addition_complement.compute_difference_probability, skill.prob.axioms.addition_complement.compute_symmetric_difference_probability, skill.prob.axioms.addition_complement.justify_overlap_correction, skill.prob.axioms.addition_complement.apply_inclusion_exclusion, skill.prob.axioms.addition_complement.check_probability_consistency, skill.prob.axioms.thinking.prove_complement, skill.prob.axioms.thinking.prove_monotonicity, skill.prob.axioms.thinking.prove_inclusion, skill.prob.axioms.thinking.prove_union_bound, skill.prob.axioms.thinking.prove_empty, skill.prob.axioms.thinking.continuity, skill.prob.count.equiprobable_model.count_probability_ratio, skill.prob.count.equiprobable_model.justify_equiprobability, skill.prob.count.equiprobable_model.reject_unequal_aggregation, skill.prob.count.combinatorial_probability.choose_counting_representation, skill.prob.count.combinatorial_probability.count_event_outcomes, skill.prob.count.combinatorial_probability.check_counting_consistency, skill.prob.count.thinking.symmetry_test, skill.prob.count.thinking.counter_model, skill.prob.conditional.conditional_space.identify_condition, skill.prob.conditional.conditional_space.compute_conditional_probability, skill.prob.conditional.conditional_space.restrict_sample_space, skill.prob.conditional.conditional_space.check_positive_condition, skill.prob.conditional.multiplication_rule.compute_joint_from_conditionals, skill.prob.conditional.multiplication_rule.apply_chain_rule, skill.prob.conditional.multiplication_rule.construct_probability_tree, skill.prob.conditional.thinking.prove_chain, skill.prob.conditional.thinking.condition_space, skill.prob.conditional.thinking.information_effect, skill.prob.conditional.thinking.condition_counter, skill.prob.independence.independence_check.finite_weighted_product, skill.prob.independence.independence_check.check_product_equality, skill.prob.independence.independence_check.use_independent_event_product, skill.prob.independence.independence_check.check_conditional_equivalence, skill.prob.independence.disjointness_independence.distinguish_disjoint_independent, skill.prob.independence.disjointness_independence.check_pairwise_independence, skill.prob.independence.disjointness_independence.check_mutual_independence, skill.prob.independence.disjointness_independence.identify_independent_repetitions, skill.prob.independence.thinking.prove_complements, skill.prob.independence.thinking.pairwise_counter, skill.prob.independence.thinking.conditional_independence, skill.prob.independence.thinking.conditioning_counter, skill.prob.geometric.uniform_model.choose_geometric_space, skill.prob.geometric.uniform_model.justify_uniform_measure, skill.prob.geometric.uniform_model.check_parameterization, skill.prob.geometric.measure_ratio.describe_favorable_region, skill.prob.geometric.measure_ratio.compute_geometric_probability, skill.prob.geometric.thinking.geometric_assumption, skill.prob.geometric.thinking.geometric_counter, skill.prob.total.partition.identify_partition, skill.prob.total.partition.construct_event_partition, skill.prob.total.partition.verify_partition, skill.prob.total.partition.check_condition_weights, skill.prob.total.marginalization.identify_total_probability_terms, skill.prob.total.marginalization.compute_total_probability, skill.prob.total.marginalization.verify_weight_normalization, skill.prob.total.thinking.prove_total, skill.prob.bayes.reverse_condition.distinguish_conditional_directions, skill.prob.bayes.reverse_condition.identify_prior_likelihood_posterior, skill.prob.bayes.reverse_condition.interpret_evidence_update, skill.prob.bayes.formula_application.compute_bayes_numerator, skill.prob.bayes.formula_application.normalize_posterior, skill.prob.bayes.formula_application.check_bayes_applicability, skill.prob.bayes.thinking.prove_bayes, skill.prob.bayes.thinking.base_rate, skill.prob.bayes.thinking.sequential, skill.prob.rv.random_variable.define_random_variable, skill.prob.rv.random_variable.identify_value_set, skill.prob.rv.random_variable.describe_preimage_event, skill.prob.rv.discrete_distribution.construct_probability_mass, skill.prob.rv.discrete_distribution.validate_probability_mass, skill.prob.rv.discrete_distribution.compute_value_event_probability, skill.prob.rv.thinking.transform, skill.prob.rv.thinking.quantile, skill.prob.rv.thinking.cdf_properties, skill.prob.expectation.weighted_mean.compute_weighted_expectation, skill.prob.expectation.weighted_mean.check_expectation_existence, skill.prob.expectation.interpretation.apply_linearity, skill.prob.expectation.interpretation.use_indicator_expectation, skill.prob.expectation.thinking.indicator, skill.prob.expectation.thinking.prove_indicator, skill.prob.expectation.thinking.expectation_counter, skill.prob.variance.computation.compute_variance_from_moments, skill.prob.variance.computation.compute_standard_deviation, skill.prob.variance.computation.check_variance_validity, skill.prob.variance.transformations.transform_variance, skill.prob.variance.transformations.combine_variances, skill.prob.variance.transformations.interpret_spread_change, skill.prob.variance.thinking.prove_second, skill.prob.variance.thinking.prove_scale, skill.prob.variance.thinking.moments, skill.prob.bernoulli.trial_model.identify_success_event, skill.prob.bernoulli.trial_model.verify_identical_trials, skill.prob.bernoulli.trial_model.verify_trial_independence, skill.prob.bernoulli.thinking.bernoulli_model, skill.prob.binomial.success_count_probabilities.compute_binomial_mass, skill.prob.binomial.success_count_probabilities.derive_binomial_mass, skill.prob.binomial.success_count_probabilities.compute_binomial_range, skill.prob.binomial.distribution_properties.compute_binomial_moments, skill.prob.binomial.distribution_properties.derive_moments_with_indicators, skill.prob.binomial.distribution_properties.analyze_binomial_parameters, skill.prob.binomial.thinking.prove_binomial, skill.prob.binomial.thinking.binomial_parameters, skill.prob.geometric_dist.waiting_for_success.choose_waiting_convention, skill.prob.geometric_dist.waiting_for_success.compute_first_success_mass, skill.prob.geometric_dist.waiting_for_success.derive_geometric_mass, skill.prob.geometric_dist.tail_properties.compute_geometric_tail, skill.prob.geometric_dist.tail_properties.compute_geometric_interval, skill.prob.geometric_dist.tail_properties.justify_geometric_memorylessness, skill.prob.geometric_dist.thinking.prove_geometric, skill.prob.geometric_dist.thinking.memoryless_discrete, skill.prob.continuous.thinking.pit, skill.prob.exponential_dist.waiting_time_model.identify_exponential_model, skill.prob.exponential_dist.waiting_time_model.relate_rate_scale, skill.prob.exponential_dist.waiting_time_model.justify_exponential_assumptions, skill.prob.exponential_dist.interval_probabilities.compute_exponential_tail, skill.prob.exponential_dist.interval_probabilities.compute_exponential_interval, skill.prob.exponential_dist.interval_probabilities.justify_exponential_memorylessness, skill.prob.exponential_dist.thinking.memoryless_continuous, skill.prob.exponential_dist.thinking.hazard, skill.prob.lln.frequency_mean.explain_frequency_stabilization, skill.prob.lln.limitations.reject_lln_misconception, skill.prob.lln.thinking.prove_weak, skill.prob.joint.joint_table.compute_marginal_from_joint, skill.prob.joint.joint_table.compute_conditional_from_joint, skill.prob.joint.joint_table.validate_joint_table, skill.prob.joint.thinking.conditional_law, skill.prob.joint.thinking.jacobian, skill.prob.cov.correlation_coefficient.compute_covariance, skill.prob.cov.correlation_coefficient.compute_correlation, skill.prob.cov.correlation_coefficient.distinguish_correlation_independence_causality, skill.prob.cov.thinking.prove_var_sum, skill.prob.cov.thinking.uncorrelated_counter, skill.prob.simulation.event_frequency.design_random_generator, skill.prob.simulation.event_frequency.implement_event_indicator, skill.prob.simulation.event_frequency.run_repeated_simulation, skill.prob.simulation.event_frequency.validate_simulation_estimate, skill.prob.simulation.thinking.mc_error, skill.prob.simulation.thinking.mc_validate, skill.prob.inequalities.thinking.markov, skill.prob.additional_distributions.thinking.hypergeometric, skill.prob.additional_distributions.thinking.gamma, skill.prob.convergence.thinking.probability, skill.prob.convergence.thinking.distribution, skill.prob.clt.thinking.apply, skill.prob.measure.thinking.sigma, skill.prob.measure.thinking.measurable

2. analysis.differentiation.sum_rule, analysis.differentiation.chain_rule, analysis.antiderivatives.definition, analysis.antiderivatives.verify, analysis.antiderivatives.prove_constant_difference, analysis.antiderivatives.constants_on_components, analysis.integration_methods.justify_substitution, analysis.integration_methods.compare_methods, analysis.fundamental_theorem.state_integral_derivative, analysis.fundamental_theorem.prove_newton_leibniz, analysis.fundamental_theorem.variable_limits, analysis.parameter_integrals.differentiate_under_integral, analysis.parameter_integrals.leibniz_rule

3. sets.notation.predicate, sets.notation.set_builder, logic.statements.truth, logic.statements.predicate, logic.statements.substitute, logic.statements.construct, analysis.multivariable.domain

4. analysis.parametric_curves.construct, analysis.integral_applications.arc_length, analysis.line_integrals.scalar, analysis.line_integrals.vector, analysis.vector_fields.circulation, analysis.green_theorem.area_by_contour

5. skill.prob.continuous.thinking.density_transform, skill.prob.gaussian.shape_parameters.identify_normal_parameters, skill.prob.gaussian.shape_parameters.compare_normal_shapes, skill.prob.gaussian.graphical_probabilities.standardize_normal_value, skill.prob.gaussian.graphical_probabilities.find_normal_quantile, skill.prob.gaussian.thinking.normal_standard

6. linalg.kernel_image.find_kernel, linalg.fundamental_subspaces.right_nullspace, linalg.fundamental_subspaces.left_nullspace, linalg.eigenvectors.eigenspaces, linalg.graphs.incidence_kernel

7. linalg.svd.singular_values, linalg.svd.singular_vectors, linalg.svd.construct, linalg.svd.geometric_interpretation, linalg.data_matrix.principal_directions_by_svd

8. analysis.multiple_integrals.domain, analysis.multiple_integrals.change_order, analysis.iterated_integrals.integration_bounds, analysis.iterated_integrals.change_order, analysis.iterated_integrals.split_domain

9. analysis.surface_integrals.flux, analysis.surface_integrals.consistent_orientation, analysis.stokes_theorem.boundary_orientation, analysis.stokes_theorem.apply, analysis.divergence_theorem.closed_surface_flux

10. analysis.measurability.measurable_function, analysis.measurability.simple_approximations, analysis.integral_limits.monotone_convergence, analysis.integral_limits.fatou, analysis.integral_limits.dominated_convergence

11. skill.prob.continuous.continuous_model.interpret_density_area, skill.prob.continuous.continuous_model.validate_density, skill.prob.continuous.continuous_model.compute_density_interval, skill.prob.continuous.thinking.continuous_uniform, skill.prob.gaussian.shape_parameters.interpret_normal_density

12. arithmetic.divisibility.divisibility_remainder, arithmetic.divisibility.gcd, arithmetic.divisibility.lcm, arithmetic.modular.euclidean_algorithm_integer_problems

13. arithmetic.signed.number_line, arithmetic.signed.add_sub, linalg.determinants.orientation_sign, linalg.quadratic_forms.inertia

14. algebra.expr.modeling_substitution, algebra.linear.equation_modeling, linalg.systems.verify_solution, analysis.curve_sketching.optimization

15. logic.induction.statement, logic.induction.base, logic.induction.step, logic.induction.strong

16. linalg.quotient_spaces.cosets, linalg.quotient_spaces.construct, linalg.quotient_spaces.well_defined_operations, linalg.quotient_spaces.canonical_projection

17. linalg.least_squares.formulate, linalg.least_squares.derive_normal_equations, linalg.least_squares.solve, linalg.least_squares.uniqueness

18. analysis.metric_topology.open_balls, analysis.metric_topology.openness, analysis.metric_topology.interior, analysis.continuous_maps.open_preimages

19. analysis.connectedness.test, analysis.connectedness.prove_interval_connected, analysis.connectedness.path_connectedness_comparison, analysis.connectedness.construct_disconnected_set

20. analysis.metric_completeness.test, analysis.metric_completeness.prove_closed_subspace_complete, analysis.metric_completeness.construct_incomplete_space, analysis.metric_completeness.contraction_principle

21. analysis.mean_value.apply_lhopital, analysis.lhopital.check_conditions, analysis.lhopital.compute_limit, analysis.lhopital.inapplicable_case

22. arithmetic.numeral_systems.positional_notation, arithmetic.numeral_systems.conversion, arithmetic.numeral_systems.arithmetic

23. arithmetic.measure.dimensions_modeling, analysis.integral_applications.accumulation_model, analysis.physical_integrals.mass_from_density

24. arithmetic.divisibility.division_algorithm_proof, logic.well_ordering.least, logic.well_ordering.counterexample

25. arithmetic.divisibility.division_remainder, arithmetic.divisibility.euclidean_algorithm, arithmetic.modular.residue_arithmetic

26. algebra.function_linear.coefficients, algebra.function_linear.line_plotting, analysis.derivative.tangent_slope

27. logic.inference.read, logic.inference.validate, logic.direct_proof.review

28. linalg.special_matrices.diagonal, linalg.diagonalization.diagonal_representation, linalg.diagonalization.matrix_powers

29. linalg.rank_nullity.state_theorem, linalg.rank_nullity.apply_theorem, linalg.rank_nullity.prove_theorem

30. linalg.invariant_subspaces.verify, linalg.invariant_subspaces.construct, linalg.invariant_subspaces.restrict_operator

31. linalg.jordan_form.generalized_eigenvectors, linalg.jordan_form.chains, linalg.jordan_form.jordan_basis

32. analysis.one_sided_limits.left, analysis.one_sided_limits.right, analysis.one_sided_limits.two_sided_existence

33. analysis.asymptotics.equivalence, analysis.asymptotics.substitute_equivalent_factors, analysis.asymptotics.cancellation_counterexample

34. analysis.asymptotics.leading_term, analysis.taylor.limits_by_expansion, analysis.taylor.local_behavior

35. analysis.green_theorem.statement, analysis.green_theorem.hypotheses, analysis.green_theorem.convert_to_double_integral

36. skill.prob.joint.variable_independence.check_joint_factorization, skill.prob.joint.variable_independence.verify_variable_independence, skill.prob.joint.variable_independence.construct_dependence_counterexample

37. arithmetic.ratios.inverse_proportionality, algebra.function_rational.hyperbola

38. algebra.expr.variable_parameter, linalg.systems.model_equations

39. algebra.geom_progression.finite_sum, analysis.series.geometric_sum

40. algebra.function_graph.equation_intersections, analysis.integral_applications.area_between_graphs

41. algebra.function_quadratic.parabola, algebra.function_quadratic.analysis

42. geometry.coord.midpoint, geometry.spatial_coord.distance_3d

43. logic.direct_proof.setup, logic.direct_proof.construct

44. skill.comb.combinations.properties.recognize_pascal_identity, skill.comb.combinations.properties.apply_pascal_identity

45. linalg.coordinates.change_basis, linalg.matrix_representation.change_bases

46. linalg.inner_products.verify_axioms, linalg.inner_products.construct_nonstandard

47. linalg.spectral_theorem.apply, linalg.svd.derive_from_spectral_theorem

48. linalg.svd.low_rank_approximation, linalg.data_matrix.low_rank_reconstruction

49. linalg.tensor_products.simple_tensors, linalg.tensor_products.product_basis

50. linalg.exterior_algebra.wedge_product, linalg.exterior_algebra.exterior_power_basis

51. analysis.metric_spaces.verify_axioms, analysis.metric_spaces.construct_metrics

52. analysis.sequences.evaluate_terms, analysis.sequences.plot

53. analysis.sequence_limits.arithmetic, analysis.series.ratio_test

54. analysis.sequence_limits.disprove_convergence, analysis.monotone_sequences.weakened_hypotheses_counterexamples

55. analysis.monotone_sequences.state_convergence_theorem, analysis.monotone_sequences.prove_convergence_theorem

56. analysis.function_limits.limit_at_infinity, analysis.curve_sketching.oblique_asymptotes

57. analysis.derivative.rate_interpretation, analysis.derivative.physical_interpretation

58. analysis.differentiation.product_rule, analysis.integration_methods.derive_parts

59. analysis.higher_derivatives.arbitrary_order, analysis.taylor_series.construct

60. analysis.convexity.definition_test, analysis.convexity.prove_finite_jensen

61. analysis.integration_methods.substitution, analysis.integration_methods.trigonometric_substitution

62. analysis.series.comparison, analysis.power_series.prove_interior_absolute_convergence

63. analysis.multivariable_chain_rule.apply, analysis.multivariable_chain_rule.nested_composition

64. analysis.hessian.equality_conditions, analysis.vector_calculus.prove_curl_identities

65. analysis.hessian.second_differential, analysis.multivariable_taylor.quadratic_approximation

66. analysis.surface_integrals.area_element, analysis.surface_integrals.scalar

67. analysis.differential_forms.pullback, analysis.manifolds.integrate_in_chart

68. analysis.lebesgue_integral.simple_function, analysis.lebesgue_integral.nonnegative_function

69. skill.prob.expectation.interpretation.distinguish_mean_guarantee, skill.prob.lln.frequency_mean.explain_mean_stabilization

70. skill.prob.lln.frequency_mean.check_lln_assumptions, skill.prob.lln.thinking.lln_conditions

71. skill.prob.lln.limitations.distinguish_convergence_guarantee, skill.prob.lln.limitations.interpret_probability_deviation

72. skill.prob.cov.dependence.read_scatter_direction, skill.prob.cov.dependence.compare_scatter_strength

73. arithmetic.natural.counting, arithmetic.natural.number_line, arithmetic.add_sub.addition_properties, arithmetic.measure.unit_conversion, arithmetic.mul_div.multiplication_properties, arithmetic.order_ops.precedence, arithmetic.order_ops.efficient_calculation, arithmetic.divisibility.prime_factorization, arithmetic.round.rounding_error, arithmetic.round.scientific_notation, arithmetic.rational.mixed_computation, arithmetic.real.comparison, algebra.polynomials.zero_product, algebra.polynomial.standard_form_degree, algebra.polynomial.roots_division, algebra.factor.quadratic, algebra.equivalence.identity_equation, algebra.systems.substitution, algebra.systems.elimination, algebra.quadratic.vieta, algebra.quadratic.reducible_equations, algebra.arith_progression.finite_sum, algebra.poly_eq.factoring_substitution, algebra.poly_eq.integer_roots_multiplicity, algebra.param.case_partition, algebra.param.graphical_algebraic_method, algebra.exp_eq.equations, algebra.exp_eq.substitution, algebra.trig.radians, algebra.trig_id.addition_reduction_formulas, algebra.trig_id.sum_product, algebra.trig_eq.composite_equations, algebra.trig_eq.inequalities, geometry.area.composite_figures, geometry.circle.length_area, geometry.pythagoras.proof_by_area, geometry.quadrilaterals.trapezoid_isosceles, geometry.coord.coordinate_proof, geometry.solid_rel.perpendicular_projections, geometry.solid_rel.planes_parallel, geometry.solids_round.composite_solids, sets.identities.diagram, sets.identities.read_diagram, sets.identities.rewrite, logic.statements.recognize, logic.truth_tables.classify, logic.equivalence.check, logic.equivalence.rewrite, logic.quantifiers.evaluate, logic.direct_proof.definitions, logic.counterexample.disprove_existence, logic.existence.witness, logic.existence.nonconstructive, logic.existence.uniqueness, skill.comb.combinations.properties.relate_adjacent_coefficients, skill.comb.combinations.properties.analyze_coefficient_sequence, linalg.vector_geometry.scalar_triple_product, linalg.invertibility.prove_inverse_uniqueness, linalg.determinants.volume_scaling, linalg.vector_spaces.function_spaces, linalg.vector_spaces.polynomial_spaces, linalg.bases.prove_equal_cardinality, linalg.linear_maps.geometric_interpretation, linalg.kernel_image.find_image, linalg.matrix_representation.operator_vs_matrix, linalg.isomorphisms.prove_equal_dimension_isomorphism, linalg.isomorphisms.similarity_invariants, linalg.inner_products.prove_cauchy_schwarz, linalg.norms.verify_axioms, linalg.norms.prove_triangle_inequality, linalg.norms.compare, linalg.least_squares.interpret_residual, linalg.least_squares.linear_fit, linalg.characteristic_polynomial.algebraic_multiplicity, linalg.characteristic_polynomial.trace_from_eigenvalues, linalg.characteristic_polynomial.determinant_from_eigenvalues, linalg.operator_polynomials.prove_minimal_divisibility, linalg.jordan_form.block_sizes, linalg.bilinear_forms.matrix, linalg.quadratic_forms.matrix, linalg.quadratic_forms.canonical_form, linalg.quadratic_forms.polarization, linalg.factorization.solve_system, linalg.qr.solve_least_squares, linalg.cholesky.existence_conditions, linalg.svd.approximation_error, linalg.pseudoinverse.compute_by_svd, linalg.pseudoinverse.least_squares_relation, linalg.numerical_stability.condition_number, linalg.numerical_stability.solution_sensitivity, linalg.numerical_stability.pivot_selection, linalg.numerical_stability.conditioning_vs_stability, linalg.iterative_methods.convergence_conditions, linalg.dynamics.stability, linalg.dynamics.matrix_exponential, linalg.dynamics.solve_differential_system, linalg.graphs.laplacian, linalg.stochastic_matrices.verify, linalg.stochastic_matrices.spectral_convergence, linalg.data_matrix.center, linalg.tensor_products.kronecker_product, linalg.exterior_algebra.anticommutativity, linalg.exterior_algebra.oriented_volume, analysis.reals.absolute_value_bounds, analysis.reals.prove_rational_density, analysis.density.prove_archimedean_property, analysis.density.prove_rational_density, analysis.density.prove_irrational_density, analysis.elementary_functions.polynomial, analysis.metric_spaces.compare_metrics, analysis.metric_spaces.function_distance, analysis.metric_topology.closure, analysis.metric_topology.boundary, analysis.sequences.arithmetic_progression, analysis.limit_bounds.subsequential_limits, analysis.function_limits.arithmetic, analysis.function_limits.algebraic_simplification, analysis.function_limits.standard_limits, analysis.function_limits.disprove_existence, analysis.asymptotics.growth_order, analysis.discontinuities.locate, analysis.discontinuities.classify, analysis.continuous_functions.prove_intermediate_value, analysis.continuous_maps.prove_compactness_preservation, analysis.continuous_maps.prove_connectedness_preservation, analysis.higher_derivatives.derive_leibniz_rule, analysis.mean_value.prove_lagrange, analysis.mean_value.prove_cauchy, analysis.mean_value.prove_lhopital_zero_over_zero, analysis.lhopital.prove_zero_over_zero, analysis.taylor.taylor_vs_maclaurin, analysis.taylor.prove_lagrange_remainder, analysis.extrema.monotonicity_by_derivative, analysis.extrema.derivative_sign_test, analysis.extrema.global_on_interval, analysis.convexity.inflection_points, analysis.parametric_curves.tangent_slope, analysis.parametric_curves.regularity, analysis.parametric_curves.eliminate_parameter, analysis.root_finding.bisection, analysis.root_finding.newton_method, analysis.root_finding.local_convergence_conditions, analysis.antiderivatives.standard_integrals, analysis.antiderivatives.linearity, analysis.integration_methods.parts, analysis.integration_methods.trigonometric_integrals, analysis.riemann_integral.linearity_and_additivity, analysis.integral_properties.prove_linearity, analysis.integral_properties.prove_interval_additivity, analysis.integral_properties.prove_monotonicity, analysis.integral_applications.volume_by_sections, analysis.physical_integrals.work, analysis.physical_integrals.center_of_mass, analysis.physical_integrals.moment_of_inertia, analysis.quadrature.error_bound, analysis.bounded_variation.test, analysis.bounded_variation.prove_jordan_decomposition, analysis.stieltjes.step_integrator, analysis.stieltjes.integration_by_parts, analysis.stieltjes.existence_conditions, analysis.positive_series.comparison, analysis.positive_series.limit_comparison, analysis.positive_series.ratio_test, analysis.positive_series.root_test, analysis.absolute_convergence.alternating_remainder, analysis.series_operations.product_theorem_conditions, analysis.function_sequences.pointwise_limit, analysis.uniform_convergence.domain_dependence, analysis.limit_interchange.integration, analysis.limit_interchange.termwise_differentiation, analysis.power_series.convergence_radius, analysis.power_series.taylor_vs_function, analysis.taylor_series.equality_to_function, analysis.taylor_series.remainder_estimate, analysis.equicontinuity.relative_compactness, analysis.fourier_series.coefficients, analysis.fourier_series.pointwise_conditions, analysis.fourier_series.parseval, analysis.multivariable.disprove_limit, analysis.multivariable.continuity, analysis.multivariable_limits.path_counterexample, analysis.multivariable_limits.iterated_vs_joint, analysis.gradient.directional_derivative, analysis.multivariable_chain_rule.derivative_along_curve, analysis.multivariable_taylor.remainder_estimate, analysis.multivariable_taylor.derive_along_line, analysis.unconstrained_extrema.degenerate_point, analysis.unconstrained_extrema.global_on_compact_set, analysis.constrained_extrema.candidates, analysis.inverse_function_theorem.inverse_derivative, analysis.implicit_function_theorem.implicit_derivative, analysis.multiple_integrals.iterated_integral, analysis.iterated_integrals.fubini, analysis.parameter_integrals.continuity, analysis.line_integrals.orientation_dependence, analysis.line_integrals.reparametrization_invariance, analysis.vector_fields.field_lines, analysis.vector_fields.interpret_flux, analysis.vector_calculus.local_divergence, analysis.potential_fields.test, analysis.potential_fields.domain_topology, analysis.stokes_theorem.statement, analysis.stokes_theorem.surface_independence, analysis.differential_forms.coordinates, analysis.manifolds.partition_of_unity, analysis.lebesgue_measure.null_sets, analysis.lebesgue_integral.signed_integrability, analysis.lebesgue_integral.compare_riemann, analysis.lp_spaces.membership, analysis.lp_spaces.norm, analysis.lp_spaces.holder_inequality, analysis.lp_spaces.minkowski_inequality, analysis.integral_transforms.fourier, analysis.integral_transforms.laplace, analysis.integral_transforms.convolution_theorem, analysis.integral_transforms.inversion_conditions, skill.prob.space.thinking.compare_models, skill.prob.geometric.measure_ratio.compute_region_measure, skill.prob.expectation.weighted_mean.interpret_expectation_value, skill.prob.expectation.thinking.prove_linearity, skill.prob.expectation.thinking.existence, skill.prob.variance.computation.compute_centered_second_moment, skill.prob.gaussian.graphical_probabilities.read_normal_probability, skill.prob.cov.dependence.distinguish_nonlinear_dependence, skill.prob.cov.correlation_coefficient.interpret_correlation, skill.prob.conditional_expectation.thinking.compute, skill.prob.conditional_expectation.thinking.total, skill.prob.conditional_expectation.thinking.variance, skill.prob.inequalities.thinking.chebyshev, skill.prob.inequalities.thinking.jensen, skill.prob.additional_distributions.thinking.poisson, skill.prob.clt.thinking.interpret
