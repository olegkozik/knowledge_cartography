# Анализ, многомерные конструкции и мера

16.12.2026 · Предметное ревью ИИ. Статус candidate. Стрелка от предпосылки к цели. Проверяется конкретное действие в критерии, не владение всей темой.

В 219 критериях действие встроено в общий шаблон, ещё в 26 доказательствах объект уточняет заголовок. Одноимённые действия в соседних темах (например, суммы Римана, признак Даламбера, пределы слева и справа в составе общей проверки) не образуют цепь только по порядку тем. Для отдельного уточнения: фразу «по всем направлениям» в многомерной непрерывности заменить требованием совместного предела. У xy²/(x²+y⁴) при продолжении нулём все прямые через начало дают нулевой предел, путь x=y² даёт 1/2. Для опровержения равномерной сходимости нужна ошибка, отделённая от нуля вдоль подпоследовательности, одной ненулевой ошибки мало. Вспомогательный инструмент — график частичных сумм. Альтернативы для пределов — оценки, эквивалентности, разложения, правило Лопиталя при выполнении условий.


## Только при условии (вне JSON)

- `analysis.limit.s12` → `analysis.multivariable.s4` — Сравнивают значения вдоль путей приближения.
- `analysis.limit.s12` → `analysis.expanded.t63.s2` — Два пути дают несовместимые предельные значения.
- `linalg.t7.s2` → `analysis.expanded.t73.s2` — Для матричного представления обращают производную исходного отображения.
- `analysis.reals.s7` → `analysis.reals.s8` — Если предварительно требуется доказать свойство Архимеда.
- `analysis.reals.s9` → `analysis.continuous_properties.s2` — При доказательстве вложенными отрезками.
- `analysis.bounds.s7` → `analysis.continuous_properties.s2` — При доказательстве через точную верхнюю грань.
- `analysis.cauchy.s1` → `analysis.seq_limit.s10` — При двух подпоследовательностях с разными пределами.
- `analysis.mvt.s1` → `analysis.mvt.s2` — Если лемму Ферма требуется заново доказать.
- `analysis.mvt.s2` → `analysis.mvt.s3` — Если требуется самостоятельный вывод используемой теоремы Ролля.
- `analysis.mvt.s5` → `analysis.mvt.s7` — При развёрнутом доказательстве вспомогательной теоремы Коши.
- `analysis.expanded.t34.s2` → `analysis.investigation.s5` — Через вторую производную.
- `algebra.quadratic.complete_square` → `analysis.integration_methods.s5` — При интегрировании дробей с неприводимым квадратным знаменателем.
- `analysis.series.s1` → `linalg.t48.s4` — Если экспоненту вычисляют рядом через частичные суммы.
- `analysis.expanded.t15.s1` → `analysis.power_series.s1` — Для формулы Коши–Адамара.
- `analysis.function_series.s3` → `analysis.expanded.t57.s2` — Для равномерной сходимости на отрезке.
- `analysis.expanded.t92.s3` → `analysis.expanded.t57.s2` — Если дана интегрируемая мажоранта.
- `linalg.t2.s4` → `analysis.expanded.t80.s1` — Для параметризации поверхности в трёхмерном пространстве через векторное произведение.
- `geometry.radial.coordinate_regions` → `analysis.expanded.t77.s3` — При переходе от кольца к прямоугольнику в полярных координатах.
- `analysis.expanded.t69.s3` → `analysis.expanded.t71.s2` — Если матрица не дана и строится по функции.
- `analysis.expanded.t72.s1` → `analysis.expanded.t72.s3` — При регулярных ограничениях и выборе множителей.
- `analysis.expanded.t86.s3` → `analysis.expanded.t86.s4` — При применении формулы Гаусса.
- `analysis.expanded.t91.s3` → `analysis.expanded.t93.s1` — При конечном p проверяют интегрируемость степени модуля.
- `analysis.seq_limit.s6` → `skill.prob.convergence.thinking.probability` — При вычислении числового предела через арифметические правила.

## Новые прямые кандидаты

