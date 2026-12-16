# Линейная алгебра от координат до приложений

16.12.2026 · Предметное ревью ИИ. Статус candidate. Стрелка от предпосылки к цели. Проверяется конкретное действие в критерии, не владение всей темой.

В 200 карточках задан шаблон действия на объекте. Подставленное действие читается вместе с темой. Не предполагаем конкретный алгоритм. Например, ранг нужен для совместности в формулировке с двумя рангами, но не любое решение системы требует их сравнения. Проверка QR на данных множителях доступна без построения QR. Удобный вспомогательный контроль — сверка размерностей. Альтернативы для МНК — QR и SVD. Геометрическое направление и собственный вектор пересекаются только при сохранении прямой оператором. Предлагается отдельно выделить чтение спектра из заданной диагональной матрицы и применение готового разложения без его построения.


## Только при условии (вне JSON)

- `linalg.linear_maps.define_on_basis` → `linalg.isomorphisms.prove_equal_dimension_isomorphism` — Сопоставление базисов продолжают линейно.
- `algebra.polynomial.roots_division` → `linalg.operator_polynomials.prove_minimal_divisibility` — Используется деление с остатком меньшей степени.
- `linalg.elimination.back_substitution` → `linalg.qr.solve_least_squares` — Для полного столбцового ранга решают верхнетреугольную систему.
- `linalg.special_matrices.symmetric` → `linalg.cholesky.existence_conditions` — В вещественном варианте проверяют симметрию и положительную определённость.
- `linalg.svd.construct` → `linalg.pseudoinverse.compute_by_svd` — В разложении обращают ненулевые значения и меняют роли базисов.
- `linalg.determinants.cofactor_expansion` → `linalg.determinants.compute` — При разложении по строке или столбцу.
- `linalg.determinants.row_operations` → `linalg.determinants.compute` — При треугольном приведении.
- `linalg.elimination.echelon_form` → `linalg.rank_nullity.rank` — При подсчёте опор после исключения.
- `linalg.elimination.reduced_echelon_form` → `linalg.invertibility.compute_inverse` — При приведении расширенной матрицы с единичным блоком.
- `linalg.characteristic_polynomial.compute` → `linalg.eigenvectors.find_eigenvalues` — При поиске корней характеристического многочлена.
- `algebra.quadratic.complete_square` → `linalg.quadratic_forms.canonical_form` — При выделении полных квадратов.
- `linalg.orthonormal_bases.gram_schmidt` → `linalg.qr.construct` — Для Грама–Шмидта, в отличие от отражений.
- `linalg.svd.construct` → `linalg.svd.low_rank_approximation` — Для усечения сингулярного разложения.
- `linalg.least_squares.derive_normal_equations` → `linalg.least_squares.solve` — При предварительном выводе нормальных уравнений.
- `analysis.sequence_limits.definition` → `linalg.iterative_methods.convergence_conditions` — Для покомпонентной сходимости итераций.
- `skill.prob.cov.correlation_coefficient.compute_covariance` → `linalg.data_matrix.principal_directions_by_svd` — Если направления получают через ковариационную матрицу.

## Достаточно пути через промежуточный навык

- linalg.vectors.coordinates → geometry.vector_method.division_ratio

## Новые прямые кандидаты

