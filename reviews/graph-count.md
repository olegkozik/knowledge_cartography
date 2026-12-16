# Комбинаторика и конечные модели

16.12.2026 · Предметное ревью ИИ. Статус candidate. Стрелка от предпосылки к цели. Проверяется конкретное действие в критерии, не владение всей темой.

Каждая строка относится к действию, указанному в критерии. Правила суммы и произведения отвечают разным разбиениям результата. Пустое слово одно, а выбор сверх запаса невозможен. Нулевые случаи проверяются отдельно. Вспомогательный приём — дерево вариантов для аудита ветвления. Альтернативы для мультимножества — маркировка и последовательный выбор позиций. Сходство треугольника Паскаля с рекурсией разбиений не задаёт порядка обучения.


## Только при условии (вне JSON)

- `skill.comb.permutations.multiset_permutations.label_objects` → `skill.comb.permutations.multiset_permutations.class_size` — При доказательстве через разметку одинаковых экземпляров.
- `skill.comb.inclusion.two_three_sets.compute_union_cardinality` → `skill.comb.combinations.multiset_selection.upper_bounds` — Если вычитают объединение нарушений запаса.
- `skill.comb.rules.sum_rule.sum_disjoint_case_counts` → `skill.comb.partitions.block_partitions.build_partition_recurrence` — Если рекурсию выводят подсчётом по классам.
- `skill.comb.combinations.unordered_selection.compute_binomial_coefficient` → `skill.prob.count.combinatorial_probability.count_event_outcomes` — Если событие задаёт неупорядоченную выборку без возвращения.
- `skill.comb.rules.uniform_multiplicity.determine_representation_count` → `skill.prob.count.equiprobable_model.reject_unequal_aggregation` — Если агрегаты сравнивают по числу равновесных микросостояний.
- `skill.comb.rules.product_rule.multiply_stage_counts` → `skill.prob.count.combinatorial_probability.count_event_outcomes` — При последовательном выборе с постоянными числами продолжений.
- `skill.comb.inclusion.two_three_sets.compute_union_cardinality` → `skill.prob.axioms.addition_complement.apply_inclusion_exclusion` — При переносе доказательства от конечной равномерной меры.
- `skill.comb.combinations.properties.relate_adjacent_coefficients` → `skill.comb.combinations.properties.analyze_coefficient_sequence` — При выводе максимума по отношению соседних коэффициентов.

## Новые прямые кандидаты

