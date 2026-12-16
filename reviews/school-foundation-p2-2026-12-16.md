# P2 — граф школьных предпосылок

16.12.2026. Снимок перед правками: [333b202](https://github.com/olegkozik/knowledge_cartography/blob/333b2023b1f1f91a74444e2e0ece6cf19303a733/data/skill-map-v2.json). Содержательное ревью ИИ, не независимая валидация. Все рёбра остаются кандидатами, а не правилами допуска к обучению. Направление: target_id — сложное действие; prerequisite_id — возможная предпосылка. Прямая связь означает зависимость, обусловленную действующим критерием навыка, а не доказанную психологическую необходимость. Не начислять оценки по графу, не считать неизвестность пробелом.

Существующий формат skill-map-v2 (три поля ребра) не меняется: в рабочий граф добавлены только прямые кандидаты; условные методические зависимости с явным условием хранятся ниже как предметное ревью, **не как машинно исполняемые ограничения**. Их программное представление и использование в LS требуют отдельного согласования контракта; существующий граф категорий/тем learning-dependencies.json не изменён. Внешние ориентиры: [пилот Imaginesis по дробям](imaginesis-fractions-draft.json), [исходный CSV](../external/imaginesis/2026-10-18/data/prerequisites.csv), [P1](school-foundation-p1-2026-12-16.md). Полная построчная внешняя сверка не выполнена; обоснования ниже — по критериям KC, не массовый импорт рёбер.

## Прямые кандидаты (101)

| Целевой навык | Предпосылка | Обоснование |
|---|---|---|
| `arithmetic.fractions.equivalence` — Применять основное свойство дроби | `arithmetic.fractions.meaning` — Интерпретировать обыкновенную дробь | Равенство дробей опирается на смысл дроби как числа. |
| `arithmetic.fractions.simplify` — Сокращать обыкновенные дроби | `arithmetic.fractions.equivalence` — Применять основное свойство дроби | Сокращение сохраняет значение по основному свойству. |
| `arithmetic.fractions.common_denominator` — Приводить дроби к общему знаменателю | `arithmetic.fractions.equivalence` — Применять основное свойство дроби | Расширение каждой дроби должно сохранять её значение. |
| `arithmetic.fractions.add_sub_same` — Складывать и вычитать дроби с одинаковыми знаменателями | `arithmetic.fractions.meaning` — Интерпретировать обыкновенную дробь | Общий знаменатель задаёт одинаковые доли. |
| `arithmetic.fractions.add_sub_unlike` — Складывать и вычитать дроби с разными знаменателями | `arithmetic.fractions.common_denominator` — Приводить дроби к общему знаменателю | Текущий критерий явно требует общего знаменателя. |
| `arithmetic.fractions.add_sub_unlike` — Складывать и вычитать дроби с разными знаменателями | `arithmetic.fractions.add_sub_same` — Складывать и вычитать дроби с одинаковыми знаменателями | После приведения выполняется действие над числителями. |
| `arithmetic.fractions.divide` — Делить обыкновенные дроби | `arithmetic.fractions.reciprocal` — Находить обратное число | Критерий требует заменить деление умножением на обратное. |
| `arithmetic.fractions.divide` — Делить обыкновенные дроби | `arithmetic.fractions.multiply` — Умножать обыкновенные дроби | Выполняется умножение на обратную дробь. |
| `arithmetic.fractions.part_of_quantity` — Находить дробь от величины | `arithmetic.fractions.multiply` — Умножать обыкновенные дроби | Вычисление rQ. |
| `arithmetic.fractions.whole_from_part` — Восстанавливать целое по известной части | `arithmetic.fractions.divide` — Делить обыкновенные дроби | Вычисление P/r для ненулевой доли. |
| `arithmetic.divisibility.euclidean_algorithm` — Выполнять алгоритм Евклида | `arithmetic.divisibility.division_remainder` — Выполнять деление с остатком | Каждый шаг алгоритма есть деление с остатком. |
| `arithmetic.powers.zero_negative` — Вычислять степени с нулевым и отрицательным показателями | `arithmetic.powers.evaluate` — Вычислять степени с натуральным показателем | Обратная степень строится из натуральной степени. |
| `arithmetic.powers.zero_negative` — Вычислять степени с нулевым и отрицательным показателями | `arithmetic.fractions.reciprocal` — Находить обратное число | Отрицательный показатель требует обратной величины. |
| `arithmetic.powers.product_quotient` — Преобразовывать произведения и частные степеней | `arithmetic.powers.evaluate` — Вычислять степени с натуральным показателем | Законы степеней применяются к степенным выражениям. |
| `arithmetic.powers.power_power` — Преобразовывать степень степени и степень произведения | `arithmetic.powers.evaluate` — Вычислять степени с натуральным показателем | Степень степени требует интерпретации основания и показателя. |
| `arithmetic.powers.rational_exponents` — Преобразовывать рациональные степени и корни | `arithmetic.roots.evaluate` — Вычислять корни целой положительной степени | Дробный показатель связан с корнем. |
| `arithmetic.powers.rational_exponents` — Преобразовывать рациональные степени и корни | `arithmetic.powers.zero_negative` — Вычислять степени с нулевым и отрицательным показателями | Текущий критерий включает отрицательный рациональный показатель. |
| `arithmetic.roots.root_square` — Различать корень квадрата и квадрат корня | `arithmetic.roots.evaluate` — Вычислять корни целой положительной степени | Нужно различать главный корень и решения уравнения. |
| `arithmetic.roots.root_square` — Различать корень квадрата и квадрат корня | `algebra.absolute_value.interpret` — Интерпретировать и вычислять абсолютную величину числа | Критерий требует учитывать модуль действительного числа. |
| `arithmetic.decimals.convert` — Переходить между конечной десятичной и обыкновенной дробью | `arithmetic.natural.place_value` — Читать позиционную запись, раскладывать число по разрядам | Конечная десятичная запись основана на разрядах. |
| `arithmetic.decimals.add_sub` — Складывать и вычитать десятичные дроби | `arithmetic.natural.place_value` — Читать позиционную запись, раскладывать число по разрядам | Согласование разрядов входит в критерий. |
| `arithmetic.decimals.multiply` — Умножать десятичные дроби | `arithmetic.natural.place_value` — Читать позиционную запись, раскладывать число по разрядам | Положение десятичного разделителя зависит от разрядов. |
| `arithmetic.decimals.divide` — Делить десятичные дроби | `arithmetic.natural.place_value` — Читать позиционную запись, раскладывать число по разрядам | Масштабирование делимого и делителя сохраняет отношение. |
| `arithmetic.decimals.repeating_decimals` — Переводить периодические дроби в обыкновенные | `arithmetic.natural.place_value` — Читать позиционную запись, раскладывать число по разрядам | Сдвиги десятичной записи используют разрядную систему. |
| `arithmetic.decimals.repeating_decimals` — Переводить периодические дроби в обыкновенные | `algebra.linear.isolate_unknown` — Решать линейные уравнения | В принятом критерии после вычитания хвостов решается линейное равенство. |
| `arithmetic.percent.find_part` — Находить процент от величины | `arithmetic.fractions.part_of_quantity` — Находить дробь от величины | Процент есть доля от ста; применяется действие нахождения доли. |
| `arithmetic.percent.find_rate` — Находить процентное отношение | `arithmetic.fractions.meaning` — Интерпретировать обыкновенную дробь | Процентное отношение есть частное части и целого. |
| `arithmetic.percent.original_value` — Восстанавливать исходную величину по процентному изменению | `arithmetic.fractions.whole_from_part` — Восстанавливать целое по известной части | F/(1+r) является восстановлением целого по ненулевой доле. |
| `arithmetic.round.error_bounds` — Оценивать абсолютную и относительную погрешности | `algebra.absolute_value.interpret` — Интерпретировать и вычислять абсолютную величину числа | Абсолютная погрешность определяется модулем разности. |
| `arithmetic.intervals.notation` — Переводить неравенства в интервальную запись, учитывать включенность границ | `algebra.ineq.relation_symbolization` — Переводить числовые отношения в неравенства | При переводе необходимо различать строгость и границы. |
| `arithmetic.intervals.operations` — Находить пересечение и объединение нескольких промежутков | `arithmetic.intervals.notation` — Переводить неравенства в интервальную запись, учитывать включенность границ | Операции требуют правильно понимать границы каждого промежутка. |
| `algebra.abs.case_sign` — Раскрывать модуль по знаку выражения | `algebra.absolute_value.interpret` — Интерпретировать и вычислять абсолютную величину числа | Раскрытие модуля опирается на его определение. |
| `algebra.abs.distance_conditions` — Переводить условия на расстояние в запись с модулем | `algebra.absolute_value.interpret` — Интерпретировать и вычислять абсолютную величину числа | Расстояние выражается модулем разности. |
| `algebra.abs_eq.case_equations` — Решать уравнения с модулем по областям знака | `algebra.abs.case_sign` — Раскрывать модуль по знаку выражения | Критерий явно требует разбиения по знаку. |
| `algebra.abs.graph` — Строить график выражения с модулем | `algebra.abs.case_sign` — Раскрывать модуль по знаку выражения | График строится по участкам знака. |
| `algebra.abs.graph` — Строить график выражения с модулем | `algebra.function_graph.plotting_interpretation` — Строить график по данным, выбирать масштаб и интерпретировать графические решения | Требуется построение ветвей графика. |
| `algebra.polynomials.common_factor` — Выносить общий множитель за скобки | `algebra.expand.distributive_expansion` — Раскрывать скобки по распределительному закону | Проверка вынесения множителя выполняется раскрытием скобок. |
| `algebra.factor.grouping` — Раскладывать многочлены группировкой | `algebra.polynomials.common_factor` — Выносить общий множитель за скобки | Метод группировки предполагает вынесение общего множителя. |
| `algebra.polynomial.add_sub` — Складывать и вычитать многочлены | `algebra.expand.like_terms` — Приводить подобные слагаемые | Критерий требует объединения подобных одночленов. |
| `algebra.polynomial.multiply` — Умножать многочлены | `algebra.expand.distributive_expansion` — Раскрывать скобки по распределительному закону | Каждый член умножается на каждый член по распределительности. |
| `algebra.polynomial.multiply` — Умножать многочлены | `arithmetic.powers.product_quotient` — Преобразовывать произведения и частные степеней | Критерий явно использует правила степеней при умножении одночленов. |
| `algebra.polynomial.divide_monomial` — Делить многочлен на одночлен | `arithmetic.powers.product_quotient` — Преобразовывать произведения и частные степеней | Деление одночленов требует правил частного степеней. |
| `algebra.polynomial.operations` — Выполнять комбинированные операции с многочленами | `algebra.polynomial.add_sub` — Складывать и вычитать многочлены | Комплексное владение операциями включает сложение и вычитание. |
| `algebra.polynomial.operations` — Выполнять комбинированные операции с многочленами | `algebra.polynomial.multiply` — Умножать многочлены | Комплексное владение операциями включает умножение. |
| `algebra.polynomial.operations` — Выполнять комбинированные операции с многочленами | `algebra.polynomial.divide_monomial` — Делить многочлен на одночлен | Комплексное владение операциями включает деление на одночлен; не считать все три проверенными одной задачей. |
| `algebra.factor.identities` — Раскладывать многочлены по формулам сокращённого умножения | `algebra.identities.difference_squares` — Применять формулу разности квадратов | Критерий включает распознавание разности квадратов. |
| `algebra.factor.identities` — Раскладывать многочлены по формулам сокращённого умножения | `algebra.identities.square_sum` — Раскрывать квадрат суммы и разности | Критерий включает распознавание полного квадрата. |
| `algebra.factor.identities` — Раскладывать многочлены по формулам сокращённого умножения | `algebra.identities.cubic_identities` — Применять сумму и разность кубов, куб суммы и разности в углубленных задачах | Критерий включает сумму и разность кубов. |
| `algebra.quadratic.complete_square` — Выделять полный квадрат | `algebra.identities.square_sum` — Раскрывать квадрат суммы и разности | Выделение полного квадрата проверяется раскрытием квадрата суммы. |
| `algebra.linear.isolate_unknown` — Решать линейные уравнения | `algebra.equivalence.equivalent_transformations` — Проверять равносильность преобразований уравнений | Выделение неизвестной требует равносильных операций. |
| `algebra.expr.solve_formula` — Выражать переменную из формулы | `algebra.equivalence.equivalent_transformations` — Проверять равносильность преобразований уравнений | Буквенная формула требует контроля равносильности и параметров. |
| `algebra.systems.substitution` — Выбирать переменную для выражения и подстановки | `algebra.linear.isolate_unknown` — Решать линейные уравнения | Метод предполагает выражение неизвестной в линейном уравнении. |
| `algebra.systems.elimination` — Устранять переменную сложением или вычитанием уравнений | `algebra.expand.like_terms` — Приводить подобные слагаемые | Исключение переменной требует приведения подобных слагаемых. |
| `algebra.nonlinear_systems.substitution` — Решать нелинейные системы подстановкой | `algebra.equivalence.equivalent_transformations` — Проверять равносильность преобразований уравнений | Нужно сохранять допустимые ветви и проверять исходную систему. |
| `algebra.radicals.domain` — Находить ограничения переменной под корнем и в знаменателе | `arithmetic.roots.evaluate` — Вычислять корни целой положительной степени | Ограничения определяются чётностью степени корня и областью действительных корней. |
| `algebra.radicals.expression_transformations` — Преобразовывать радикалы с переменными | `algebra.radicals.domain` — Находить ограничения переменной под корнем и в знаменателе | Критерий требует сохранить исходную область определения. |
| `algebra.radicals.expression_transformations` — Преобразовывать радикалы с переменными | `arithmetic.roots.root_square` — Различать корень квадрата и квадрат корня | Вынесение квадрата переменной из-под квадратного корня требует модуля. |
| `algebra.radicals.conjugate` — Преобразовывать выражения с сопряжённым радикалом | `algebra.identities.difference_squares` — Применять формулу разности квадратов | Сопряжённое выражение использует разность квадратов. |
| `algebra.rational.cancel` — Сокращать алгебраические дроби | `algebra.rational.domain` — Находить ОДЗ алгебраической дроби | Нужно сохранить исходные исключения. |
| `algebra.rational.cancel` — Сокращать алгебраические дроби | `arithmetic.fractions.equivalence` — Применять основное свойство дроби | Сокращение допустимо лишь для общего ненулевого множителя. |
| `algebra.rational.add_sub` — Складывать и вычитать алгебраические дроби | `algebra.rational.domain` — Находить ОДЗ алгебраической дроби | Ограничения знаменателей сохраняются при сложении и вычитании. |
| `algebra.rational.mul_div` — Умножать и делить алгебраические дроби | `algebra.rational.domain` — Находить ОДЗ алгебраической дроби | Нужно учитывать исходные знаменатели и ненулевой делитель. |
| `algebra.rational_eq.solving_on_domain` — Устранять знаменатели, проверять решения по исходным ограничениям | `algebra.rational.domain` — Находить ОДЗ алгебраической дроби | Устранение знаменателей требует исходной ОДЗ. |
| `algebra.rational_eq.solving_on_domain` — Устранять знаменатели, проверять решения по исходным ограничениям | `algebra.equivalence.equivalent_transformations` — Проверять равносильность преобразований уравнений | Нужно контролировать равносильность и проверять решения. |
| `algebra.ineq.linear` — Решать линейные неравенства | `algebra.ineq.transform` — Равносильно преобразовывать числовые неравенства | Решение линейного неравенства требует сохранения или обращения знака. |
| `algebra.ineq.reciprocals` — Сравнивать обратные величины | `arithmetic.fractions.reciprocal` — Находить обратное число | Переход к обратным величинам требует ненулевых аргументов. |
| `algebra.ineq.square_comparison` — Сравнивать величины посредством квадратов | `algebra.absolute_value.interpret` — Интерпретировать и вычислять абсолютную величину числа | Порядок квадратов зависит от модулей. |
| `algebra.ineq.systems_unions` — Решать системы и совокупности неравенств | `arithmetic.intervals.operations` — Находить пересечение и объединение нескольких промежутков | Объединение и пересечение интервальных решений. |
| `algebra.sign_chart.sign_product` — Определять знак произведения или частного | `arithmetic.signed.mul_div` — Умножать и делить числа со знаками | Знак произведения или частного определяется знаками множителей. |
| `algebra.sign_chart.interval_method` — Решать неравенства методом интервалов | `algebra.sign_chart.sign_product` — Определять знак произведения или частного | Метод интервалов требует установить знак выражения на каждом интервале. |
| `algebra.sign_chart.interval_method` — Решать неравенства методом интервалов | `arithmetic.intervals.notation` — Переводить неравенства в интервальную запись, учитывать включенность границ | Результат записывается с правильными границами. |
| `algebra.sign_chart.boundaries_multiplicity` — Учитывать кратность и границы в методе интервалов | `algebra.sign_chart.sign_product` — Определять знак произведения или частного | Кратности используются для определения изменения знака. |
| `algebra.radical_eq.exponentiation` — Устранять радикал с учетом знака и проверкой корней | `algebra.radicals.domain` — Находить ограничения переменной под корнем и в знаменателе | Возведение в степень требует учёта исходной ОДЗ. |
| `algebra.radical_eq.exponentiation` — Устранять радикал с учетом знака и проверкой корней | `algebra.equivalence.equivalent_transformations` — Проверять равносильность преобразований уравнений | Возведение в квадрат может добавлять посторонние корни. |
| `algebra.logarithm.evaluation` — Находить точные значения, в том числе при дробных основаниях и отрицательных результатах | `algebra.logarithm.definition_domain` — Переходить между log_a(b)=c и a^c=b, учитывать a>0, a≠1, b>0 | Вычисление логарифма требует определения и допустимых основания и аргумента. |
| `algebra.logarithm.properties_change` — Применять логарифм произведения, частного и степени с сохранением ограничений | `algebra.logarithm.definition_domain` — Переходить между log_a(b)=c и a^c=b, учитывать a>0, a≠1, b>0 | Тождества логарифмов действуют при ограничениях аргументов и основания. |
| `algebra.logarithm.special_bases_conversion` — Работать с ln, lg, числом e как основанием и формулой смены основания | `algebra.logarithm.definition_domain` — Переходить между log_a(b)=c и a^c=b, учитывать a>0, a≠1, b>0 | Смена основания требует допустимости обоих оснований. |
| `algebra.log_eq.equations` — Решать с учетом основания, аргумента и ОДЗ | `algebra.logarithm.definition_domain` — Переходить между log_a(b)=c и a^c=b, учитывать a>0, a≠1, b>0 | Решения должны удовлетворять условиям существования логарифмов. |
| `algebra.log_eq.inequalities` — Учитывать монотонность и ограничения при преобразовании | `algebra.logarithm.definition_domain` — Переходить между log_a(b)=c и a^c=b, учитывать a>0, a≠1, b>0 | Сравнение логарифмов требует допустимых оснований и аргументов. |
| `algebra.log_eq.inequalities` — Учитывать монотонность и ограничения при преобразовании | `algebra.ineq.transform` — Равносильно преобразовывать числовые неравенства | Преобразование неравенств требует контроля направления. |
| `algebra.function_definition.evaluate` — Вычислять значение функции по заданию | `algebra.function_definition.single_valuedness` — Распознавать функцию в таблице, формуле, графике и отношении | Понимание функции как однозначного задания необходимо для интерпретации значения. |
| `algebra.function_definition.compose_formula` — Вычислять формулу и значение композиции функций | `algebra.function_definition.evaluate` — Вычислять значение функции по заданию | Композиция вычисляется последовательной подстановкой. |
| `algebra.trig.tan_cot` — Вычислять тангенс и котангенс | `algebra.trig.unit_circle` — Определять синус и косинус по единичной окружности | Тангенс и котангенс вычисляются через синус и косинус. |
| `algebra.trig_id.basic_identities` — Применять основные тригонометрические тождества | `algebra.trig.tan_cot` — Вычислять тангенс и котангенс | Критерий включает тождества с тангенсом и котангенсом. |
| `algebra.trig_id.reduction_symmetry` — Применять формулы приведения | `algebra.trig.unit_circle` — Определять синус и косинус по единичной окружности | Четверти и оси определяют смену функции и знак. |
| `algebra.trig_eq.basic_equations` — Решать простейшие тригонометрические уравнения | `algebra.trig.tan_cot` — Вычислять тангенс и котангенс | Критерий включает тангенсные и котангенсные уравнения. |
| `algebra.complex.polar_form` — Переходить к тригонометрической форме комплексного числа | `algebra.trig.unit_circle` — Определять синус и косинус по единичной окружности | Аргумент комплексного числа определяется с учётом четверти. |
| `algebra.complex.polar_operations` — Умножать и возводить комплексные числа в степень в тригонометрической форме | `algebra.complex.polar_form` — Переходить к тригонометрической форме комплексного числа | Операции выполняются в тригонометрической форме. |
| `geometry.pythagoras.converse` — Проверять прямоугольность и применять теорему в составной фигуре | `geometry.pythagoras.apply` — Применять теорему Пифагора | Обратная теорема проверяет соответствующее соотношение квадратов. |
| `geometry.pythagoras.apply` — Применять теорему Пифагора | `arithmetic.roots.evaluate` — Вычислять корни целой положительной степени | Нахождение неизвестной длины из её квадрата требует неотрицательного корня. |
| `geometry.coord.distance` — Вычислять расстояние между точками на плоскости | `geometry.pythagoras.apply` — Применять теорему Пифагора | Критерий требует обоснования формулы через Пифагора. |
| `geometry.similarity.scale_proportions` — Находить неизвестные длины и отношения площадей, применять гомотетию | `geometry.similarity.similarity_criteria` — Распознавать подобные треугольники и соответствующие стороны | Необходимо установить подобие и соответствие сторон. |
| `geometry.trig_triangle.side_ratios` — Вычислять sin, cos, tan острых углов и неизвестные стороны | `arithmetic.fractions.meaning` — Интерпретировать обыкновенную дробь | Тригонометрические отношения определяются частными длин. |
| `analysis.reals.triangle_inequality_proof` — Доказывать неравенство треугольника | `algebra.absolute_value.interpret` — Интерпретировать и вычислять абсолютную величину числа | Доказательство оценки модуля требует определения модуля. |
| `analysis.reals.triangle_inequality_proof` — Доказывать неравенство треугольника | `algebra.ineq.transform` — Равносильно преобразовывать числовые неравенства | Вывод неравенства требует корректных преобразований порядка. |
| `analysis.functions.composition_domain` — Строить композицию | `algebra.function_definition.evaluate` — Вычислять значение функции по заданию | Область композиции зависит от допустимости промежуточного значения. |
| `analysis.series.geometric_sum` — Вычислять геометрический ряд | `algebra.geom_progression.finite_sum` — Вычислять конечную сумму геометрической прогрессии | Сумма геометрического ряда выводится из конечных частичных сумм и предела. |
| `linalg.elimination.back_substitution` — Выполнять обратную подстановку | `algebra.linear.isolate_unknown` — Решать линейные уравнения | Обратная подстановка требует последовательного выделения неизвестных. |
| `linalg.elimination.prove_solution_preservation` — Обосновывать сохранение решений | `algebra.equivalence.equivalent_transformations` — Проверять равносильность преобразований уравнений | Обратимость операций сохраняет множество решений. |
| `skill.prob.axioms.probability_frequency.interpret_relative_frequency` — Вычислять относительную частоту события по числу его появлений и общему числу испытаний | `arithmetic.fractions.meaning` — Интерпретировать обыкновенную дробь | Относительная частота определяется отношением количества появлений к испытаниям. |
| `skill.prob.count.equiprobable_model.count_probability_ratio` — Вычислять вероятность события как отношение числа благоприятных элементарных исходов к общему числу исходов в заданной конечной равновозможной модели | `arithmetic.fractions.meaning` — Интерпретировать обыкновенную дробь | Критерий требует вычислить отношение двух чисел. |

## Условные диагностические зависимости (64)

| Целевой навык | Возможная предпосылка | Когда применимо |
|---|---|---|
| `algebra.factor.quadratic` | `algebra.quadratic.discriminant` | Если корни и их существование определяются по дискриминанту. |
| `algebra.sign_chart.sign_product` | `algebra.rational.domain` | Если исследуется частное или выражение с переменной в знаменателе. |
| `geometry.spatial_coord.distance_3d` | `geometry.coord.distance` | При выводе пространственной формулы через плоскую проекцию. |
| `arithmetic.fractions.compare` | `arithmetic.fractions.common_denominator` | Если выбран метод общего знаменателя; сравнение с 1/2 или перекрёстное умножение являются альтернативами. |
| `arithmetic.fractions.common_denominator` | `arithmetic.divisibility.lcm` | Если выбирается именно наименьший общий знаменатель, а не произвольное общее кратное. |
| `arithmetic.fractions.simplify` | `arithmetic.divisibility.gcd` | Если используется однократное сокращение на НОД; последовательное сокращение возможно без отдельного вычисления НОД. |
| `arithmetic.fractions.add_sub_unlike` | `arithmetic.fractions.simplify` | Если требуется несократимая форма результата. |
| `arithmetic.fractions.multiply` | `arithmetic.fractions.simplify` | Если сокращение используется при вычислении или требуется в ответе. |
| `arithmetic.fractions.mixed_convert` | `arithmetic.divisibility.division_remainder` | При переводе положительной неправильной дроби в смешанную через частное и остаток; для отрицательных учитывать соглашение о знаке. |
| `arithmetic.divisibility.gcd` | `arithmetic.divisibility.euclidean_algorithm` | Если НОД находится алгоритмом Евклида; разложение на простые множители — альтернативный метод. |
| `arithmetic.divisibility.gcd` | `arithmetic.divisibility.prime_factorization` | Если НОД вычисляется через простые множители. |
| `arithmetic.divisibility.lcm` | `arithmetic.divisibility.gcd` | Если применяется формула НОК через НОД. |
| `arithmetic.roots.simplify` | `arithmetic.divisibility.prime_factorization` | Если точная степень выделяется по простому разложению. |
| `arithmetic.real.comparison` | `algebra.ineq.square_comparison` | Если радикалы сравниваются возведением в квадрат после контроля знаков. |
| `arithmetic.ratios.proportions` | `algebra.linear.isolate_unknown` | Если пропорция приводит к линейному уравнению. |
| `algebra.rational.add_sub` | `arithmetic.fractions.add_sub_unlike` | При использовании аналогии с алгоритмом сложения числовых дробей; это не универсальное требование для символьных преобразований. |
| `algebra.rational.add_sub` | `algebra.factor.identities` | Если общий знаменатель выбирается после разложения по тождествам. |
| `algebra.rational.cancel` | `algebra.polynomials.common_factor` | Если общий множитель требуется вынести, а не уже дан в разложенном виде. |
| `algebra.rational.cancel` | `algebra.factor.quadratic` | Если сокращаемые множители получаются из квадратного трёхчлена. |
| `algebra.radicals.rationalize_monomial` | `arithmetic.roots.simplify` | Если числовой радикал требуется предварительно упростить. |
| `algebra.radicals.conjugate` | `algebra.rational.domain` | Если сопряжённое используется в знаменателе; проверять ненулевость и исходную ОДЗ. |
| `algebra.abs_eq.inequalities` | `algebra.ineq.linear` | Если после раскрытия модуля получены линейные неравенства. |
| `algebra.abs_eq.inequalities` | `algebra.abs.case_sign` | Если выбран метод разбиения по знаку; возможна интерпретация расстояния. |
| `algebra.sign_chart.interval_method` | `algebra.factor.quadratic` | Если критические точки ищутся разложением квадратных множителей. |
| `algebra.sign_chart.interval_method` | `algebra.sign_chart.boundaries_multiplicity` | Если знак на соседних интервалах выводится из кратности, а не отдельными пробными точками. |
| `algebra.quadratic.discriminant` | `algebra.ineq.square_comparison` | Если для исследования параметра требуется сравнение квадратов. |
| `algebra.quadratic.reducible_equations` | `algebra.quadratic.discriminant` | Если после замены возникает квадратное уравнение и выбран дискриминант. |
| `algebra.exp_eq.equations` | `algebra.logarithm.definition_domain` | Если решение производится логарифмированием, а не приведением к общему основанию. |
| `algebra.exp_eq.inequalities` | `algebra.ineq.transform` | Если после сравнения показателей требуется решить алгебраическое неравенство. |
| `algebra.log_eq.equations` | `algebra.logarithm.properties_change` | Если используются свойства логарифмов, а не непосредственный переход к степени. |
| `algebra.trig_id.double_half` | `algebra.trig_id.addition_reduction_formulas` | Если формулы двойного угла выводятся через сложение; готовая формула допускает прямое применение. |
| `algebra.trig_eq.composite_equations` | `algebra.trig_eq.basic_equations` | Если преобразование сводит уравнение к простейшему. |
| `algebra.trig_eq.composite_equations` | `algebra.trig_id.basic_identities` | Если сведение использует основные тождества. |
| `algebra.trig_eq.inequalities` | `arithmetic.intervals.notation` | Если решение требуется записать как периодические интервалы. |
| `algebra.complex.polar_operations` | `algebra.trig_id.addition_reduction_formulas` | Если формулы умножения выводятся из формул сложения, а не применяются непосредственно. |
| `geometry.trig_triangle.triangle_solving` | `geometry.trig_triangle.side_ratios` | Если прямоугольный случай решается отношениями сторон. |
| `geometry.trig_triangle.trigonometric_areas` | `geometry.trig_triangle.triangle_solving` | Если в формуле площади сначала требуется найти недостающие сторону или угол. |
| `geometry.coord.line_circle` | `algebra.quadratic.discriminant` | Если взаимное расположение определяется числом корней полученного квадратного уравнения. |
| `geometry.coord.line_circle` | `algebra.quadratic.complete_square` | Если уравнение окружности приводится к каноническому виду выделением квадратов. |
| `geometry.area.composite_figures` | `geometry.area.basic_formulas` | Если составная фигура разбивается на фигуры с базовыми формулами площадей. |
| `analysis.reals.absolute_value_bounds` | `algebra.abs.distance_conditions` | Если ограничение модуля интерпретируется как расстояние; действия могут частично совпадать, не начислять оценки дважды. |
| `analysis.bounds.boundedness` | `algebra.ineq.transform` | Если граница доказывается алгебраической оценкой. |
| `analysis.functions.domain` | `algebra.rational.domain` | Если формула имеет знаменатель с переменной. |
| `analysis.functions.domain` | `algebra.radicals.domain` | Если формула содержит радикал, ограничивающий вещественную область. |
| `analysis.functions.domain` | `algebra.logarithm.definition_domain` | Если формула содержит логарифм. |
| `analysis.functions.composition_domain` | `algebra.function_definition.compose_formula` | Если область композиции ищется через явную подстановку; не создавать цикл в основном графе. |
| `analysis.sequence_limits.epsilon_proof` | `algebra.ineq.linear` | Если выбор N сводится к линейному неравенству. |
| `analysis.sequence_limits.epsilon_proof` | `arithmetic.round.floor_ceiling` | Если требуется явный целочисленный порог N из вещественной оценки. |
| `analysis.function_limits.epsilon_delta_proof` | `algebra.abs.case_sign` | Если доказательство требует раскрывать модули по знаку. |
| `analysis.function_limits.epsilon_delta_proof` | `algebra.ineq.transform` | Если δ выбирается преобразованием алгебраической оценки. |
| `analysis.function_limits.algebraic_simplification` | `algebra.rational.cancel` | Если неопределённость устраняется сокращением общего множителя. |
| `analysis.function_limits.algebraic_simplification` | `algebra.radicals.conjugate` | Если неопределённость устраняется умножением на сопряжённое. |
| `analysis.function_limits.algebraic_simplification` | `algebra.rational.add_sub` | Если выражение сначала приводится к общему знаменателю. |
| `analysis.function_limits.standard_limits` | `algebra.trig.radians` | Если используется замечательный предел sin x/x при x→0; угол в радианах. |
| `analysis.derivative.compute_by_definition` | `algebra.rational.cancel` | Если разностное отношение упрощается сокращением при ненулевом приращении. |
| `analysis.derivative.compute_by_definition` | `algebra.radicals.conjugate` | Если разностное отношение содержит разность корней. |
| `linalg.elimination.row_operations` | `arithmetic.fractions.add_sub_unlike` | Если элементы строк — дроби с различными знаменателями. |
| `linalg.elimination.row_operations` | `arithmetic.fractions.divide` | Если нормировка ведущего элемента требует деления на дробь. |
| `linalg.determinants.compute` | `arithmetic.signed.mul_div` | Если определитель вычисляется над действительными числами со знаками. |
| `linalg.inner_products.compute` | `arithmetic.signed.add_sub` | Если скалярное произведение вычисляется по действительным координатам. |
| `skill.prob.axioms.addition_complement.compute_union_probability` | `arithmetic.fractions.add_sub_unlike` | Если числовые вероятности заданы дробями с различными знаменателями. |
| `skill.prob.conditional.conditional_space.compute_conditional_probability` | `arithmetic.fractions.divide` | Если совместная вероятность и вероятность условия заданы обыкновенными дробями. |
| `skill.prob.independence.independence_check.use_independent_event_product` | `arithmetic.fractions.multiply` | Если вероятности заданы обыкновенными дробями. |
| `skill.prob.axioms.probability_frequency.interpret_relative_frequency` | `arithmetic.percent.find_rate` | Если ответ требуется представить в процентах. |

## Изменения старых связей

- `arithmetic.fractions.compare` → `arithmetic.fractions.common_denominator`: перенесено в условные кандидаты; метод не универсален.
- `algebra.rational.add_sub` → `arithmetic.fractions.add_sub_unlike`: перенесено в условные кандидаты; метод не универсален.

Транзитивные сокращения (1): `algebra.trig_eq.basic_equations|algebra.trig.unit_circle`. Рёбра других областей сохранены. Навыки, оценки, задачи, промпты, схема и личная база не изменены.

## Проверки и остаток

Уникальность пар, существование обоих ID, отсутствие петель и циклов в рабочем графе, удаление новых транзитивных сокращений, неизменность всех карточек и совпадение встроенного JSON проверены инструментально. Локальные тесты и браузер не запускались. 118 школьных навыков пока не имеют прямой связи; не добавлять рёбра ради покрытия. Геометрия после P3 и реальные наблюдения требуют дополнительного ревью. Условные связи ещё не обрабатываются программно, не считать адресный подбор реализованным.