От | К | Зачем нужно исходное действие
---|---|---
`linalg.vectors.coordinates` | `linalg.vectors.add` | Складывают координаты в одном базисе.
`linalg.vectors.coordinates` | `linalg.vectors.subtract` | Вычитают соответствующие компоненты.
`linalg.vectors.coordinates` | `linalg.vectors.scale` | Масштабируется каждая координата.
`arithmetic.ratios.ratios_scale` | `linalg.vectors.collinearity` | Проверяется единый коэффициент пропорциональности с оговоркой о нуле.
`linalg.vectors.coordinates` | `linalg.vector_geometry.length` | Для координатной нормы нужны компоненты.
`linalg.vectors.subtract` | `linalg.vector_geometry.distance` | Расстояние равно длине разности.
`linalg.vector_geometry.length` | `linalg.vector_geometry.distance` | Расстояние равно длине разности.
`linalg.inner_products.compute` | `linalg.vector_geometry.angle` | Косинус получается нормировкой скалярного произведения.
`linalg.vector_geometry.length` | `linalg.vector_geometry.angle` | Косинус получается нормировкой скалярного произведения.
`linalg.vectors.coordinates` | `linalg.vector_geometry.cross_product` | Результат задан координатами и проверяется перпендикулярностью.
`linalg.orthogonality.test` | `linalg.vector_geometry.cross_product` | Результат задан координатами и проверяется перпендикулярностью.
`geometry.basics.objects` | `linalg.vector_geometry.line_by_direction` | Прямая определяется точкой и направлением.
`geometry.solid_rel.relative_positions` | `linalg.vector_geometry.plane_equation` | Направления или нормаль фиксируют положение плоскости в пространстве.
`linalg.matrices.dimensions` | `linalg.matrices.add` | Совпасть должны обе размерности.
`linalg.matrices.dimensions` | `linalg.matrices.matrix_vector_product` | Столбцы комбинируют с коэффициентами входного вектора согласованной длины.
`linalg.span.linear_combinations` | `linalg.matrices.matrix_vector_product` | Столбцы комбинируют с коэффициентами входного вектора согласованной длины.
`linalg.matrices.dimensions` | `linalg.matrices.multiply` | Число столбцов слева равно числу строк справа.
`linalg.matrices.matrix_vector_product` | `linalg.matrices.product_by_columns` | Каждый столбец результата есть образ соответствующего столбца справа.
`linalg.matrices.dimensions` | `linalg.matrices.transpose` | Меняют местами индексы строки и столбца.
`algebra.sigma.indexing` | `linalg.matrices.prove_associativity` | Равенство проверяют поэлементно через две конечные суммы.
`linalg.matrices.multiply` | `linalg.matrices.prove_associativity` | Равенство проверяют поэлементно через две конечные суммы.
`linalg.matrices.multiply` | `linalg.matrices.noncommutativity_counterexample` | Требуется пара с разными произведениями в двух порядках.
`logic.counterexample.construct` | `linalg.matrices.noncommutativity_counterexample` | Требуется пара с разными произведениями в двух порядках.
`linalg.matrices.transpose` | `linalg.special_matrices.symmetric` | Сравнивают матрицу с транспонированной.
`linalg.matrices.dimensions` | `linalg.special_matrices.block_operations` | Операции согласуют по размерам блоков.
`linalg.matrices.multiply` | `linalg.special_matrices.nilpotence` | Степень матрицы строится умножением.
`linalg.matrices.multiply` | `linalg.special_matrices.idempotence` | Сравнивают квадрат с исходной матрицей.
`algebra.expr.variable_parameter` | `linalg.systems.model_equations` | Выделяют переменные и постоянные параметры.
`linalg.matrices.dimensions` | `linalg.systems.matrix_equation` | Коэффициенты распределяют по уравнениям и неизвестным.
`sets.operations.intersection` | `linalg.systems.row_interpretation` | Общие решения принадлежат всем гиперплоскостям.
`linalg.span.linear_combinations` | `linalg.systems.column_interpretation` | Коэффициенты комбинации столбцов задают решение.
`algebra.expr.modeling_substitution` | `linalg.systems.verify_solution` | Проверяют подстановкой в исходные ограничения.
`linalg.rank_nullity.rank` | `linalg.systems.consistency_by_rank` | Критерий совместности сопоставляет два ранга.
`linalg.elimination.free_variables` | `linalg.systems.parameterize_solutions` | Остальные неизвестные выражают через параметры.
`algebra.linear.isolate_unknown` | `linalg.systems.parameterize_solutions` | Остальные неизвестные выражают через параметры.
`linalg.elimination.row_operations` | `linalg.elimination.prove_solution_preservation` | Обратную операцию указывают для каждого преобразования строки.
`linalg.elimination.row_operations` | `linalg.elimination.echelon_form` | Зануление под ведущим элементом выполняется операциями строк.
`linalg.elimination.echelon_form` | `linalg.elimination.reduced_echelon_form` | К ступенчатости добавляют единичные опоры и нули над ними.
`linalg.elimination.pivot_variables` | `linalg.elimination.free_variables` | Свободные столбцы неизвестных остаются после выделения ведущих.
`linalg.rank_nullity.rank` | `linalg.invertibility.full_rank_test` | Проверяют равенство ранга размеру квадратной матрицы.
`linalg.matrices.multiply` | `linalg.invertibility.compute_inverse` | Для проверки нужны оба произведения с кандидатом.
`linalg.matrices.matrix_vector_product` | `linalg.invertibility.solve_by_inverse` | Обратная матрица действует на столбец правой части.
`linalg.matrices.multiply` | `linalg.invertibility.prove_inverse_uniqueness` | Сопоставляют произведения с левой и правой обратными.
`linalg.matrices.multiply` | `linalg.invertibility.prove_product_inverse` | Обратный порядок проверяется произведением до единицы.
`linalg.matrices.dimensions` | `linalg.invertibility.left_and_right_inverses` | Условия для прямоугольных матриц зависят от соотношения размеров.
`linalg.elimination.row_operations` | `linalg.determinants.row_operations` | Для каждой операции отслеживают множитель определителя.
`algebra.absolute_value.interpret` | `linalg.determinants.volume_scaling` | Объём масштабирует модуль определителя.
`linalg.matrices.multiply` | `linalg.determinants.prove_multiplicativity` | Сопоставляют определитель композиции и произведение определителей.
`linalg.determinants.compute` | `linalg.determinants.cramers_rule` | Компоненты решения являются отношениями определителей.
`linalg.vector_spaces.state_axioms` | `linalg.vector_spaces.verify_axioms` | Проверка проходит по аксиомам пространства.
`linalg.vector_spaces.state_axioms` | `linalg.vector_spaces.construct_examples` | Пример должен удовлетворять всем аксиомам.
`linalg.vector_spaces.state_axioms` | `linalg.vector_spaces.axiom_counterexamples` | Для опровержения выделяют нарушенную аксиому и свидетеля.
`logic.counterexample.construct` | `linalg.vector_spaces.axiom_counterexamples` | Для опровержения выделяют нарушенную аксиому и свидетеля.
`linalg.span.linear_combinations` | `linalg.subspaces.criterion` | Замкнутость проверяется для произвольных линейных комбинаций.
`linalg.span.linear_combinations` | `linalg.subspaces.prove_linear_closure` | Доказывают принадлежность комбинации тому же множеству.
`sets.operations.intersection` | `linalg.subspaces.intersection` | Нужно одновременное членство в подпространствах.
`sets.operations.union` | `linalg.subspaces.union` | Проверяют свойства элементов из объединения.
`linalg.subspaces.criterion` | `linalg.subspaces.counterexample` | Достаточно показать конкретное нарушение критерия.
`logic.counterexample.construct` | `linalg.subspaces.counterexample` | Достаточно показать конкретное нарушение критерия.
`linalg.span.linear_combinations` | `linalg.span.membership` | Искомый вектор представляют линейной комбинацией.
`linalg.span.linear_combinations` | `linalg.span.generating_set` | Комбинации должны исчерпывать пространство.
`linalg.span.generating_set` | `linalg.span.reduce_generators` | После удаления элементов порождаемость сохраняется.
`linalg.subspaces.prove_linear_closure` | `linalg.span.prove_minimality` | Всякое содержащее систему подпространство содержит и комбинации.
`linalg.span.linear_combinations` | `linalg.independence.definition` | Независимость исключает нетривиальную нулевую комбинацию.
`linalg.independence.definition` | `linalg.independence.test` | Проверяют условие тривиальности коэффициентов.
`linalg.span.linear_combinations` | `linalg.independence.find_dependence` | Для нулевой комбинации ищут ненулевой набор коэффициентов.
`linalg.span.linear_combinations` | `linalg.independence.express_by_others` | Остальные векторы участвуют с искомыми коэффициентами.
`linalg.independence.definition` | `linalg.independence.prove_independence` | В доказательстве исключают нетривиальное соотношение.
`linalg.independence.definition` | `linalg.independence.geometric_interpretation` | Геометрически интерпретируют существование нетривиальной зависимости.
`linalg.independence.test` | `linalg.bases.verify` | Базис одновременно независим и порождает.
`linalg.span.generating_set` | `linalg.bases.verify` | Базис одновременно независим и порождает.
`linalg.bases.verify` | `linalg.bases.construct` | Результат должен удовлетворять обоим условиям базиса.
`linalg.bases.construct` | `linalg.bases.extend_independent_set` | Расширенная система должна стать базисом.
`linalg.span.reduce_generators` | `linalg.bases.extract_from_generators` | Удаляют избыточные векторы до получения независимой системы.
`linalg.bases.verify` | `linalg.bases.extract_from_generators` | Удаляют избыточные векторы до получения независимой системы.
`sets.finite.count` | `linalg.bases.dimension` | Конечная размерность считает элементы базиса.
`linalg.independence.definition` | `linalg.bases.prove_coordinate_uniqueness` | Две записи после вычитания дают нулевую комбинацию.
`linalg.span.linear_combinations` | `linalg.coordinates.find_in_basis` | Координаты являются коэффициентами разложения.
`linalg.span.linear_combinations` | `linalg.coordinates.reconstruct_vector` | Из коэффициентов собирается линейная комбинация.
`linalg.coordinates.find_in_basis` | `linalg.coordinates.transition_matrix` | Столбцы содержат координаты новых базисных векторов.
`linalg.matrices.matrix_vector_product` | `linalg.coordinates.change_basis` | Матрица перехода действует на координатный столбец.
`linalg.coordinates.reconstruct_vector` | `linalg.coordinates.derive_transition_formula` | Перегруппировывают разложение по двум базисам.
`linalg.coordinates.find_in_basis` | `linalg.coordinates.basis_dependence` | Один вектор получает разные координатные записи.
`linalg.subspaces.sum` | `linalg.direct_sums.test` | Проверяют дополнительное условие на сумму подпространств.
`linalg.subspaces.sum` | `linalg.direct_sums.decompose_vector` | Слагаемые ищут в указанных подпространствах.
`linalg.direct_sums.test` | `linalg.direct_sums.find_complement` | Для дополнения нужна прямая сумма со всем пространством в качестве результата.
`linalg.direct_sums.test` | `linalg.direct_sums.prove_unique_decomposition` | Два разложения сравнивают по условию прямоты.
`linalg.subspaces.intersection` | `linalg.direct_sums.derive_dimension_formula` | Пересечение компенсирует общий вклад слагаемых.
`linalg.subspaces.sum` | `linalg.direct_sums.derive_dimension_formula` | Пересечение компенсирует общий вклад слагаемых.
`linalg.quotient_spaces.cosets` | `linalg.quotient_spaces.construct` | Элементами факторпространства служат классы.
`linalg.quotient_spaces.cosets` | `linalg.quotient_spaces.well_defined_operations` | Результат не должен зависеть от представителя класса.
`linalg.bases.dimension` | `linalg.quotient_spaces.dimension` | Вычисляется разность размерностей.
`linalg.quotient_spaces.cosets` | `linalg.quotient_spaces.canonical_projection` | Вектор отправляется в его класс.
`linalg.dual_spaces.linear_functional` | `linalg.dual_spaces.dual_basis` | Элементы двойственного базиса — функционалы.
`linalg.dual_spaces.linear_functional` | `linalg.dual_spaces.functional_coordinates` | Координаты восстанавливают по значениям функционала.
`linalg.dual_spaces.linear_functional` | `linalg.dual_spaces.annihilator` | Отбирают функционалы, зануляющие подпространство.
`linalg.dual_spaces.linear_functional` | `linalg.dual_spaces.dual_map` | Функционал переносят композицией с отображением.
`linalg.linear_maps.compose` | `linalg.dual_spaces.dual_map` | Функционал переносят композицией с отображением.
`linalg.span.linear_combinations` | `linalg.linear_maps.test_linearity` | Сравнивают образ комбинации и комбинацию образов.
`linalg.coordinates.reconstruct_vector` | `linalg.linear_maps.define_on_basis` | Образы базисных векторов продолжают на линейные комбинации.
`linalg.vectors.add` | `linalg.linear_maps.add` | Выходные векторы складываются поточечно.
`algebra.function_definition.single_valuedness` | `linalg.linear_maps.compose` | Выход первого отображения становится входом второго.
`linalg.linear_maps.test_linearity` | `linalg.linear_maps.nonlinear_counterexample` | Показывают нарушение линейности на конкретном наборе.
`logic.counterexample.construct` | `linalg.linear_maps.nonlinear_counterexample` | Показывают нарушение линейности на конкретном наборе.
`linalg.subspaces.criterion` | `linalg.kernel_image.prove_kernel_subspace` | Линейность сохраняет нулевой образ при комбинациях.
`linalg.linear_maps.test_linearity` | `linalg.kernel_image.prove_kernel_subspace` | Линейность сохраняет нулевой образ при комбинациях.
`linalg.subspaces.criterion` | `linalg.kernel_image.prove_image_subspace` | Комбинацию образов представляют как образ комбинации.
`linalg.linear_maps.test_linearity` | `linalg.kernel_image.prove_image_subspace` | Комбинацию образов представляют как образ комбинации.
`linalg.bases.dimension` | `linalg.rank_nullity.rank` | Ранг равен размерности образа.
`linalg.bases.dimension` | `linalg.rank_nullity.nullity` | Дефект равен размерности ядра.
`linalg.rank_nullity.state_theorem` | `linalg.rank_nullity.apply_theorem` | Подставляют размерности в равенство теоремы.
`linalg.rank_nullity.state_theorem` | `linalg.rank_nullity.prove_theorem` | Доказательство связывает размерности ядра, образа и области.
`linalg.rank_nullity.rank` | `linalg.rank_nullity.product_rank` | Сопоставляются ранги композиции и множителей.
`linalg.span.linear_combinations` | `linalg.fundamental_subspaces.column_space` | Пространство порождено столбцами.
`linalg.span.linear_combinations` | `linalg.fundamental_subspaces.row_space` | Пространство порождено строками.
`linalg.kernel_image.find_kernel` | `linalg.fundamental_subspaces.right_nullspace` | Правое ядро соответствует отображению x ↦ Ax.
`linalg.kernel_image.find_kernel` | `linalg.fundamental_subspaces.left_nullspace` | Левое ядро задаётся нулевым действием слева.
`linalg.rank_nullity.rank` | `linalg.fundamental_subspaces.dimension_relations` | Размерности связаны рангом и дефектами.
`linalg.rank_nullity.nullity` | `linalg.fundamental_subspaces.dimension_relations` | Размерности связаны рангом и дефектами.
`linalg.orthogonality.test` | `linalg.fundamental_subspaces.prove_orthogonality` | Требуется нулевое скалярное произведение соответствующих пар.
`linalg.coordinates.find_in_basis` | `linalg.matrix_representation.matrix_of_map` | Координаты образов базиса образуют столбцы.
`linalg.matrices.matrix_vector_product` | `linalg.matrix_representation.map_from_matrix` | По матрице вычисляют действие на координаты.
`linalg.linear_maps.compose` | `linalg.matrix_representation.derive_composition_rule` | Последовательно преобразуют столбцы образов.
`linalg.matrices.product_by_columns` | `linalg.matrix_representation.derive_composition_rule` | Последовательно преобразуют столбцы образов.
`linalg.coordinates.change_basis` | `linalg.matrix_representation.change_bases` | Меняются координаты входа и выхода.
`linalg.linear_maps.test_linearity` | `linalg.isomorphisms.verify` | Изоморфизм должен быть линейным и взаимно однозначным.
`linalg.kernel_image.injectivity` | `linalg.isomorphisms.verify` | Изоморфизм должен быть линейным и взаимно однозначным.
`linalg.kernel_image.surjectivity` | `linalg.isomorphisms.verify` | Изоморфизм должен быть линейным и взаимно однозначным.
`linalg.isomorphisms.verify` | `linalg.isomorphisms.construct` | Построенное соответствие проверяют на изоморфизм.
`linalg.matrices.multiply` | `linalg.isomorphisms.matrix_similarity` | Условие подобия записывают через матричные произведения.
`algebra.complex.algebraic_form` | `linalg.inner_products.complex_case` | Комплексное произведение требует сопряжения.
`linalg.inner_products.verify_axioms` | `linalg.inner_products.prove_cauchy_schwarz` | Оценка использует положительность и линейность произведения.
`linalg.inner_products.verify_axioms` | `linalg.inner_products.construct_nonstandard` | Нестандартная конструкция обязана пройти проверку аксиом.
`linalg.inner_products.compute` | `linalg.norms.derive_from_inner_product` | Корень из произведения вектора на себя задаёт длину.
`arithmetic.roots.evaluate` | `linalg.norms.derive_from_inner_product` | Корень из произведения вектора на себя задаёт длину.
`linalg.inner_products.compute` | `linalg.orthogonality.test` | Ортогональность проверяется нулём произведения.
`linalg.orthogonality.test` | `linalg.orthogonality.orthogonal_complement` | Требуется ортогональность каждому вектору подпространства.
`linalg.orthogonality.test` | `linalg.orthogonality.prove_pythagorean_theorem` | Смешанные члены исчезают для ортогональных слагаемых.
`linalg.orthogonality.orthogonal_complement` | `linalg.orthogonality.prove_orthogonal_decomposition` | Выделяется часть в ортогональном дополнении.
`linalg.bases.dimension` | `linalg.orthogonality.complement_dimension` | Сравнивают размерности пространства и подпространства.
`linalg.orthogonality.test` | `linalg.orthonormal_bases.verify` | Проверяют нули попарных произведений и единичные нормы.
`linalg.norms.compute` | `linalg.orthonormal_bases.verify` | Проверяют нули попарных произведений и единичные нормы.
`linalg.norms.compute` | `linalg.orthonormal_bases.normalize` | Делят на ненулевую норму.
`linalg.projections.onto_vector` | `linalg.orthonormal_bases.gram_schmidt` | Из очередного вектора вычитают проекции на предыдущие направления.
`linalg.orthogonality.test` | `linalg.orthonormal_bases.prove_gram_schmidt` | Доказывают взаимную ортогональность полученных векторов.
`linalg.inner_products.compute` | `linalg.orthonormal_bases.coordinates` | Коэффициенты получаются скалярными произведениями.
`linalg.inner_products.compute` | `linalg.projections.onto_vector` | Коэффициент вдоль ненулевого направления определяется скалярными произведениями.
`linalg.matrix_representation.matrix_of_map` | `linalg.projections.projection_matrix` | Проекция записывается по образам базиса.
`linalg.orthogonality.test` | `linalg.projections.derive_formula` | Остаток должен быть ортогонален направлению.
`linalg.orthogonality.test` | `linalg.projections.prove_nearest_point` | Сравнение расстояний опирается на ортогональный остаток.
`linalg.least_squares.formulate` | `linalg.least_squares.derive_normal_equations` | Нормальные уравнения выводятся из минимизации нормы остатка.
`linalg.least_squares.formulate` | `linalg.least_squares.solve` | Определяют минимизируемое отклонение.
`linalg.least_squares.formulate` | `linalg.least_squares.uniqueness` | Единственность относится к минимуму задачи.
`linalg.adjoints.definition` | `linalg.adjoints.matrix` | Матричная запись должна удовлетворять определяющему равенству.
`linalg.adjoints.definition` | `linalg.adjoints.prove_properties` | Свойства следуют из определения сопряжённого.
`linalg.adjoints.definition` | `linalg.adjoints.kernel_image_relations` | Ядро сопоставляют образу с помощью сопряжения.
`linalg.dual_spaces.linear_functional` | `linalg.adjoints.riesz_representation` | Функционал представляют произведением с фиксированным вектором.
`linalg.inner_products.compute` | `linalg.adjoints.riesz_representation` | Функционал представляют произведением с фиксированным вектором.
`linalg.eigenvectors.definition` | `linalg.eigenvectors.geometric_direction` | Условие собственного вектора сохраняет прямую.
`linalg.eigenvectors.definition` | `linalg.eigenvectors.verify` | Проверяют ненулевой вектор и равенство образа кратному вектору.
`linalg.kernel_image.find_kernel` | `linalg.eigenvectors.eigenspaces` | Собственное пространство есть ядро сдвинутого оператора.
`linalg.eigenvectors.definition` | `linalg.eigenvectors.derive_characteristic_equation` | Нетривиальное ядро сдвига требует нулевого определителя.
`linalg.determinants.prove_invertibility_criterion` | `linalg.eigenvectors.derive_characteristic_equation` | Нетривиальное ядро сдвига требует нулевого определителя.
`linalg.independence.definition` | `linalg.eigenvectors.prove_independence_distinct_eigenvalues` | Используют действие оператора на предполагаемую нулевую комбинацию.
`linalg.eigenvectors.definition` | `linalg.eigenvectors.prove_independence_distinct_eigenvalues` | Используют действие оператора на предполагаемую нулевую комбинацию.
`linalg.determinants.compute` | `linalg.characteristic_polynomial.compute` | Вычисляют определитель матрицы с параметром.
`algebra.poly_eq.integer_roots_multiplicity` | `linalg.characteristic_polynomial.algebraic_multiplicity` | Кратность значения есть кратность корня характеристического многочлена.
`linalg.bases.dimension` | `linalg.characteristic_polynomial.geometric_multiplicity` | Измеряют размерность собственного пространства.
`linalg.invariant_subspaces.verify` | `linalg.invariant_subspaces.construct` | Образ построенного подпространства должен лежать в нём.
`linalg.invariant_subspaces.verify` | `linalg.invariant_subspaces.restrict_operator` | Для ограничения как эндоморфизма требуется инвариантность.
`linalg.span.linear_combinations` | `linalg.invariant_subspaces.cyclic_subspace` | Берут оболочку последовательных образов.
`linalg.linear_maps.compose` | `linalg.invariant_subspaces.commuting_operators` | Сравнивают два порядка композиции.
`linalg.linear_maps.compose` | `linalg.operator_polynomials.evaluate` | Степени оператора задаются повторной композицией.
`linalg.operator_polynomials.evaluate` | `linalg.operator_polynomials.annihilating_polynomial` | Значение многочлена должно быть нулевым оператором.
`linalg.operator_polynomials.annihilating_polynomial` | `linalg.operator_polynomials.minimal_polynomial` | Ищется нормированный аннулирующий многочлен наименьшей степени.
`linalg.operator_polynomials.evaluate` | `linalg.operator_polynomials.cayley_hamilton` | Характеристический многочлен вычисляют на операторе.
`linalg.bases.verify` | `linalg.diagonalization.eigenbasis` | Базис должен состоять из собственных векторов.
`linalg.eigenvectors.verify` | `linalg.diagonalization.eigenbasis` | Базис должен состоять из собственных векторов.
`linalg.special_matrices.diagonal` | `linalg.diagonalization.diagonal_representation` | Диагональное представление имеет нули вне диагонали.
`linalg.diagonalization.diagonal_representation` | `linalg.diagonalization.matrix_powers` | Возводят в степень диагональную часть и возвращают базис.
`linalg.eigenvectors.definition` | `linalg.diagonalization.prove_criterion` | Доказывают равносильность существованию собственного базиса.
`linalg.diagonalization.test` | `linalg.diagonalization.counterexample` | Пример проверяют на невозможность диагонализации.
`logic.counterexample.construct` | `linalg.diagonalization.counterexample` | Пример проверяют на невозможность диагонализации.
`linalg.jordan_form.generalized_eigenvectors` | `linalg.jordan_form.chains` | Цепь связывает обобщённые собственные векторы последовательными образами.
`linalg.jordan_form.chains` | `linalg.jordan_form.jordan_basis` | Базис собирают из жордановых цепей.
`linalg.adjoints.definition` | `linalg.spectral_theorem.test_self_adjointness` | Сравнивают оператор с его сопряжённым.
`linalg.adjoints.definition` | `linalg.spectral_theorem.test_normality` | Сравнивают произведения с сопряжённым в двух порядках.
`linalg.spectral_theorem.test_self_adjointness` | `linalg.spectral_theorem.prove_real_spectrum` | Равенство с сопряжённым применяют к собственному вектору.
`linalg.eigenvectors.definition` | `linalg.spectral_theorem.prove_real_spectrum` | Равенство с сопряжённым применяют к собственному вектору.
`linalg.spectral_theorem.test_normality` | `linalg.spectral_theorem.prove_eigenspace_orthogonality` | Нормальность используют для зануления произведений.
`linalg.orthogonality.test` | `linalg.spectral_theorem.prove_eigenspace_orthogonality` | Нормальность используют для зануления произведений.
`linalg.spectral_theorem.test_self_adjointness` | `linalg.spectral_theorem.prove_real_case` | Доказывают разложение при самосопряжённости.
`linalg.inner_products.compute` | `linalg.isometries.inner_product_preservation` | Сравнивают произведения до и после отображения.
`linalg.isometries.inner_product_preservation` | `linalg.isometries.construct_orthogonal` | Проверяют сохранение евклидова произведения.
`linalg.isometries.inner_product_preservation` | `linalg.isometries.construct_unitary` | Сохраняется эрмитово произведение.
`linalg.inner_products.complex_case` | `linalg.isometries.construct_unitary` | Сохраняется эрмитово произведение.
`linalg.norms.derive_from_inner_product` | `linalg.isometries.prove_norm_preservation` | Сохранение нормы выводят из сохранения произведения вектора на себя.
`linalg.isometries.inner_product_preservation` | `linalg.isometries.prove_norm_preservation` | Сохранение нормы выводят из сохранения произведения вектора на себя.
`linalg.eigenvectors.definition` | `linalg.isometries.unitary_eigenvalues` | Модуль собственного значения ограничен сохранением длины.
`linalg.isometries.inner_product_preservation` | `linalg.isometries.unitary_eigenvalues` | Модуль собственного значения ограничен сохранением длины.
`linalg.linear_maps.test_linearity` | `linalg.bilinear_forms.test_bilinearity` | Линейность проверяют по каждому аргументу.
`linalg.coordinates.transition_matrix` | `linalg.bilinear_forms.change_basis` | Координатный переход применяют к обоим аргументам.
`linalg.rank_nullity.rank` | `linalg.bilinear_forms.rank` | Вычисляют ранг матрицы формы.
`linalg.determinants.compute` | `linalg.quadratic_forms.sylvester_criterion` | Знаки определяют по главным минорам.
`linalg.special_matrices.triangular` | `linalg.factorization.lu` | Проверяют нижнюю и верхнюю треугольные части.
`linalg.special_matrices.permutation` | `linalg.factorization.plu` | Нужны перестановка строк и треугольные множители.
`linalg.special_matrices.triangular` | `linalg.factorization.plu` | Нужны перестановка строк и треугольные множители.
`linalg.fundamental_subspaces.column_space` | `linalg.factorization.column_row` | Выбирают базисные столбцы для представления остальных.
`linalg.elimination.row_operations` | `linalg.factorization.prove_elimination_relation` | Последовательность исключений кодируют матрицами операций.
`linalg.orthonormal_bases.verify` | `linalg.qr.construct` | Столбцы Q ортонормированы, R треугольна.
`linalg.special_matrices.triangular` | `linalg.qr.construct` | Столбцы Q ортонормированы, R треугольна.
`linalg.orthonormal_bases.verify` | `linalg.qr.verify` | Проверяют свойства множителей и их произведение.
`linalg.special_matrices.triangular` | `linalg.qr.verify` | Проверяют свойства множителей и их произведение.
`linalg.matrices.multiply` | `linalg.qr.verify` | Проверяют свойства множителей и их произведение.
`linalg.orthonormal_bases.gram_schmidt` | `linalg.qr.derive_by_orthogonalization` | Ортогонализация порождает столбцы Q и коэффициенты R.
`linalg.special_matrices.triangular` | `linalg.cholesky.factorize` | Искомый множитель треугольный.
`linalg.elimination.back_substitution` | `linalg.cholesky.solve_system` | После прямого хода решают верхнетреугольную систему.
`linalg.svd.singular_values` | `linalg.svd.construct` | Диагональ задают сингулярные значения, базисы — сингулярные векторы.
`linalg.svd.singular_vectors` | `linalg.svd.construct` | Диагональ задают сингулярные значения, базисы — сингулярные векторы.
`linalg.svd.singular_values` | `linalg.svd.geometric_interpretation` | Значения определяют растяжения по направлениям.
`linalg.spectral_theorem.apply` | `linalg.svd.derive_from_spectral_theorem` | Спектральное разложение применяют к сопряжённому произведению.
`linalg.matrices.multiply` | `linalg.pseudoinverse.moore_penrose_conditions` | Проверяют тождества матричных произведений.
`linalg.norms.compute` | `linalg.pseudoinverse.minimum_norm_solution` | Сравнивается норма допустимых решений.
`linalg.matrices.matrix_vector_product` | `linalg.iterative_methods.residual_control` | Сопоставляют Ax с правой частью.
`linalg.matrices.multiply` | `linalg.dynamics.state_by_matrix_powers` | Степень матрицы действует на начальное состояние.
`linalg.matrices.matrix_vector_product` | `linalg.dynamics.state_by_matrix_powers` | Степень матрицы действует на начальное состояние.
`linalg.kernel_image.find_kernel` | `linalg.graphs.incidence_kernel` | Исследуются векторы, переходящие в ноль.
`skill.prob.axioms.probability_frequency.state_probability_axioms` | `linalg.stochastic_matrices.verify` | Каждая строка или столбец должна задавать дискретный закон.
`linalg.matrices.matrix_vector_product` | `linalg.stochastic_matrices.stationary_vector` | Стационарность проверяют равенством образа исходному вектору.
`linalg.svd.singular_vectors` | `linalg.data_matrix.principal_directions_by_svd` | Главные направления берут из сингулярных векторов.
`linalg.svd.low_rank_approximation` | `linalg.data_matrix.low_rank_reconstruction` | Данные восстанавливают по оставленным компонентам.
`linalg.linear_maps.test_linearity` | `linalg.multilinear_maps.verify` | Линейность проверяют отдельно по каждому аргументу.
`linalg.multilinear_maps.verify` | `linalg.multilinear_maps.determinant_as_alternating_form` | Определитель линеен по каждому столбцу и меняет знак при перестановке.
`linalg.multilinear_maps.skew_symmetry` | `linalg.multilinear_maps.determinant_as_alternating_form` | Определитель линеен по каждому столбцу и меняет знак при перестановке.
`linalg.tensor_products.simple_tensors` | `linalg.tensor_products.product_basis` | Базисные элементы образуют простыми тензорами.
`linalg.bases.dimension` | `linalg.tensor_products.dimension` | Перемножают размерности сомножителей.
`linalg.exterior_algebra.wedge_product` | `linalg.exterior_algebra.exterior_power_basis` | Базис составляют из внешних произведений.