От | К | Зачем нужно исходное действие
---|---|---
`sets.operations.intersection` | `skill.comb.inclusion.two_three_sets.identify_intersections` | Для поправки нужны общие элементы и мощности соответствующих классов.
`sets.finite.count` | `skill.comb.inclusion.two_three_sets.identify_intersections` | Для поправки нужны общие элементы и мощности соответствующих классов.
`skill.comb.inclusion.two_three_sets.identify_intersections` | `skill.comb.inclusion.two_three_sets.compute_union_cardinality` | Знаки назначаются мощностям пересечений по числу участвующих множеств.
`skill.comb.inclusion.partition_choice.detect_overlap` | `skill.comb.inclusion.two_three_sets.verify_multiplicity` | Знак поправки объясняется числом повторных учётов одного элемента.
`sets.operations.intersection` | `skill.comb.inclusion.partition_choice.detect_overlap` | Повтор возникает у результата, принадлежащего обоим случаям.
`skill.comb.inclusion.partition_choice.detect_overlap` | `skill.comb.inclusion.partition_choice.choose_counting_partition` | Выбор схемы зависит от наличия пересечения.
`skill.comb.inclusion.partition_choice.detect_overlap` | `skill.comb.inclusion.partition_choice.check_partition_coverage` | Проверка кратности должна обнаруживать повтор.
`skill.comb.rules.sum_rule.identify_disjoint_cases` | `skill.comb.rules.sum_rule.sum_disjoint_case_counts` | Складывать мощности можно после выделения непересекающихся альтернатив.
`arithmetic.add_sub.meaning_inverse` | `skill.comb.rules.sum_rule.sum_disjoint_case_counts` | Складывать мощности можно после выделения непересекающихся альтернатив.
`logic.cases.partition` | `skill.comb.rules.sum_rule.identify_disjoint_cases` | Нужны полнота случаев и невозможность одновременного попадания.
`skill.comb.rules.product_rule.count_stage_options` | `skill.comb.rules.product_rule.check_uniform_continuations` | Сравниваются числа продолжений у разных префиксов.
`skill.comb.rules.sum_rule.identify_disjoint_cases` | `skill.comb.rules.product_rule.distinguish_sum_and_product` | Выбор правила требует отличать разные результаты от шагов одного.
`skill.comb.rules.product_rule.identify_sequential_stages` | `skill.comb.rules.product_rule.distinguish_sum_and_product` | Выбор правила требует отличать разные результаты от шагов одного.
`skill.comb.rules.product_rule.identify_sequential_stages` | `skill.comb.rules.product_rule.count_stage_options` | Доступность варианта определяется предыдущими этапами.
`skill.comb.rules.product_rule.count_stage_options` | `skill.comb.rules.product_rule.multiply_stage_counts` | Множители считают варианты очередного шага.
`arithmetic.mul_div.meaning_inverse` | `skill.comb.rules.product_rule.multiply_stage_counts` | Множители считают варианты очередного шага.
`skill.comb.rules.product_rule.identify_sequential_stages` | `skill.comb.rules.product_rule.verify_unique_encoding` | Проверяются прямое и обратное восстановления последовательности.
`sets.finite.count` | `skill.comb.rules.uniform_multiplicity.construct_representations` | Мощность считают на уровне представлений с учётом их различия.
`skill.comb.rules.uniform_multiplicity.construct_representations` | `skill.comb.rules.uniform_multiplicity.determine_representation_count` | Кратность есть число прообразов результата.
`skill.comb.rules.uniform_multiplicity.determine_representation_count` | `skill.comb.rules.uniform_multiplicity.divide_by_multiplicity` | Делитель равен общему размеру слоя отображения.
`arithmetic.mul_div.meaning_inverse` | `skill.comb.rules.uniform_multiplicity.divide_by_multiplicity` | Делитель равен общему размеру слоя отображения.
`skill.comb.rules.uniform_multiplicity.determine_representation_count` | `skill.comb.rules.uniform_multiplicity.handle_variable_multiplicity` | Сначала выявляют слои разного размера.
`skill.comb.permutations.arrangements.distinguish_ordered_outcomes` | `skill.comb.permutations.factorial_permutations.model_adjacent_block` | Порядок внутри блока меняет итоговую последовательность.
`skill.comb.permutations.arrangements.distinguish_ordered_outcomes` | `skill.comb.permutations.factorial_permutations.count_full_permutations` | Полная перестановка различается по позициям.
`skill.comb.permutations.factorial_permutations.count_full_permutations` | `skill.comb.permutations.factorial_permutations.model_fixed_positions` | После фиксации переставляются только свободные объекты.
`skill.comb.permutations.arrangements.distinguish_ordered_outcomes` | `skill.comb.permutations.factorial_permutations.model_relative_order` | Сравниваются порядки выделенной подпоследовательности.
`skill.comb.rules.product_rule.count_stage_options` | `skill.comb.permutations.arrangements.count_restricted_without_replacement` | На каждой позиции исключают уже выбранные элементы и учитывают их место.
`skill.comb.permutations.arrangements.distinguish_ordered_outcomes` | `skill.comb.permutations.arrangements.count_restricted_without_replacement` | На каждой позиции исключают уже выбранные элементы и учитывают их место.
`skill.comb.permutations.arrangements.distinguish_ordered_outcomes` | `skill.comb.permutations.arrangements.count_empty_selection` | Кортеж длины ноль остаётся одним результатом.
`sets.cartesian.tuples` | `skill.comb.permutations.arrangements.distinguish_ordered_outcomes` | Для сравнения важны компоненты на одинаковых местах.
`skill.comb.permutations.arrangements.distinguish_ordered_outcomes` | `skill.comb.permutations.arrangements.count_with_replacement` | Для свободных повторений число слов длины k равно n в степени k.
`arithmetic.powers.evaluate` | `skill.comb.permutations.arrangements.count_with_replacement` | Для свободных повторений число слов длины k равно n в степени k.
`skill.comb.permutations.arrangements.distinguish_ordered_outcomes` | `skill.comb.permutations.arrangements.count_without_replacement` | Учитывают k различных упорядоченных позиций.
`skill.comb.permutations.arrangements.distinguish_ordered_outcomes` | `skill.comb.permutations.arrangements.count_restricted_with_replacement` | Позиционное ограничение проверяется на упорядоченной записи.
`arithmetic.add_sub.meaning_inverse` | `skill.comb.permutations.multiset_permutations.multiplicities` | Сумма размеров групп должна дать длину слова.
`skill.comb.permutations.multiset_permutations.multiplicities` | `skill.comb.permutations.multiset_permutations.label_objects` | Число меток каждого типа равно его кратности.
`skill.comb.permutations.multiset_permutations.multiplicities` | `skill.comb.permutations.multiset_permutations.class_size` | Обе схемы сохраняют размер каждой группы.
`skill.comb.permutations.multiset_permutations.multiplicities` | `skill.comb.permutations.multiset_permutations.compute` | В знаменателе стоят факториалы заданных кратностей.
`skill.comb.permutations.multiset_permutations.multiplicities` | `skill.comb.permutations.multiset_permutations.constraints` | Каждая ветвь должна сохранить запас по типам.
`sets.finite.count` | `skill.comb.combinations.unordered_selection.recognize_unordered_selection` | Выбор описывает подмножество фиксированной мощности.
`skill.comb.combinations.unordered_selection.recognize_unordered_selection` | `skill.comb.combinations.unordered_selection.handle_required_forbidden_elements` | После фиксации пересчитывают объём и размер неупорядоченного выбора.
`skill.comb.combinations.unordered_selection.recognize_unordered_selection` | `skill.comb.combinations.unordered_selection.model_composition_constraints` | Для каждой группы нужны свои параметры сочетания.
`skill.comb.rules.uniform_multiplicity.divide_by_multiplicity` | `skill.comb.combinations.unordered_selection.justify_combination_formula` | Упорядоченные выборки делятся на k! порядков одного подмножества.
`skill.comb.permutations.arrangements.count_without_replacement` | `skill.comb.combinations.unordered_selection.justify_combination_formula` | Упорядоченные выборки делятся на k! порядков одного подмножества.
`skill.comb.permutations.factorial_permutations.count_full_permutations` | `skill.comb.combinations.unordered_selection.justify_combination_formula` | Упорядоченные выборки делятся на k! порядков одного подмножества.
`skill.comb.combinations.unordered_selection.recognize_unordered_selection` | `skill.comb.combinations.unordered_selection.check_selection_parameters` | Сравнивают требуемую мощность с размером исходного множества.
`skill.comb.combinations.unordered_selection.recognize_unordered_selection` | `skill.comb.combinations.properties.apply_binomial_symmetry` | Симметрия меняет выбранные элементы на оставшиеся.
`skill.comb.combinations.unordered_selection.check_selection_parameters` | `skill.comb.combinations.properties.evaluate_boundary_cases` | За пределами допустимых параметров используется нулевая договорённость.
`skill.comb.combinations.properties.recognize_pascal_identity` | `skill.comb.combinations.properties.apply_pascal_identity` | Надо сопоставить индексы с двумя слагаемыми рекурсии.
`skill.comb.combinations.unordered_selection.recognize_unordered_selection` | `skill.comb.combinations.properties.apply_marked_element_identity` | Считают подмножества с отмеченным элементом.
`skill.comb.combinations.multiset_selection.recognize_model` | `skill.comb.combinations.multiset_selection.encode_decode` | Разделители отделяют кратности типов, звёзды задают суммарный объём.
`skill.comb.combinations.multiset_selection.recognize_model` | `skill.comb.combinations.multiset_selection.empty_groups` | Вырождение зависит от числа типов и объёма выбора.
`skill.comb.combinations.multiset_selection.recognize_model` | `skill.comb.combinations.multiset_selection.lower_bounds` | Вычитают обязательные экземпляры из исходного объёма.
`skill.comb.combinations.multiset_selection.recognize_model` | `skill.comb.combinations.multiset_selection.upper_bounds` | Запас ограничивает каждую компоненту вектора кратностей.
`sets.cartesian.tuples` | `skill.comb.combinations.multiset_selection.nondecreasing` | Восстановление последовательности зависит от порядка компонент.
`algebra.expand.distributive_expansion` | `skill.comb.binomial.expansion.model_factor_selection` | Раскрытие произведения даёт по одному выбору из каждой скобки.
`arithmetic.powers.evaluate` | `skill.comb.binomial.expansion.derive_general_term` | Выбирают k позиций второго члена и записывают степени k и n−k.
`skill.comb.combinations.unordered_selection.recognize_unordered_selection` | `skill.comb.binomial.expansion.derive_general_term` | Выбирают k позиций второго члена и записывают степени k и n−k.
`skill.comb.binomial.expansion.derive_general_term` | `skill.comb.binomial.expansion.extract_coefficient` | Коэффициент извлекается при индексе, дающем нужную степень.
`skill.comb.binomial.expansion.derive_general_term` | `skill.comb.binomial.expansion.expand_binomial` | Члены перечисляются по всем допустимым индексам.
`skill.comb.binomial.expansion.derive_general_term` | `skill.comb.binomial.binomial_sums.recognize_binomial_sum` | Подстановка заменяет степени в общем члене разложения.
`skill.comb.binomial.binomial_sums.recognize_binomial_sum` | `skill.comb.binomial.binomial_sums.choose_substitution` | Знак подстановки определяет знак нечётных членов.
`algebra.sigma.indexing` | `skill.comb.binomial.binomial_sums.compute_weighted_sum` | Вес привязан к индексу суммы.
`algebra.sigma.indexing` | `skill.comb.binomial.binomial_sums.apply_vandermonde` | Индексы двух выборов связаны суммой, невозможные члены зануляются.
`skill.comb.combinations.properties.evaluate_boundary_cases` | `skill.comb.binomial.binomial_sums.apply_vandermonde` | Индексы двух выборов связаны суммой, невозможные члены зануляются.
`skill.comb.existence.pigeonhole.objects` | `skill.comb.existence.pigeonhole.classify` | Для отображения нужны объекты и множество ящиков.
`skill.comb.existence.pigeonhole.classify` | `skill.comb.existence.pigeonhole.bound` | Долю n/k округляют в нужную сторону для целого размера класса.
`arithmetic.round.floor_ceiling` | `skill.comb.existence.pigeonhole.bound` | Долю n/k округляют в нужную сторону для целого размера класса.
`skill.comb.existence.pigeonhole.bound` | `skill.comb.existence.pigeonhole.threshold` | Порог находят из гарантированного размера класса.
`skill.comb.existence.pigeonhole.classify` | `skill.comb.existence.pigeonhole.interpret` | Вывод о совпадении относится к выбранному распределению.
`sets.finite.count` | `skill.comb.proofs.double_counting.interpret_sides` | Обе стороны получают смысл числа элементов.
`skill.comb.proofs.double_counting.interpret_sides` | `skill.comb.proofs.double_counting.model` | Общий класс или биекция должны реализовать обе мощности.
`sets.finite.count` | `skill.comb.proofs.double_counting.direct_count` | Считается мощность конечного класса.
`skill.comb.rules.sum_rule.identify_disjoint_cases` | `skill.comb.proofs.double_counting.partition` | Случаи должны дать разбиение общего класса.
`skill.comb.rules.uniform_multiplicity.construct_representations` | `skill.comb.proofs.double_counting.verify` | Проверяют, какие представления соответствуют одному результату.
`skill.comb.proofs.double_counting.interpret_sides` | `skill.comb.proofs.double_counting.parameters` | Веса и границы связываются с размерами конечных классов.
`sets.finite.count` | `skill.comb.partitions.block_partitions.identify_block_labels` | Профиль задаёт мощности блоков.
`skill.comb.partitions.block_partitions.identify_block_labels` | `skill.comb.partitions.block_partitions.count_fixed_block_sizes` | От различимости блоков зависит делитель за их перестановку.
`skill.comb.partitions.block_partitions.identify_block_labels` | `skill.comb.partitions.block_partitions.build_partition_recurrence` | При добавлении элемента различают новый и существующий блоки.
`skill.comb.rules.sum_rule.identify_disjoint_cases` | `skill.comb.partitions.block_partitions.build_partition_recurrence` | При добавлении элемента различают новый и существующий блоки.
`skill.comb.partitions.block_partitions.identify_block_labels` | `skill.comb.partitions.block_partitions.handle_partition_boundaries` | Начальные значения определяются допустимостью числа и размеров блоков.
`skill.comb.rules.product_rule.multiply_stage_counts` | `sets.powerset.count` | Для каждого элемента два выбора, перемножаем их по всем элементам.

