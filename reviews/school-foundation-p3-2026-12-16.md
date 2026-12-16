# P3 — детализация геометрии, 16.12.2026

Базовый снимок: [7d079d571a7a6dcf61b426ca537f4195de7b1303](https://github.com/olegkozik/knowledge_cartography/commit/7d079d571a7a6dcf61b426ca537f4195de7b1303).
Цель — раздельная диагностика конкретного геометрического действия, не дробление каждой формулы в самостоятельный KPI. Добавлено 66 навыков, старые критерии не изменены; все новые `draft`, `validated=false`. Свидетельство по старому широкому критерию не переносится автоматически на дочерние по смыслу действия. Новые карточки не являются формальными дочерними узлами: схема v2 неизменна.

## Покрытие

| Тема | До | После |
|---|---:|---:|
| Расстояние и радиальные области | 1 | 1 |
| Площади плоских фигур | 2 | 4 |
| Точки, прямые, углы | 2 | 4 |
| Параллельность и перпендикулярность | 2 | 3 |
| Треугольники и равенство | 3 | 11 |
| Окружность и круг | 3 | 11 |
| Геометрические построения и места точек | 2 | 4 |
| Подобие и гомотетия | 2 | 5 |
| Теорема Пифагора | 2 | 4 |
| Четырехугольники и многоугольники | 3 | 8 |
| Тригонометрия треугольника | 3 | 6 |
| Движения плоскости | 2 | 4 |
| Координатная геометрия | 3 | 7 |
| Прямые и плоскости в пространстве | 3 | 15 |
| Многогранники | 3 | 6 |
| Координаты в пространстве | 2 | 4 |
| Тела вращения | 3 | 7 |
| Векторный метод в геометрии | 0 | 3 |

## Источники и границы сверки

- KC v1: [school.json](../data/domains/mathematics/school.json), 47 элементарных узлов geo.*; ниже инвентаризация по существующим ID, не таблица миграции оценок.
- [ФРП 7–9](https://sudact.ru/law/prikaz-minprosveshcheniia-rossii-ot-18052023-n-370/federalnaia-obrazovatelnaia-programma-osnovnogo-obshchego/iii/146/146.6/), [углублённый уровень](https://sudact.ru/law/prikaz-minprosveshcheniia-rossii-ot-18052023-n-370/federalnaia-obrazovatelnaia-programma-osnovnogo-obshchego/iii/147/147.5/); [ФРП 10–11](https://sudact.ru/law/prikaz-minprosveshcheniia-rossii-ot-18052023-n-371/federalnaia-obrazovatelnaia-programma-srednego-obshchego/iii/111/111.8/), [углублённый уровень](https://sudact.ru/law/prikaz-minprosveshcheniia-rossii-ot-18052023-n-371/federalnaia-obrazovatelnaia-programma-srednego-obshchego/iii/112/112.8/). Выборочная тематическая сверка с опубликованным текстом приказов 370/371. Критерии сформулированы самостоятельно; источники в карточках указывают тематический ориентир, не подтверждённое построчное соответствие.
- [England mathematics programmes of study, KS3–4](https://www.gov.uk/government/publications/national-curriculum-in-england-mathematics-programmes-of-study/national-curriculum-in-england-mathematics-programmes-of-study): дополнительная сверка полноты основных направлений. Не приравнивать программы.
- Операции с координатами, векторами, скалярным произведением, нормами и уравнением плоскости уже представлены в линейной алгебре (linalg.topic.t1, linalg.topic.t2); добавлены только действия с геометрическим выводом. Тригонометрические функции и уравнения остаются в алгебре; интегральное вычисление площадей/объёмов — в анализе.

## Новые навыки и границы критериев

| Новый ID | Смежный прежний критерий | Наблюдаемое действие |
|---|---|---|
| `geometry.basics.diagram_constraints` | `geometry.basics.objects` | Перенести данные задачи в обозначения; отличать заданную коллинеарность, порядок точек, равенство или перпендикулярность от визуального впечатления; выявить недостающие условия по допустимой конфигурации. |
| `geometry.basics.segment_additivity` | `geometry.basics.measurements_properties` | Для коллинеарных точек установить, какая лежит между другими, и записать соответствующее равенство длин; различить внутреннее и внешнее деление. |
| `geometry.parallel.angle_converse` | `geometry.parallel.parallelism` | Выделить одну секущую и соответствующую пару углов; установить равенство накрест лежащих или соответственных углов либо сумму односторонних 180° и применить обратный признак, не предполагая параллельность заранее. |
| `geometry.triangles.existence` | `geometry.triangles.angles_sides` | Проверить положительность трёх длин и строгое неравенство для наибольшей стороны; отделить вырожденный случай равенства от треугольника. |
| `geometry.triangles.side_angle_order` | `geometry.triangles.angles_sides` | Сопоставить каждой стороне противоположный угол и обосновать сравнение длин по сравнению углов либо наоборот; отличать это от равенства треугольников. |
| `geometry.triangles.isosceles` | `geometry.triangles.congruence` | По равным сторонам вывести равенство углов при основании или по равным углам установить равные стороны; корректно определить основание. |
| `geometry.triangles.median_intersection` | `geometry.triangles.special_lines` | Установить, что медианы проходят через одну точку, и применить отношение 2:1, отсчитывая большую часть от вершины; восстановить нужные длины. |
| `geometry.triangles.bisector_ratio` | `geometry.triangles.special_lines` | Для внутренней биссектрисы записать отношение частей противоположной стороны к отношению прилежащих сторон, соблюсти соответствие и найти неизвестный отрезок. |
| `geometry.triangles.perpendicular_bisectors` | `geometry.triangles.special_lines` | Использовать пересечение серединных перпендикуляров как точку, равноудалённую от вершин; определить её положение, в том числе вне тупоугольного треугольника. |
| `geometry.triangles.incenter` | `geometry.triangles.special_lines` | Обосновать пересечение внутренних биссектрис как точку, равноудалённую от сторон; провести радиус перпендикулярно стороне. |
| `geometry.triangles.orthocenter` | `geometry.triangles.special_lines` | Провести высоты к прямым, содержащим стороны; найти их пересечение и различить расположение ортоцентра для острого, прямого и тупого треугольников. |
| `geometry.circle.chord_distance` | `geometry.circle.elements_tangents` | Использовать перпендикуляр из центра к хорде для её деления пополам; сопоставить равные хорды и равные расстояния от центра. |
| `geometry.circle.tangent_test` | `geometry.circle.elements_tangents` | Проверить принадлежность точки окружности и перпендикулярность радиуса прямой в этой точке; применить равенство длин касательных из одной внешней точки. |
| `geometry.circle.inscribed_arc` | `geometry.circle.inscribed_angles_figures` | Выделить дугу, не содержащую вершину угла; связать её градусную меру с вписанным углом, включая угол, опирающийся на диаметр. |
| `geometry.circle.chord_tangent_angle` | `geometry.circle.inscribed_angles_figures` | Соотнести выбранный угол между лучом касательной и хордой с соответствующей дугой или вписанным углом; учесть дополнительный угол. |
| `geometry.circle.cyclic_quadrilateral` | `geometry.circle.inscribed_angles_figures` | Для невырожденного выпуклого четырёхугольника применить сумму противоположных углов 180° или обратный признак через равные углы, опирающиеся на одну хорду; проверить расположение вершин. |
| `geometry.circle.tangential_quadrilateral` | `geometry.circle.elements_tangents` | Вывести равенство сумм противоположных сторон из равенства касательных из каждой вершины; применять необходимое условие без необоснованного обратного вывода для произвольной фигуры. |
| `geometry.circle.power_of_point` | `geometry.circle.elements_tangents` | При пересечении хорд внутри окружности или секущих и касательной из внешней точки записать произведения длин с правильными концами; для касательной использовать квадрат её длины. |
| `geometry.circle.intersecting_chord_angles` | `geometry.circle.inscribed_angles_figures` | Различить вершину внутри и вне окружности; выбрать соответствующие дуги и использовать полусумму или полуразность их мер соответственно. |
| `geometry.construction.locus_both_directions` | `geometry.construction.loci` | Доказать необходимость и достаточность условия принадлежности искомому месту, например для равноудалённости от двух точек; учесть вырожденные случаи и ограничения области. |
| `geometry.construction.construction_feasibility` | `geometry.construction.compass_straightedge` | Свести построение к пересечению определённых прямых или окружностей; проверить число пересечений, отличить симметричные решения от совпадающих и обосновать полноту. |
| `geometry.similarity.intercept_theorem` | `geometry.similarity.scale_proportions` | Распознать параллельные прямые, пересекающие стороны угла или две секущие, записать отношения соответствующих отрезков; при обратном выводе проверить условия конфигурации. |
| `geometry.similarity.homothety_center` | `geometry.similarity.scale_proportions` | Соотнести пары соответствующих точек с общим центром, определить коэффициент по направлению и отношению расстояний; различить отрицательный и положительный коэффициенты. |
| `geometry.similarity.similarity_dimensions` | `geometry.similarity.scale_proportions` | При подобии с положительным масштабом k использовать k, k² и k³ для соответствующих величин; объяснить различие показателей и восстановить масштаб из отношения площадей или объёмов. |
| `geometry.pythagoras.altitude_projections` | `geometry.pythagoras.apply` | Обозначить проекции катетов на гипотенузу и высоту к ней; вывести или применить отношения из подобия: квадрат катета равен произведению гипотенузы на его проекцию, квадрат высоты — произведению проекций. |
| `geometry.pythagoras.proof_by_area` | `geometry.pythagoras.apply` | Представить одну и ту же площадь двумя разбиениями либо вывести равенство квадратов сторон из подобия прямоугольных треугольников; не использовать доказываемую теорему в посылках. |
| `geometry.quadrilaterals.parallelogram_test` | `geometry.quadrilaterals.parallelogram_types` | Выбрать достаточный признак по данным о противоположных сторонах или диагоналях и доказать его условия; не подменять признак одним необходимым свойством. |
| `geometry.quadrilaterals.special_diagonals` | `geometry.quadrilaterals.parallelogram_types` | У уже установленного параллелограмма по равенству или перпендикулярности диагоналей вывести прямоугольник или ромб; для квадрата проверить оба свойства. |
| `geometry.quadrilaterals.triangle_midline` | `geometry.quadrilaterals.trapezoid_midlines` | Проверить, что концы отрезка являются серединами двух сторон; вывести параллельность третьей стороне и отношение длин 1:2; при обратном выводе учесть принадлежность точки стороне. |
| `geometry.quadrilaterals.trapezoid_isosceles` | `geometry.quadrilaterals.trapezoid_midlines` | Для трапеции с неравными основаниями установить равенство боковых сторон, углов при одном основании или диагоналей по подходящему признаку; различать основания и боковые стороны. |
| `geometry.quadrilaterals.regular_polygon_radius` | `geometry.quadrilaterals.polygon_angles` | Разбить правильный n-угольник на равные центральные треугольники; использовать угол 360°/n и связь стороны, апофемы и радиуса для нахождения элементов. |
| `geometry.area.equal_base_height` | `geometry.area.composite_figures` | Для треугольников с общей высотой сравнить основания, с общим основанием — высоты; при равенстве площадей обосновать равенство соответствующих величин при ненулевом общем множителе. |
| `geometry.area.incircle_area` | `geometry.area.basic_formulas` | Разбить треугольник от центра вписанной окружности на три треугольника общей высоты r и получить S=pr, где p — полупериметр; применять формулу для неизвестной величины. |
| `geometry.trig_triangle.sine_ambiguity` | `geometry.trig_triangle.triangle_solving` | При заданных двух сторонах и угле, не заключённом между ними, проверить допустимость отношения синусов и оба возможных угла B и 180°−B; исключить варианты, нарушающие сумму углов. |
| `geometry.trig_triangle.circumradius_sine` | `geometry.trig_triangle.triangle_solving` | Сопоставить стороне противоположный угол и применить a/sin A=2R; проверить положительность и геометрическую допустимость найденного радиуса. |
| `geometry.trig_triangle.cosine_angle_type` | `geometry.trig_triangle.triangle_solving` | Использовать теорему косинусов для определения знака косинуса противоположного угла; корректно различать острый, прямой и тупой угол. |
| `geometry.transforms.axis_center_recovery` | `geometry.transforms.symmetry_translation` | По двум или более парам соответствующих точек определить возможную ось отражения, центр поворота либо вектор переноса; проверить найденное движение на всех заданных парах. |
| `geometry.transforms.symmetry_proof` | `geometry.transforms.invariants` | Найти движение, переводящее элементы фигуры друг в друга, обосновать соответствие и вывести равенство нужных длин или углов, а не только сослаться на симметричный рисунок. |
| `geometry.coord.line_incidence` | `geometry.coord.line_circle` | Подставить координаты в уравнение прямой и проверить его; при составлении по двум различным точкам учесть вертикальный случай и исключить вырожденные коэффициенты. |
| `geometry.coord.circle_equation` | `geometry.coord.line_circle` | Привести квадратное уравнение окружности к сумме квадратов переносом и выделением полных квадратов; различить положительный, нулевой и отрицательный квадрат радиуса. |
| `geometry.coord.line_circle_intersection` | `geometry.coord.line_circle` | Решить совместно уравнения либо сравнить расстояние от центра до прямой с радиусом; различить две, одну и ноль точек пересечения. |
| `geometry.coord.coordinate_proof` | `geometry.coord.line_circle` | Выбрать систему координат, не сужающую исходную конфигурацию, выразить заданные отношения и вывести целевое равенство или принадлежность; проверить особые случаи деления на ноль. |
| `geometry.solid_rel.plane_determination` | `geometry.solid_rel.relative_positions` | Выбрать достаточные данные для единственной плоскости: три неколлинеарные точки, прямая и внешняя точка, две пересекающиеся или две различные параллельные прямые; проверить невырожденность. |
| `geometry.solid_rel.skew_lines` | `geometry.solid_rel.relative_positions` | Установить отсутствие общей плоскости для скрещивающихся прямых, отличая их от непересекающихся компланарных; не полагаться на вид проекции. |
| `geometry.solid_rel.line_plane_parallel` | `geometry.solid_rel.relative_positions` | Найти в плоскости прямую, параллельную данной, и проверить, что данная прямая не лежит в плоскости; сделать вывод по признаку. |
| `geometry.solid_rel.planes_parallel` | `geometry.solid_rel.relative_positions` | Установить параллельность двух пересекающихся прямых одной плоскости соответствующим пересекающимся прямым другой и исключить совпадение плоскостей. |
| `geometry.solid_rel.line_plane_perpendicular` | `geometry.solid_rel.perpendicular_projections` | Проверить перпендикулярность прямой двум пересекающимся прямым плоскости в точке её пересечения с плоскостью; объяснить, почему одной прямой недостаточно. |
| `geometry.solid_rel.planes_perpendicular` | `geometry.solid_rel.perpendicular_projections` | Выделить прямую одной плоскости, перпендикулярную другой, и применить признак; при вычислении двугранного угла построить линейный угол. |
| `geometry.solid_rel.three_perpendiculars` | `geometry.solid_rel.perpendicular_projections` | Выделить наклонную, её ортогональную проекцию и прямую плоскости через основание наклонной; использовать прямую или обратную теорему с проверкой условий. |
| `geometry.solid_rel.line_plane_angle` | `geometry.solid_rel.perpendicular_projections` | Построить ортогональную проекцию наклонной и определить острый или нулевой угол между ними; для перпендикулярной прямой выделить случай 90°. |
| `geometry.solid_rel.dihedral_angle` | `geometry.solid_rel.perpendicular_projections` | В обеих гранях из одной точки ребра провести лучи, перпендикулярные ребру; различить выбранный двугранный угол и меньший угол между плоскостями. |
| `geometry.solid_rel.point_plane_distance` | `geometry.solid_rel.perpendicular_projections` | Определить основание перпендикуляра и вычислить длину перпендикуляра; отличить её от длины наклонной или произвольного отрезка до плоскости. |
| `geometry.solid_rel.skew_distance` | `geometry.solid_rel.perpendicular_projections` | Выделить общий перпендикуляр либо плоскость через одну прямую, параллельную другой; обосновать сведение к расстоянию и вычислить его. |
| `geometry.solid_rel.section_trace` | `geometry.solid_rel.sections` | Найти две различные общие точки секущей плоскости и плоскости грани, провести их прямую и ограничить её ребрами грани; продолжать по смежным граням до замыкания сечения. |
| `geometry.polyhedra.prism_height` | `geometry.polyhedra.structure` | Построить или определить перпендикулярное расстояние между плоскостями оснований; для наклонной призмы не считать боковое ребро высотой без основания. |
| `geometry.polyhedra.pyramid_slant_height` | `geometry.polyhedra.structure` | Для правильной пирамиды выделить соответствующие прямоугольные треугольники с высотой основания или радиусом; вычислить нужный элемент, не смешивая апофему и высоту. |
| `geometry.polyhedra.truncated_pyramid` | `geometry.polyhedra.volume` | При параллельном основанию сечении восстановить масштаб и соответствующие высоты; получить объём усечённой пирамиды как разность объёмов подобных пирамид. |
| `geometry.spatial_coord.plane_incidence` | `geometry.spatial_coord.angles_planes` | Подставить координаты в уравнение плоскости с ненулевой нормалью или проверить совместность параметрической записи; использовать это для проверки компланарности заданных точек. |
| `geometry.spatial_coord.coordinate_point_plane_distance` | `geometry.spatial_coord.angles_planes` | Для плоскости Ax+By+Cz+D=0 с ненулевой нормалью использовать модуль значения левой части в точке, делённый на длину нормали; объяснить роль нормировки. |
| `geometry.solids_round.axial_sections` | `geometry.solids_round.cylinder_cone` | Определить форму осевого сечения прямого кругового цилиндра или конуса и сечения параллельно основанию; связать элементы сечения с радиусом и высотой тела. |
| `geometry.solids_round.cone_slant_height` | `geometry.solids_round.cylinder_cone` | В осевом сечении выделить прямоугольный треугольник из радиуса, высоты и образующей; использовать правильный элемент в площади боковой поверхности. |
| `geometry.solids_round.sphere_section_radius` | `geometry.solids_round.sphere_ball` | По радиусу шара R и расстоянию d от центра до плоскости определить радиус сечения sqrt(R²−d²) при d<R; разобрать касание и отсутствие пересечения. |
| `geometry.solids_round.frustum_cone` | `geometry.solids_round.cylinder_cone` | Восстановить высоту исходного прямого конуса по радиусам и высоте усечённого; вычислить объём разностью объёмов либо равносильной формулой; выделить цилиндрический случай отдельно. |
| `geometry.vector_method.collinearity_proof` | `linalg.vectors.collinearity, linalg.vectors.add` | Выразить направленные отрезки через общие векторы и получить пропорциональность ненулевых направлений; сделать геометрический вывод с учётом совпадающих точек. |
| `geometry.vector_method.division_ratio` | `linalg.vectors.coordinates, linalg.vectors.scale` | Записать радиус-вектор точки, делящей отрезок в заданном отношении, как аффинную комбинацию концов; различать внутреннее и внешнее деление и проверить сумму коэффициентов. |
| `geometry.vector_method.geometric_vector_identity` | `linalg.vectors.add, linalg.vectors.geometric_operations` | Перевести условие о серединах, параллелограмме или пересечении отрезков в равенства направленных отрезков; вывести целевое отношение и интерпретировать его в исходной фигуре. |

## Инвентаризация узлов геометрии v1

Сопоставление по исходным локаторам и существующей структуре, без заявления полной семантической эквивалентности.

| v1 | Действующая карточка или область |
|---|---|
| `geo.area.basic_formulas` | geometry.area.basic_formulas |
| `geo.area.composite_figures` | geometry.area.composite_figures |
| `geo.basics.objects` | geometry.basics.objects |
| `geo.basics.measurements_properties` | geometry.basics.measurements_properties |
| `geo.parallel.parallelism` | geometry.parallel.parallelism |
| `geo.parallel.perpendicularity` | geometry.parallel.perpendicularity |
| `geo.triangles.angles_sides` | geometry.triangles.angles_sides |
| `geo.triangles.congruence` | geometry.triangles.congruence |
| `geo.triangles.special_lines` | geometry.triangles.special_lines |
| `geo.circle.elements_tangents` | geometry.circle.elements_tangents |
| `geo.circle.inscribed_angles_figures` | geometry.circle.inscribed_angles_figures |
| `geo.circle.length_area` | geometry.circle.length_area |
| `geo.construction.compass_straightedge` | geometry.construction.compass_straightedge |
| `geo.construction.loci` | geometry.construction.loci |
| `geo.similarity.similarity_criteria` | geometry.similarity.similarity_criteria |
| `geo.similarity.scale_proportions` | geometry.similarity.scale_proportions |
| `geo.pythagoras.right_triangle` | geometry.pythagoras.apply |
| `geo.pythagoras.converse` | geometry.pythagoras.converse |
| `geo.quadrilaterals.parallelogram_types` | geometry.quadrilaterals.parallelogram_types |
| `geo.quadrilaterals.trapezoid_midlines` | geometry.quadrilaterals.trapezoid_midlines |
| `geo.quadrilaterals.polygon_angles` | geometry.quadrilaterals.polygon_angles |
| `geo.trig_triangle.side_ratios` | geometry.trig_triangle.side_ratios |
| `geo.trig_triangle.triangle_solving` | geometry.trig_triangle.triangle_solving |
| `geo.trig_triangle.trigonometric_areas` | geometry.trig_triangle.trigonometric_areas |
| `geo.transforms.symmetry_translation` | geometry.transforms.symmetry_translation |
| `geo.transforms.invariants` | geometry.transforms.invariants |
| `geo.coord.distance_midpoint` | geometry.coord.distance + geometry.coord.midpoint |
| `geo.coord.line_circle` | geometry.coord.line_circle |
| `geo.solid_rel.relative_positions` | geometry.solid_rel.relative_positions |
| `geo.solid_rel.perpendicular_projections` | geometry.solid_rel.perpendicular_projections |
| `geo.solid_rel.sections` | geometry.solid_rel.sections |
| `geo.polyhedra.structure` | geometry.polyhedra.structure |
| `geo.polyhedra.surface_area` | geometry.polyhedra.surface_area |
| `geo.polyhedra.volume` | geometry.polyhedra.volume |
| `geo.trig.radians_unit_circle` | math.algebra: тригонометрия; сверка конкретных критериев отдельно, не копировать в геометрию |
| `geo.trig.function_graphs` | math.algebra: тригонометрия; сверка конкретных критериев отдельно, не копировать в геометрию |
| `geo.trig.inverse_functions` | math.algebra: тригонометрия; сверка конкретных критериев отдельно, не копировать в геометрию |
| `geo.trig_id.basic_identities` | math.algebra: тригонометрия; сверка конкретных критериев отдельно, не копировать в геометрию |
| `geo.trig_id.addition_reduction_formulas` | math.algebra: тригонометрия; сверка конкретных критериев отдельно, не копировать в геометрию |
| `geo.spatial_coord.distance_3d` | geometry.spatial_coord.distance_3d |
| `geo.spatial_coord.angles_planes` | geometry.spatial_coord.angles_planes |
| `geo.trig_eq.basic_equations` | math.algebra: тригонометрия; сверка конкретных критериев отдельно, не копировать в геометрию |
| `geo.trig_eq.composite_equations` | math.algebra: тригонометрия; сверка конкретных критериев отдельно, не копировать в геометрию |
| `geo.trig_eq.inequalities` | math.algebra: тригонометрия; сверка конкретных критериев отдельно, не копировать в геометрию |
| `geo.solids_round.cylinder_cone` | geometry.solids_round.cylinder_cone |
| `geo.solids_round.sphere_ball` | geometry.solids_round.sphere_ball |
| `geo.solids_round.composite_solids` | geometry.solids_round.composite_solids |

## Проверки и остаток

Проверены JSON, уникальность всех ID навыков/тем, уникальность заголовков геометрии, точная неизменность всех 1385 прежних карточек, других категорий и 130 рёбер графа, разрешимость концов рёбер, идентичность встроенного JSON в HTML. Программные проверки в среде GitHub-инструмента; Python-валидатор, браузер и LS локально не запускались. Не изменены банки, личная база, промпты и форматы. Полная внешняя сверка Mathua, Imaginesis, Learning Commons, Coherence Map, Eedi, семантическое сопоставление оставшихся узлов v1 за пределами геометрии, независимая экспертная валидация и проверка на задачах остаются открытыми. Дополнительные связи P2/P3 следует согласовать после проверки реальных задач; в этой правке граф не расширяется.