## После прохода

789 рёбер, 741 связанных. Размеры слабых компонент (размер × число): 623 × 1, 6 × 2, 5 × 4, 4 × 4, 3 × 10, 2 × 20, 1 × 710. Циклов и дублей нет. Транзитивных рёбер: 0.

Категория / тема | Навыки | Внутри | Вход извне | Выход наружу | Связаны | Изолированы | %
---|---:|---:|---:|---:|---:|---:|---:
**Арифметика** | 72 | 27 | 4 | 41 | 38 | 34 | 52.8
**Алгебра** | 104 | 46 | 9 | 28 | 63 | 41 | 60.6
**Геометрия** | 107 | 101 | 28 | 2 | 98 | 9 | 91.6
**Множества** | 43 | 14 | 1 | 37 | 21 | 22 | 48.8
**Логика** | 61 | 13 | 0 | 8 | 23 | 38 | 37.7
**Комбинаторика** | 75 | 60 | 21 | 6 | 73 | 2 | 97.3
**Дискретная математика** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Теория графов** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Теория чисел** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Линейная алгебра** | 293 | 215 | 24 | 9 | 234 | 59 | 79.9
**Математический анализ** | 497 | 0 | 4 | 5 | 7 | 490 | 1.4
**Теория вероятностей** | 199 | 176 | 46 | 1 | 184 | 15 | 92.5
**Статистика** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Дифференциальные уравнения** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Абстрактная алгебра** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Топология** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Численные методы** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Оптимизация** | 0 | 0 | 0 | 0 | 0 | 0 | —