От | К | Зачем нужно исходное действие
---|---|---
`algebra.ineq.transform` | `analysis.reals.s2` | Знак множителя определяет направление оценки.
`algebra.abs.distance_conditions` | `analysis.reals.s3` | Двойное ограничение задаёт интервал расстояний от нуля.
`analysis.bounds.s2` | `analysis.reals.s5` | Аксиома требует наличия верхней границы непустого множества.
`analysis.bounds.s4` | `analysis.reals.s6` | Рациональная граница должна быть наименьшей для супремума.
`logic.contradiction.assume` | `analysis.reals.s7` | Отрицают неограниченность натуральных, предполагая верхнюю границу.
`analysis.bounds.s2` | `analysis.reals.s7` | Отрицают неограниченность натуральных, предполагая верхнюю границу.
`analysis.bounds.s4` | `analysis.reals.s9` | Общая точка задаётся точной верхней гранью левых концов.
`analysis.bounds.s2` | `analysis.bounds.s4` | Минимальность проверяется среди верхних границ.
`analysis.bounds.s3` | `analysis.bounds.s5` | Максимальность проверяется среди нижних границ.
`sets.inclusion.membership` | `analysis.bounds.s6` | Грань является максимумом лишь при принадлежности множеству.
`logic.quantifiers.scope` | `analysis.bounds.s7` | Элемент выбирается после задания допуска.
`algebra.function_definition.evaluate` | `analysis.functions.s2` | Достижимость требует аргумента с нужным значением.
`algebra.function_graph.plotting_interpretation` | `analysis.functions.s3` | Свойства считывают по точкам графика.
`algebra.function_definition.evaluate` | `analysis.functions.s4` | На границах частей согласуют значения.
`analysis.functions.s1` | `analysis.functions.s5` | Сравнение значений при противоположных аргументах требует симметрии области.
`algebra.function_definition.evaluate` | `analysis.functions.s5` | Сравнение значений при противоположных аргументах требует симметрии области.
`analysis.functions.s1` | `analysis.functions.s6` | Сдвиг сохраняет область и значения.
`algebra.function_definition.evaluate` | `analysis.functions.s6` | Сдвиг сохраняет область и значения.
`algebra.function_definition.evaluate` | `analysis.functions.s7` | Сравнивают значения на упорядоченных аргументах.
`algebra.function_definition.evaluate` | `analysis.functions.s8` | Проверяют совпадение значений у разных аргументов.
`analysis.functions.s10` | `analysis.functions.s9` | Обратное соответствие проверяют двумя композициями.
`analysis.functions.s1` | `analysis.functions.s10` | Внешняя функция ограничивает допустимые значения внутренней.
`analysis.functions.s1` | `analysis.elementary.s1` | Показатель определяет допустимые аргументы.
`algebra.rational.cancel` | `analysis.elementary.s3` | При сокращении сохраняют исключённые точки.
`analysis.functions.s7` | `analysis.elementary.s4` | Направление монотонности определяется основанием.
`algebra.logarithm.definition_domain` | `analysis.elementary.s5` | Логарифмическая связь задаётся обратным показательным равенством.
`algebra.trig.unit_circle` | `analysis.elementary.s6` | На окружности определяют знаки и нули.
`analysis.elementary.s6` | `analysis.elementary.s7` | Ветвь выбирают с учётом периодичности.
`algebra.function_graph.plotting_interpretation` | `analysis.elementary.s8` | Изменяют координаты точек исходного графика.
`analysis.expanded.t6.s1` | `analysis.expanded.t6.s2` | Предложенное расстояние проверяют по аксиомам.
`algebra.ineq.relation_symbolization` | `analysis.expanded.t7.s1` | Расстояния ограничивают строгим неравенством.
`analysis.expanded.t7.s1` | `analysis.expanded.t7.s2` | В метрическом пространстве ищут шар вокруг каждой точки.
`analysis.expanded.t7.s2` | `analysis.expanded.t7.s5` | Внутренность состоит из открытых окрестностей внутри множества.
`sets.families.union` | `analysis.expanded.t8.s1` | Из открытого покрытия выбирают конечное подпокрытие с тем же охватом.
`analysis.expanded.t7.s3` | `analysis.expanded.t8.s2` | В евклидовом пространстве проверяют замкнутость и ограниченность.
`analysis.bounds.s1` | `analysis.expanded.t8.s2` | В евклидовом пространстве проверяют замкнутость и ограниченность.
`analysis.cauchy.s1` | `analysis.expanded.t8.s3` | Из произвольной последовательности нужно выделить сходящуюся.
`logic.counterexample.construct` | `analysis.expanded.t8.s4` | Нужен свидетель нарушения критерия компактности.
`analysis.expanded.t9.s1` | `analysis.expanded.t9.s2` | Исключается разделение интервала на две открытые части.
`analysis.expanded.t9.s1` | `analysis.expanded.t9.s4` | Проверяют существование разделения.
`analysis.expanded.t10.s1` | `analysis.expanded.t10.s2` | Всякая фундаментальная последовательность должна иметь предел в подпространстве.
`analysis.expanded.t10.s1` | `analysis.expanded.t10.s3` | Предъявляют фундаментальную последовательность без предела внутри.
`analysis.expanded.t10.s1` | `analysis.expanded.t10.s4` | Проверяют полноту пространства действия сжатия.
`analysis.sequences.representation` | `analysis.sequences.explicit_formula` | Явную запись сверяют с правилом и начальными данными.
`analysis.sequences.s1` | `analysis.sequences.s2` | Ординатами служат члены с натуральными индексами.
`analysis.bounds.s1` | `analysis.sequences.s3` | Общие границы ищут для множества значений.
`arithmetic.powers.evaluate` | `analysis.sequences.s6` | Повторное умножение выражается степенью знаменателя.
`logic.quantifiers.scope` | `analysis.seq_limit.s1` | Порог зависит от допуска и предшествует выбору индекса.
`analysis.seq_limit.s1` | `analysis.seq_limit.s3` | Выбирают порог для произвольного допуска.
`analysis.seq_limit.s2` | `analysis.seq_limit.s4` | Хвост должен попасть одновременно в две непересекающиеся окрестности.
`analysis.seq_limit.s2` | `analysis.seq_limit.s5` | Оценки хвоста и конечного начала объединяют в одну границу.
`analysis.sequences.s3` | `analysis.seq_limit.s5` | Оценки хвоста и конечного начала объединяют в одну границу.
`analysis.seq_limit.s1` | `analysis.seq_limit.s7` | Допуск делится между двумя слагаемыми, ошибки суммируются.
`analysis.reals.s4` | `analysis.seq_limit.s7` | Допуск делится между двумя слагаемыми, ошибки суммируются.
`analysis.seq_limit.s1` | `analysis.seq_limit.s9` | Выбирают общий порог для обеих границ.
`analysis.monotone.s1` | `analysis.monotone.s2` | Доказывают переход от ограниченной монотонности к пределу.
`analysis.sequences.s3` | `analysis.monotone.s3` | Обе гипотезы проверяют для данной последовательности.
`analysis.sequences.s4` | `analysis.monotone.s3` | Обе гипотезы проверяют для данной последовательности.
`analysis.sequences.s4` | `analysis.monotone.s4` | Рекурсия должна сохранять интервал и порядок соседних членов.
`analysis.sequences.representation` | `analysis.monotone.s4` | Рекурсия должна сохранять интервал и порядок соседних членов.
`analysis.sequences.representation` | `analysis.monotone.s5` | При непрерывности предел подставляют в правило рекурсии.
`analysis.continuity.s1` | `analysis.monotone.s5` | При непрерывности предел подставляют в правило рекурсии.
`analysis.seq_limit.s10` | `analysis.monotone.s6` | Нужно показать расходимость при сохранении одной гипотезы.
`analysis.cauchy.s1` | `analysis.cauchy.s2` | Возрастающие индексы пересекают порог исходной последовательности.
`analysis.seq_limit.s1` | `analysis.cauchy.s2` | Возрастающие индексы пересекают порог исходной последовательности.
`analysis.sequences.s3` | `analysis.cauchy.s3` | Проверяют ограниченность перед выводом о подпоследовательности.
`analysis.cauchy.s1` | `analysis.cauchy.s4` | Из последовательных интервалов выбирают члены с растущими индексами.
`logic.quantifiers.scope` | `analysis.cauchy.s5` | Оба индекса следуют за общим порогом.
`analysis.cauchy.s5` | `analysis.cauchy.s6` | Доказывают обе импликации между фундаментальностью и сходимостью.
`analysis.seq_limit.s1` | `analysis.cauchy.s6` | Доказывают обе импликации между фундаментальностью и сходимостью.
`analysis.cauchy.s5` | `analysis.cauchy.s7` | Оценивают произвольную пару в хвосте.
`analysis.expanded.t15.s1` | `analysis.expanded.t15.s4` | Сопоставляют верхний и нижний пределы, проверяя конечность.
`analysis.expanded.t15.s2` | `analysis.expanded.t15.s4` | Сопоставляют верхний и нижний пределы, проверяя конечность.
`logic.quantifiers.scope` | `analysis.expanded.t16.s1` | Один порог выбирается для всех пар поздних индексов.
`analysis.expanded.t16.s1` | `analysis.expanded.t16.s2` | Проверка следует условию Коши.
`logic.quantifiers.negate` | `analysis.expanded.t16.s3` | При отрицании один допуск нарушается после любого порога.
`analysis.expanded.t16.s1` | `analysis.expanded.t16.s4` | В R связывают условие Коши с существованием предела.
`analysis.seq_limit.s1` | `analysis.expanded.t16.s4` | В R связывают условие Коши с существованием предела.
`logic.quantifiers.scope` | `analysis.limit.s1` | Радиус зависит от допуска и выбирается до аргумента.
`analysis.limit.s1` | `analysis.limit.s2` | Оценка должна работать на всей проколотой окрестности.
`analysis.limit.s3` | `analysis.limit.s4` | Сравнивают конечные пределы с обеих сторон.
`analysis.seq_limit.s1` | `analysis.limit.s9` | Предел проверяют на всех допустимых сходящихся последовательностях.
`logic.quantifiers.negate` | `analysis.limit.s10` | Отрицание определения даёт точки нарушения на каждом масштабе.
`analysis.limit.s1` | `analysis.limit.s10` | Отрицание определения даёт точки нарушения на каждом масштабе.
`analysis.expanded.t18.s1` | `analysis.expanded.t18.s3` | Левый и правый пределы должны совпасть.
`analysis.expanded.t18.s2` | `analysis.expanded.t18.s3` | Левый и правый пределы должны совпасть.
`logic.quantifiers.scope` | `analysis.expanded.t18.s4` | Для любой границы выбирают окрестность.
`arithmetic.fractions.reciprocal` | `analysis.infinitesimal.s3` | Переход к обратной связывает рост модуля и стремление к нулю.
`analysis.infinitesimal.s1` | `analysis.infinitesimal.s3` | Переход к обратной связывает рост модуля и стремление к нулю.
`analysis.infinitesimal.s2` | `analysis.infinitesimal.s3` | Переход к обратной связывает рост модуля и стремление к нулю.
`analysis.reals.s4` | `analysis.infinitesimal.s4` | Модуль суммы ограничивают суммой исчезающих ошибок.
`analysis.infinitesimal.s1` | `analysis.infinitesimal.s4` | Модуль суммы ограничивают суммой исчезающих ошибок.
`analysis.bounds.s1` | `analysis.infinitesimal.s5` | Общая граница множителя оставляет стремление к нулю.
`analysis.infinitesimal.s1` | `analysis.infinitesimal.s5` | Общая граница множителя оставляет стремление к нулю.
`logic.counterexample.construct` | `analysis.infinitesimal.s6` | Разные результаты опровергают однозначность формы.
`analysis.infinitesimal.s1` | `analysis.asymptotic.s2` | Отношение должно быть бесконечно малым.
`analysis.asymptotic.s1` | `analysis.asymptotic.s5` | Замену множителя обосновывают отношением с пределом один.
`analysis.asymptotic.s1` | `analysis.asymptotic.s6` | Исходные эквивалентности сохраняются, но главные члены сокращаются.
`algebra.function_definition.evaluate` | `analysis.continuity.s1` | Сравнивают предел со значением в точке.
`analysis.continuity.s1` | `analysis.continuity.s2` | В определение предела подставляют значение функции.
`analysis.limit.s1` | `analysis.continuity.s2` | В определение предела подставляют значение функции.
`analysis.continuity.s1` | `analysis.continuity.s3` | Условие проверяют в каждой точке относительно области.
`analysis.continuity.s1` | `analysis.continuity.s4` | Сохранение непрерывности требует соответствующих свойств операндов.
`analysis.functions.s10` | `analysis.continuity.s5` | Внешний допуск определяет требование к внутренней функции.
`analysis.continuity.s2` | `analysis.continuity.s5` | Внешний допуск определяет требование к внутренней функции.
`analysis.continuity.s1` | `analysis.continuity.s6` | Конечный предел задаёт значение непрерывного продолжения.
`analysis.limit.s3` | `analysis.continuity.s7` | Скачок задают разные конечные односторонние пределы.
`analysis.limit.s3` | `analysis.continuity.s8` | Проверяют отсутствие конечного предела хотя бы с одной стороны.
`analysis.limit.s4` | `analysis.continuity.s9` | В точке склейки пределы сравнивают между собой и со значением.
`analysis.continuity.s1` | `analysis.continuity.s9` | В точке склейки пределы сравнивают между собой и со значением.
`analysis.continuity.s6` | `analysis.expanded.t22.s3` | В точке ставят найденный предел.
`analysis.continuity.s8` | `analysis.expanded.t22.s4` | Пример обязан иметь нарушение хотя бы с одной стороны.
`analysis.continuity.s3` | `analysis.continuous_properties.s1` | Для промежуточного значения проверяют непрерывность на отрезке.
`analysis.continuity.s3` | `analysis.continuous_properties.s3` | Требуются непрерывность на отрезке и смена знака.
`analysis.continuity.s3` | `analysis.continuous_properties.s4` | Для достижения экстремума проверяют непрерывность.
`analysis.cauchy.s3` | `analysis.continuous_properties.s5` | Выделяют сходящуюся подпоследовательность.
`analysis.cauchy.s3` | `analysis.continuous_properties.s6` | Из предположения неограниченности строят противоречие компактности.
`logic.contradiction.assume` | `analysis.continuous_properties.s6` | Из предположения неограниченности строят противоречие компактности.
`logic.counterexample.construct` | `analysis.continuous_properties.s7` | Пример сохраняет непрерывность и нарушает заключение.
`analysis.continuity.s3` | `analysis.continuous_properties.s7` | Пример сохраняет непрерывность и нарушает заключение.
`analysis.functions.s7` | `analysis.continuous_properties.s8` | Учитывают строгую монотонность и непрерывность на интервале.
`analysis.continuity.s3` | `analysis.continuous_properties.s8` | Учитывают строгую монотонность и непрерывность на интервале.
`logic.quantifiers.scope` | `analysis.uniform.s1` | Один радиус выбирают до пары точек.
`analysis.uniform.s1` | `analysis.uniform.s2` | Сравнивают зависимость радиуса от точки в двух определениях.
`analysis.continuity.s1` | `analysis.uniform.s2` | Сравнивают зависимость радиуса от точки в двух определениях.
`analysis.uniform.s1` | `analysis.uniform.s3` | Требуется общая оценка на всю область.
`analysis.uniform.s1` | `analysis.uniform.s4` | Отрицают существование единого радиуса.
`analysis.uniform.s1` | `analysis.uniform.s5` | Из локального условия выводят равномерное на компакте.
`analysis.continuity.s1` | `analysis.uniform.s5` | Из локального условия выводят равномерное на компакте.
`analysis.uniform.s1` | `analysis.uniform.s6` | Постоянная Липшица задаёт единый радиус.
`analysis.expanded.t7.s2` | `analysis.expanded.t25.s1` | Проверяют открытость прообразов.
`analysis.seq_limit.s1` | `analysis.expanded.t25.s2` | Следят за пределами образов последовательностей.
`analysis.derivative.s2` | `analysis.derivative.s3` | Предел берут именно у разностного отношения.
`algebra.function_linear.coefficients` | `analysis.derivative.s4` | Производная выражает угловой коэффициент касательной.
`analysis.limit.s3` | `analysis.derivative.s6` | Сравнивают односторонние пределы отношения приращений.
`analysis.derivative.s2` | `analysis.derivative.s7` | Исчезновение приращения выводят из конечного предела отношения.
`analysis.continuity.s1` | `analysis.derivative.s7` | Исчезновение приращения выводят из конечного предела отношения.
`analysis.continuity.s1` | `analysis.derivative.s8` | Нужны непрерывность и нарушение дифференцируемости в одной точке.
`analysis.derivative.s5` | `analysis.derivative.s8` | Нужны непрерывность и нарушение дифференцируемости в одной точке.
`analysis.derivative.s1` | `analysis.derivative.s9` | Локальная скорость получает физические единицы.
`analysis.derivative.s6` | `analysis.derivative.s11` | В склейке проверяют непрерывность и оба односторонних отношения.
`analysis.continuity.s1` | `analysis.derivative.s11` | В склейке проверяют непрерывность и оба односторонних отношения.
`analysis.functions.s7` | `analysis.derivative.s12` | Монотонность требует сравнения на интервале.
`analysis.functions.s10` | `analysis.derivative_rules.s4` | Выделяют внутренний аргумент и внешнюю функцию.
`analysis.functions.s8` | `analysis.derivative_rules.s5` | Для обратной ветви нужна однозначная обратимость.
`analysis.derivative.s2` | `analysis.derivative_rules.s7` | Раскладывается отношение приращения произведения к шагу.
`analysis.differential.s1` | `analysis.derivative_rules.s8` | Линейные части компонуются с контролем остатков.
`analysis.asymptotic.s2` | `analysis.derivative_rules.s8` | Линейные части компонуются с контролем остатков.
`analysis.derivative_rules.s6` | `analysis.expanded.t28.s3` | В сумме участвуют производные разных порядков с биномиальными весами.
`skill.comb.combinations.unordered_selection.compute_binomial_coefficient` | `analysis.expanded.t28.s3` | В сумме участвуют производные разных порядков с биномиальными весами.
`analysis.derivative_rules.s6` | `analysis.expanded.t28.s4` | Проверяется непрерывность производных требуемых порядков.
`analysis.continuity.s3` | `analysis.expanded.t28.s4` | Проверяется непрерывность производных требуемых порядков.
`analysis.derivative.s2` | `analysis.differential.s2` | Остаток после деления на приращение стремится к нулю.
`analysis.asymptotic.s2` | `analysis.differential.s2` | Остаток после деления на приращение стремится к нулю.
`arithmetic.round.error_bounds` | `analysis.differential.s5` | Абсолютную ошибку относят к ненулевой базе.
`arithmetic.fractions.meaning` | `analysis.differential.s5` | Абсолютную ошибку относят к ненулевой базе.
`analysis.derivative.s6` | `analysis.mvt.s1` | Знаки слева и справа ограничивают общую производную.
`analysis.continuous_properties.s4` | `analysis.mvt.s2` | Используют достижение экстремума на отрезке.
`algebra.function_linear.coefficients` | `analysis.mvt.s3` | Из функции вычитают линейную секущую.
`analysis.continuity.s3` | `analysis.mvt.s4` | На отрезке нужна непрерывность, внутри — дифференцируемость.
`analysis.derivative.s5` | `analysis.mvt.s4` | На отрезке нужна непрерывность, внутри — дифференцируемость.
`analysis.expanded.t31.s1` | `analysis.mvt.s6` | Правило применяют после проверки гипотез.
`analysis.mvt.s4` | `analysis.mvt.s9` | К каждой паре точек применяют оценку приращения.
`analysis.expanded.t31.s1` | `analysis.expanded.t31.s2` | До дифференцирования проверяют форму и условия.
`analysis.expanded.t31.s1` | `analysis.expanded.t31.s4` | Выявляют конкретную нарушенную гипотезу.
`analysis.derivative_rules.s6` | `analysis.taylor.s1` | Коэффициенты определяются производными в центре.
`analysis.asymptotic.s2` | `analysis.taylor.s3` | Малое o задаёт порядок ошибки.
`analysis.expanded.t28.s4` | `analysis.taylor.s4` | Для остатка указывают требуемую гладкость.
`analysis.derivative_rules.s6` | `analysis.taylor.s6` | Оценивают производную нужного порядка.
`analysis.asymptotic.s7` | `analysis.taylor.s7` | После сокращений нужен первый ненулевой член.
`analysis.asymptotic.s7` | `analysis.taylor.s8` | Сопоставляют знак главного члена и величину ошибки.
`analysis.derivative_rules.s6` | `analysis.expanded.t34.s2` | Анализируют знак второй производной.
`analysis.expanded.t34.s1` | `analysis.expanded.t34.s3` | Неравенство для двух весов задаёт выпуклость.
`analysis.derivative.s5` | `analysis.investigation.s1` | Внутри области учитывают и отсутствие производной.
`analysis.expanded.t33.s2` | `analysis.investigation.s4` | Вторую производную проверяют в стационарной точке.
`analysis.derivative_rules.s6` | `analysis.investigation.s4` | Вторую производную проверяют в стационарной точке.
`analysis.investigation.s5` | `analysis.investigation.s6` | Перегиб требует изменения выпуклости.
`analysis.limit.s3` | `analysis.investigation.s7` | Проверяют неограниченный рост хотя бы с одной стороны.
`analysis.limit.s6` | `analysis.investigation.s7` | Проверяют неограниченный рост хотя бы с одной стороны.
`analysis.limit.s5` | `analysis.investigation.s8` | Коэффициенты и остаток определяют при уходе аргумента на бесконечность.
`analysis.functions.s1` | `analysis.investigation.s9` | При построении согласуют область, ход и изгиб графика.
`analysis.investigation.s2` | `analysis.investigation.s9` | При построении согласуют область, ход и изгиб графика.
`analysis.investigation.s5` | `analysis.investigation.s9` | При построении согласуют область, ход и изгиб графика.
`algebra.expr.modeling_substitution` | `analysis.investigation.s10` | Зависимости условия превращают в целевую функцию.
`algebra.function_linear.coefficients` | `analysis.expanded.t36.s2` | Наклон задаётся коэффициентом касательной при её невертикальности.
`arithmetic.round.error_bounds` | `analysis.expanded.t37.s2` | Отклонение корня ограничивают длиной оставшегося отрезка.
`analysis.primitive.s1` | `analysis.primitive.s2` | Сравнивают производную ответа с подынтегральной функцией.
`analysis.primitive.s1` | `analysis.primitive.s3` | Разность первообразных имеет нулевую производную.
`analysis.derivative_rules.s1` | `analysis.primitive.s3` | Разность первообразных имеет нулевую производную.
`analysis.primitive.s1` | `analysis.primitive.s6` | Условие на производную действует на каждой компоненте.
`analysis.derivative_rules.s4` | `analysis.integration_methods.s2` | У подставленной первообразной берут производную композиции.
`analysis.primitive.s1` | `analysis.integration_methods.s2` | У подставленной первообразной берут производную композиции.
`analysis.derivative_rules.s2` | `analysis.integration_methods.s4` | Интегрируют два слагаемых производной произведения.
`analysis.integration_methods.s1` | `analysis.integration_methods.s7` | Тригонометрическая замена требует преобразования дифференциала.
`analysis.primitive.s2` | `analysis.integration_methods.s8` | Выбор метода завершают проверкой первообразной.
`analysis.riemann.s1` | `analysis.expanded.t40.s1` | Сумму строят по частям разбиения.
`analysis.riemann.s1` | `analysis.expanded.t40.s2` | На каждом участке берут супремум.
`analysis.bounds.s4` | `analysis.expanded.t40.s2` | На каждом участке берут супремум.
`analysis.riemann.s1` | `analysis.expanded.t40.s3` | На каждом участке берут инфимум.
`analysis.bounds.s5` | `analysis.expanded.t40.s3` | На каждом участке берут инфимум.
`analysis.expanded.t40.s2` | `analysis.expanded.t40.s4` | Сравнивают две суммы на общем разбиении.
`analysis.expanded.t40.s3` | `analysis.expanded.t40.s4` | Сравнивают две суммы на общем разбиении.
`analysis.riemann.s1` | `analysis.riemann.s2` | Длины частей и метки относятся к одним узлам.
`analysis.riemann.s1` | `analysis.riemann.s3` | Предел контролируется мелкостью разбиения.
`analysis.riemann.s2` | `analysis.riemann.s4` | Вычисляют предел последовательности размеченных сумм.
`analysis.seq_limit.s6` | `analysis.riemann.s4` | Вычисляют предел последовательности размеченных сумм.
`analysis.bounds.s4` | `analysis.riemann.s5` | Верхние и нижние грани выбирают по частям.
`analysis.bounds.s5` | `analysis.riemann.s5` | Верхние и нижние грани выбирают по частям.
`analysis.riemann.s1` | `analysis.riemann.s5` | Верхние и нижние грани выбирают по частям.
`analysis.riemann.s5` | `analysis.riemann.s6` | Разность верхней и нижней сумм делают малой.
`analysis.uniform.s1` | `analysis.riemann.s7` | Общая мелкость контролирует колебания на всех частях.
`analysis.riemann.s5` | `analysis.riemann.s10` | Ненулевая разность сумм сохраняется при измельчении.
`analysis.riemann.s9` | `analysis.expanded.t42.s4` | Границы функции умножают на длину отрезка.
`analysis.continuity.s1` | `analysis.ftc.s2` | Отклонение среднего ограничивают локальным колебанием.
`analysis.primitive.s1` | `analysis.ftc.s3` | Используют общую производную интеграла и первообразной.
`algebra.function_definition.evaluate` | `analysis.ftc.s4` | Вычисляют значения первообразной на концах.
`analysis.ftc.s1` | `analysis.ftc.s5` | Дифференцируют композицию интеграла и переменной границы.
`analysis.derivative_rules.s4` | `analysis.ftc.s5` | Дифференцируют композицию интеграла и переменной границы.
`algebra.function_graph.equation_intersections` | `analysis.integral_apps.s1` | По пересечениям определяют порядок графиков.
`analysis.expanded.t36.s1` | `analysis.integral_apps.s4` | Скорость относится к выбранному параметру кривой.
`arithmetic.fractions.meaning` | `analysis.integral_apps.s5` | Интеграл нормируют длиной промежутка.
`analysis.riemann.s2` | `analysis.integral_apps.s7` | Вклад малых частей суммируют до перехода к пределу.
`analysis.riemann.s1` | `analysis.expanded.t46.s1` | Прямоугольники строят на частях отрезка.
`analysis.riemann.s1` | `analysis.expanded.t46.s2` | Основания трапеций задаются значениями в узлах.
`analysis.riemann.s1` | `analysis.expanded.t46.s3` | Квадратура использует согласованные группы узлов.
`analysis.improper.s1` | `analysis.improper.s2` | Вычисляют определяющий предел усечённых интегралов.
`analysis.improper.s1` | `analysis.improper.s3` | Особенности у нуля и на бесконечности требуют отдельных пределов.
`analysis.improper.s1` | `analysis.improper.s4` | Сравнивают на участке с особенностью.
`analysis.improper.s1` | `analysis.improper.s5` | Предел отношения берут у проблемной границы.
`analysis.improper.s1` | `analysis.improper.s6` | Сопоставляют сходимость исходного интеграла и интеграла модуля.
`algebra.absolute_value.interpret` | `analysis.improper.s6` | Сопоставляют сходимость исходного интеграла и интеграла модуля.
`analysis.improper.s1` | `analysis.improper.s7` | Односторонние пределы рассматривают раздельно.
`analysis.riemann.s1` | `analysis.expanded.t48.s1` | Суммируют модули приращений по разбиению.
`algebra.absolute_value.interpret` | `analysis.expanded.t48.s1` | Суммируют модули приращений по разбиению.
`analysis.riemann.s1` | `analysis.expanded.t49.s1` | Приращения интегратора берут на частях разбиения.
`analysis.seq_limit.s1` | `analysis.series.s1` | Рассматривается числовая последовательность частичных сумм.
`analysis.series.s1` | `analysis.series.s2` | Член выражают разностью соседних частичных сумм.
`analysis.seq_limit.s6` | `analysis.series.s5` | Проверяется предел последовательности отношений.
`analysis.expanded.t15.s1` | `analysis.series.s6` | Берут верхний предел корней модулей.
`arithmetic.roots.evaluate` | `analysis.series.s6` | Берут верхний предел корней модулей.
`analysis.sequences.s4` | `analysis.series.s7` | Модули должны убывать к нулю.
`algebra.absolute_value.interpret` | `analysis.series.s8` | Сравнивают ряд модулей и исходный.
`analysis.monotone.s3` | `analysis.series.s9` | Ограниченные монотонные частичные суммы сходятся.
`analysis.improper.s1` | `analysis.expanded.t51.s5` | Сходимость ряда связывают с интегралом на луче.
`algebra.absolute_value.interpret` | `analysis.expanded.t52.s1` | Исследуется ряд модулей.
`analysis.series.s8` | `analysis.expanded.t52.s2` | Нужна сходимость без абсолютной сходимости.
`analysis.series.s1` | `analysis.expanded.t53.s1` | Контролируют частичные суммы до и после перестановки.
`algebra.sigma.indexing` | `analysis.expanded.t53.s3` | Индексы сомножителей имеют фиксированную сумму.
`analysis.seq_limit.s6` | `analysis.function_series.s1` | При фиксированном аргументе остаётся числовая последовательность.
`logic.quantifiers.scope` | `analysis.function_series.s2` | Порог выбирают одновременно для всех точек.
`analysis.function_series.s2` | `analysis.function_series.s3` | Одна верхняя грань ошибки контролирует всю область.
`analysis.bounds.s4` | `analysis.function_series.s3` | Одна верхняя грань ошибки контролирует всю область.
`analysis.function_series.s2` | `analysis.function_series.s4` | Нарушают условие общего порога.
`analysis.series.s1` | `analysis.function_series.s5` | Числовые мажоранты образуют сходящийся ряд.
`analysis.reals.s4` | `analysis.function_series.s6` | Оценивают два равномерных отклонения и разность значений непрерывной функции.
`analysis.function_series.s2` | `analysis.function_series.s6` | Оценивают два равномерных отклонения и разность значений непрерывной функции.
`analysis.function_series.s3` | `analysis.function_series.s7` | Для интеграла остатка используют общую оценку на отрезке.
`analysis.riemann.s9` | `analysis.function_series.s7` | Для интеграла остатка используют общую оценку на отрезке.
`analysis.seq_limit.s1` | `analysis.expanded.t55.s1` | Порог допускается выбирать для фиксированного аргумента.
`analysis.bounds.s4` | `analysis.expanded.t55.s2` | Супремум ошибки должен стремиться к нулю.
`analysis.function_series.s2` | `analysis.expanded.t55.s2` | Супремум ошибки должен стремиться к нулю.
`analysis.function_series.s2` | `analysis.expanded.t55.s3` | Нарушают равномерность по точкам.
`analysis.cauchy.s5` | `analysis.expanded.t56.s2` | Условие на хвост применяют с общим порогом по области.
`analysis.series.s1` | `analysis.expanded.t56.s3` | Выделяют аргументы со сходящимся числовым рядом.
`analysis.function_series.s2` | `analysis.expanded.t57.s1` | Из равномерной оценки получают непрерывность в точке.
`analysis.continuity.s1` | `analysis.expanded.t57.s1` | Из равномерной оценки получают непрерывность в точке.
`logic.counterexample.construct` | `analysis.expanded.t57.s4` | Контрпример должен нарушать допустимость обмена пределов.
`analysis.series.s1` | `analysis.power_series.s2` | На каждом конце исследуют числовой ряд.
`analysis.series.s4` | `analysis.power_series.s3` | Внутри радиуса модули сравнивают с геометрической мажорантой.
`algebra.sigma.indexing` | `analysis.power_series.s4` | При дифференцировании смещают индекс и меняют коэффициент.
`algebra.sigma.indexing` | `analysis.power_series.s5` | Интегрирование меняет степень и делитель.
`analysis.expanded.t28.s1` | `analysis.expanded.t59.s1` | Для общего коэффициента требуется производная порядка n.
`analysis.expanded.t28.s4` | `analysis.expanded.t59.s4` | Гладкость сохраняется при нарушении аналитичности.
`logic.quantifiers.scope` | `analysis.expanded.t60.s1` | Для семейства один радиус работает для всех функций в точке.
`analysis.expanded.t60.s1` | `analysis.expanded.t60.s2` | Отрицают общий для семейства контроль.
`analysis.expanded.t60.s1` | `analysis.expanded.t60.s3` | Проверяют равностепенную непрерывность семейства.
`linalg.t26.s1` | `analysis.expanded.t61.s2` | Нули попарных скалярных произведений отделяют гармоники.
`sets.notation.set_builder` | `analysis.multivariable.s1` | Допустимые наборы аргументов задают условиями на точки.
`analysis.functions.s3` | `analysis.multivariable.s2` | Уровень соответствует сечению графика.
`linalg.t25.s2` | `analysis.multivariable.s3` | Отклонение контролируется нормой смещения.
`linalg.t25.s2` | `analysis.expanded.t63.s1` | Аргумент ограничивается по норме.
`algebra.function_definition.evaluate` | `analysis.multiderivative.s1` | Остальные аргументы фиксируются как параметры.
`analysis.multiderivative.s3` | `analysis.multiderivative.s2` | Проверяют полную дифференцируемость и собирают компоненты градиента.
`analysis.expanded.t65.s2` | `analysis.multiderivative.s2` | Проверяют полную дифференцируемость и собирают компоненты градиента.
`analysis.expanded.t66.s3` | `analysis.multiderivative.s3` | Остаток должен быть мал по сравнению с нормой шага.
`linalg.t3.s1` | `analysis.multiderivative.s4` | Матрицы производных должны иметь согласованные размеры.
`analysis.expanded.t67.s1` | `analysis.multiderivative.s4` | Матрицы производных должны иметь согласованные размеры.
`analysis.expanded.t65.s2` | `analysis.multiderivative.s5` | Решают уравнение для градиента и проверяют форму вторых производных.
`analysis.expanded.t69.s3` | `analysis.multiderivative.s5` | Решают уравнение для градиента и проверяют форму вторых производных.
`linalg.t40.s3` | `analysis.multiderivative.s5` | Решают уравнение для градиента и проверяют форму вторых производных.
`analysis.multiderivative.s1` | `analysis.multiderivative.s6` | В примере частные производные есть, линейного приближения нет.
`analysis.multiderivative.s3` | `analysis.multiderivative.s6` | В примере частные производные есть, линейного приближения нет.
`analysis.multiderivative.s1` | `analysis.expanded.t65.s2` | Компоненты градиента являются частными производными.
`analysis.expanded.t65.s2` | `analysis.expanded.t65.s3` | Для дифференцируемой функции используют направление ненулевого градиента.
`analysis.multivariable.s2` | `analysis.expanded.t65.s4` | Градиент задаёт нормаль в регулярной точке уровня.
`analysis.expanded.t65.s2` | `analysis.expanded.t65.s4` | Градиент задаёт нормаль в регулярной точке уровня.
`analysis.expanded.t66.s3` | `analysis.expanded.t66.s1` | Определение требует малости нормированного остатка.
`linalg.t25.s2` | `analysis.expanded.t66.s3` | Отношение ошибки к длине приращения должно исчезать.
`analysis.asymptotic.s2` | `analysis.expanded.t66.s3` | Отношение ошибки к длине приращения должно исчезать.
`analysis.multiderivative.s1` | `analysis.expanded.t66.s4` | Пример сохраняет частные производные при отсутствии дифференциала.
`analysis.multiderivative.s3` | `analysis.expanded.t66.s4` | Пример сохраняет частные производные при отсутствии дифференциала.
`analysis.multiderivative.s1` | `analysis.expanded.t67.s1` | По строкам собирают частные производные компонент.
`linalg.t18.s1` | `analysis.expanded.t67.s2` | Линейная часть приращения сохраняет линейные комбинации.
`analysis.expanded.t67.s2` | `analysis.expanded.t67.s3` | Проверяют существование линейной части с малым остатком.
`linalg.t22.s3` | `analysis.expanded.t68.s2` | Матрица композиции производных есть произведение матриц.
`analysis.expanded.t68.s1` | `analysis.expanded.t68.s4` | Правило последовательно применяют к вложенным отображениям.
`analysis.multiderivative.s1` | `analysis.expanded.t69.s1` | Дифференцируют по разным координатам последовательно.
`analysis.expanded.t69.s1` | `analysis.expanded.t69.s3` | Вне диагонали стоят смешанные производные.
`analysis.expanded.t69.s4` | `analysis.expanded.t70.s1` | Квадратичный член задаёт второй дифференциал.
`analysis.multiderivative.s1` | `analysis.expanded.t70.s2` | Коэффициенты получают дифференцированием по координатам.
`analysis.taylor.s1` | `analysis.expanded.t70.s4` | На прямой используется одномерная формула Тейлора.
`linalg.t40.s3` | `analysis.expanded.t71.s2` | Знак формы определяет тип невырожденной точки.
`analysis.expanded.t65.s2` | `analysis.expanded.t72.s1` | Связывают градиенты цели и ограничений.
`linalg.t20.s1` | `analysis.expanded.t72.s2` | Проверяют полноту ранга ограничений.
`analysis.expanded.t67.s1` | `analysis.expanded.t73.s1` | Проверяют невырожденность производной.
`logic.counterexample.construct` | `analysis.expanded.t73.s4` | Пример сохраняет локальную обратимость при нарушении глобальной.
`analysis.expanded.t73.s3` | `analysis.expanded.t73.s4` | Пример сохраняет локальную обратимость при нарушении глобальной.
`analysis.expanded.t67.s1` | `analysis.expanded.t74.s1` | Проверяют блок производной по зависимым переменным.
`analysis.expanded.t74.s1` | `analysis.expanded.t74.s3` | Выбирают блок с выполненными условиями разрешимости.
`logic.counterexample.construct` | `analysis.expanded.t74.s4` | Сохраняют вырождение и проверяют требуемое нарушение.
`analysis.multiple_integrals.s1` | `analysis.multiple_integrals.s3` | Ту же область описывают сечениями в другом порядке.
`analysis.expanded.t77.s2` | `analysis.multiple_integrals.s4` | Меняют область и элемент объёма.
`analysis.expanded.t77.s1` | `analysis.multiple_integrals.s4` | Меняют область и элемент объёма.
`analysis.multiple_integrals.s1` | `analysis.expanded.t76.s1` | Границы сечений становятся пределами интегрирования.
`analysis.expanded.t76.s1` | `analysis.expanded.t76.s2` | Переписывают границы в обратном порядке.
`analysis.expanded.t67.s1` | `analysis.expanded.t77.s1` | Якобиан есть определитель матрицы производных.
`linalg.t8.s1` | `analysis.expanded.t77.s1` | Якобиан есть определитель матрицы производных.
`algebra.trig.unit_circle` | `analysis.expanded.t77.s3` | Полярное преобразование задаёт координаты через синус и косинус.
`algebra.trig.unit_circle` | `analysis.expanded.t77.s4` | Угловые координаты переводят в декартовы тригонометрическими функциями.
`analysis.expanded.t78.s2` | `analysis.expanded.t78.s3` | Суммируют внутреннее изменение и вклады подвижных концов.
`analysis.ftc.s5` | `analysis.expanded.t78.s3` | Суммируют внутреннее изменение и вклады подвижных концов.
`analysis.improper.s1` | `analysis.expanded.t78.s4` | Предел усечённых интегралов контролируют равномерно по параметру.
`analysis.function_series.s2` | `analysis.expanded.t78.s4` | Предел усечённых интегралов контролируют равномерно по параметру.
`analysis.integral_apps.s4` | `analysis.expanded.t79.s1` | Элемент длины взвешивается значением функции.
`analysis.expanded.t36.s1` | `analysis.expanded.t79.s2` | Компоненты формы берут вдоль параметризованной кривой.
`analysis.expanded.t80.s1` | `analysis.expanded.t80.s2` | Подынтегральную функцию умножают на элемент площади.
`analysis.expanded.t80.s4` | `analysis.expanded.t80.s3` | Знак потока зависит от выбранной нормали.
`analysis.expanded.t79.s2` | `analysis.expanded.t81.s4` | Циркуляция есть интеграл поля вдоль замкнутой кривой.
`analysis.multiderivative.s1` | `analysis.expanded.t82.s1` | Суммируют производные соответствующих компонент.
`analysis.multiderivative.s1` | `analysis.expanded.t82.s2` | Компоненты ротора задаются разностями производных.
`analysis.expanded.t69.s2` | `analysis.expanded.t82.s4` | Сокращение смешанных членов требует перестановочности производных.
`analysis.expanded.t65.s2` | `analysis.expanded.t83.s2` | Градиент найденной функции должен совпасть с полем.
`analysis.expanded.t84.s1` | `analysis.expanded.t84.s2` | Условия сверяют с формулировкой Грина.
`analysis.expanded.t84.s2` | `analysis.expanded.t84.s3` | До замены проверяют поле и границу.
`analysis.expanded.t80.s4` | `analysis.expanded.t85.s2` | Направление обхода определяет выбранная нормаль.
`analysis.expanded.t85.s2` | `analysis.expanded.t85.s3` | Ориентация контура должна соответствовать поверхности.
`analysis.expanded.t86.s1` | `analysis.expanded.t86.s2` | Для перехода к объёму проверяют условия формулы.
`analysis.expanded.t86.s2` | `analysis.expanded.t86.s3` | Интегрируют дивергенцию по области при выполнении условий.
`analysis.expanded.t82.s1` | `analysis.expanded.t86.s3` | Интегрируют дивергенцию по области при выполнении условий.
`analysis.multiderivative.s1` | `analysis.expanded.t87.s2` | Дифференцируют коэффициенты формы.
`analysis.expanded.t87.s2` | `analysis.expanded.t87.s4` | Для замкнутости проверяют нулевую внешнюю производную.
`analysis.expanded.t87.s3` | `analysis.expanded.t88.s2` | Форму переносят в область параметров карты.
`analysis.expanded.t87.s2` | `analysis.expanded.t88.s4` | Внешняя производная интегрируется с учётом ориентации.
`analysis.expanded.t88.s1` | `analysis.expanded.t88.s4` | Внешняя производная интегрируется с учётом ориентации.
`sets.operations.complement` | `analysis.expanded.t89.s1` | Требуют замкнутость по дополнению и счётному объединению.
`sets.families.union` | `analysis.expanded.t89.s1` | Требуют замкнутость по дополнению и счётному объединению.
`sets.families.union` | `analysis.expanded.t89.s3` | Множества уровня предела задаются счётными операциями.
`sets.families.intersection` | `analysis.expanded.t89.s3` | Множества уровня предела задаются счётными операциями.
`analysis.expanded.t89.s2` | `analysis.expanded.t89.s4` | Простые приближения должны оставаться измеримыми.
`sets.families.union` | `analysis.expanded.t90.s2` | Складывают меры счётного дизъюнктного семейства.
`analysis.expanded.t90.s2` | `analysis.expanded.t90.s3` | Переход к пределу сводится к сумме мер приращений.
`analysis.expanded.t91.s1` | `analysis.expanded.t91.s2` | Используется супремум интегралов простых минорирующих функций.
`logic.counterexample.construct` | `analysis.expanded.t92.s4` | Строят нарушение вывода при снятии гипотезы.
`algebra.absolute_value.interpret` | `analysis.expanded.t93.s2` | В интеграл входит степень модуля.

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