## После прохода

333 рёбер, 323 связанных. Размеры слабых компонент (размер × число): 261 × 1, 8 × 1, 6 × 2, 5 × 2, 4 × 2, 3 × 4, 2 × 6, 1 × 1128. Циклов и дублей нет. Транзитивных рёбер: 0.

Категория / тема | Навыки | Внутри | Вход извне | Выход наружу | Связаны | Изолированы | %
---|---:|---:|---:|---:|---:|---:|---:
**Арифметика** | 72 | 27 | 4 | 33 | 38 | 34 | 52.8
**Алгебра** | 104 | 46 | 9 | 16 | 59 | 45 | 56.7
**Геометрия** | 107 | 101 | 29 | 0 | 98 | 9 | 91.6
**Множества** | 43 | 14 | 1 | 10 | 19 | 24 | 44.2
**Логика** | 61 | 13 | 0 | 2 | 21 | 40 | 34.4
**Комбинаторика** | 75 | 60 | 21 | 1 | 72 | 3 | 96.0
**Дискретная математика** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Теория графов** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Теория чисел** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Линейная алгебра** | 293 | 0 | 2 | 10 | 11 | 282 | 3.8
**Математический анализ** | 497 | 0 | 4 | 0 | 3 | 494 | 0.6
**Теория вероятностей** | 199 | 0 | 2 | 0 | 2 | 197 | 1.0
**Статистика** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Дифференциальные уравнения** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Абстрактная алгебра** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Топология** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Численные методы** | 0 | 0 | 0 | 0 | 0 | 0 | —
**Оптимизация** | 0 | 0 | 0 | 0 | 0 | 0 | —
