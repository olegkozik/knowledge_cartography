# P3 — граф предпосылок геометрии, 16.12.2026

База: b9c85b004c022d8e370cb85fb8d4f572e117178e. Продолжение [P2](school-foundation-p2-2026-12-16.md) и [P3](school-foundation-p3-2026-12-16.md). Рассмотрены критерии всех 107 навыков геометрии. Связь — кандидат содержательной предпосылки, не правило допуска и не перенос оценки. У общих карточек с несколькими действиями ребро может относиться к конкретному компоненту критерия; не считать весь широкий навык доказанным блокером. Внешние каталоги и независимые задачи в этом проходе не сверялись. Схема не менялась.

## Итоги

- 129 новых прямых рёбер, 134 связей с участием геометрии, из них 29 межкатегориальных; 101/107 навыков геометрии участвуют в графе, 94 имеют входящие предпосылки.
- В KC 259 рёбер, 253/1451 навыков с любой связью. Все 130 прежних рёбер сохранены; ранее существовавшие связи не переоценены полностью.
- 49 условных кандидатов только в ревью. 0 предложений не добавлены.

## Новые прямые связи

| Цель | Предпосылка | Компонент критерия, обосновывающий связь |
|---|---|---|
| `geometry.basics.measurements_properties` | `geometry.basics.objects` | виды углов и отрезков |
| `geometry.basics.diagram_constraints` | `geometry.basics.objects` | распознавание обозначаемых объектов |
| `geometry.basics.segment_additivity` | `geometry.basics.objects` | точки и принадлежность отрезку |
| `geometry.parallel.parallelism` | `geometry.basics.measurements_properties` | угловые меры |
| `geometry.parallel.perpendicularity` | `geometry.basics.objects` | прямой угол |
| `geometry.parallel.angle_converse` | `geometry.parallel.parallelism` | пары углов при секущей |
| `geometry.triangles.angles_sides` | `geometry.basics.measurements_properties` | угловые меры и длины |
| `geometry.triangles.congruence` | `geometry.basics.objects` | соответствие сторон и углов |
| `geometry.triangles.special_lines` | `geometry.basics.objects` | отрезки и лучи |
| `geometry.triangles.existence` | `geometry.triangles.angles_sides` | неравенство треугольника |
| `geometry.triangles.side_angle_order` | `geometry.basics.measurements_properties` | сравнение длин и углов |
| `geometry.triangles.isosceles` | `geometry.basics.objects` | стороны и углы при основании |
| `geometry.triangles.median_intersection` | `geometry.triangles.special_lines` | распознавание медиан |
| `geometry.triangles.median_intersection` | `arithmetic.ratios.ratios_scale` | отношение 2 к 1 |
| `geometry.triangles.bisector_ratio` | `geometry.triangles.special_lines` | внутренняя биссектриса |
| `geometry.triangles.bisector_ratio` | `arithmetic.ratios.proportions` | нахождение отрезка из пропорции |
| `geometry.triangles.perpendicular_bisectors` | `geometry.parallel.perpendicularity` | перпендикуляр к стороне |
| `geometry.triangles.incenter` | `geometry.triangles.special_lines` | внутренние биссектрисы |
| `geometry.triangles.incenter` | `geometry.parallel.perpendicularity` | радиус перпендикулярен стороне |
| `geometry.triangles.orthocenter` | `geometry.triangles.special_lines` | высоты |
| `geometry.triangles.orthocenter` | `geometry.parallel.perpendicularity` | высота перпендикулярна прямой стороны |
| `geometry.circle.elements_tangents` | `geometry.basics.objects` | прямые и отрезки |
| `geometry.circle.inscribed_angles_figures` | `geometry.basics.measurements_properties` | меры углов |
| `geometry.circle.chord_distance` | `geometry.circle.elements_tangents` | радиус и хорда |
| `geometry.circle.chord_distance` | `geometry.parallel.perpendicularity` | расстояние до хорды |
| `geometry.circle.tangent_test` | `geometry.circle.elements_tangents` | свойства касательной |
| `geometry.circle.tangent_test` | `geometry.parallel.perpendicularity` | перпендикулярность радиусу |
| `geometry.circle.inscribed_arc` | `geometry.circle.inscribed_angles_figures` | соотношение вписанного и центрального углов |
| `geometry.circle.chord_tangent_angle` | `geometry.circle.inscribed_arc` | соответствие дуги и угла |
| `geometry.circle.chord_tangent_angle` | `geometry.circle.elements_tangents` | касательная и хорда |
| `geometry.circle.cyclic_quadrilateral` | `geometry.circle.inscribed_arc` | углы на одной хорде |
| `geometry.circle.tangential_quadrilateral` | `geometry.circle.tangent_test` | равенство касательных из вершины |
| `geometry.circle.power_of_point` | `geometry.circle.elements_tangents` | хорды секущие и касательные |
| `geometry.circle.power_of_point` | `arithmetic.powers.evaluate` | квадрат касательной |
| `geometry.circle.intersecting_chord_angles` | `geometry.circle.inscribed_arc` | связь углов и дуг |
| `geometry.construction.compass_straightedge` | `geometry.basics.objects` | построение прямых отрезков и углов |
| `geometry.construction.locus_both_directions` | `geometry.construction.loci` | искомое множество точек |
| `geometry.construction.locus_both_directions` | `logic.direct_proof.biconditional` | необходимость и достаточность |
| `geometry.construction.construction_feasibility` | `geometry.construction.compass_straightedge` | допустимые построения |
| `geometry.construction.construction_feasibility` | `geometry.construction.loci` | число пересечений геометрических мест |
| `geometry.similarity.similarity_criteria` | `geometry.basics.objects` | соответствие углов и сторон |
| `geometry.similarity.similarity_criteria` | `arithmetic.ratios.ratios_scale` | отношения сторон |
| `geometry.similarity.intercept_theorem` | `geometry.parallel.parallelism` | параллельные прямые и секущие |
| `geometry.similarity.intercept_theorem` | `arithmetic.ratios.ratios_scale` | отношения отрезков |
| `geometry.similarity.homothety_center` | `arithmetic.ratios.ratios_scale` | отношение расстояний |
| `geometry.similarity.homothety_center` | `geometry.basics.segment_additivity` | порядок точек относительно центра |
| `geometry.similarity.similarity_dimensions` | `arithmetic.powers.evaluate` | квадраты и кубы масштаба |
| `geometry.similarity.similarity_dimensions` | `arithmetic.ratios.ratios_scale` | отношения величин |
| `geometry.pythagoras.apply` | `arithmetic.powers.evaluate` | квадраты сторон |
| `geometry.pythagoras.apply` | `geometry.basics.objects` | прямой угол и гипотенуза |
| `geometry.pythagoras.altitude_projections` | `geometry.triangles.special_lines` | высота к гипотенузе |
| `geometry.pythagoras.altitude_projections` | `geometry.similarity.similarity_criteria` | отношения из подобия |
| `geometry.quadrilaterals.parallelogram_types` | `geometry.basics.objects` | стороны диагонали углы |
| `geometry.quadrilaterals.trapezoid_midlines` | `arithmetic.ratios.ratios_scale` | половина длины |
| `geometry.quadrilaterals.polygon_angles` | `geometry.triangles.angles_sides` | сумма углов треугольников |
| `geometry.quadrilaterals.parallelogram_test` | `geometry.quadrilaterals.parallelogram_types` | признаки параллелограмма |
| `geometry.quadrilaterals.special_diagonals` | `geometry.quadrilaterals.parallelogram_types` | свойства установленного параллелограмма |
| `geometry.quadrilaterals.triangle_midline` | `arithmetic.ratios.ratios_scale` | середина и отношение 1 к 2 |
| `geometry.quadrilaterals.trapezoid_isosceles` | `geometry.quadrilaterals.trapezoid_midlines` | основания и боковые стороны |
| `geometry.quadrilaterals.regular_polygon_radius` | `geometry.quadrilaterals.polygon_angles` | правильный многоугольник |
| `geometry.area.composite_figures` | `geometry.area.basic_formulas` | площади частей |
| `geometry.area.equal_base_height` | `geometry.area.basic_formulas` | формула площади треугольника |
| `geometry.area.incircle_area` | `geometry.area.basic_formulas` | сумма площадей |
| `geometry.area.incircle_area` | `geometry.triangles.incenter` | радиусы к сторонам |
| `geometry.trig_triangle.side_ratios` | `geometry.basics.objects` | прямой угол катеты гипотенуза |
| `geometry.trig_triangle.triangle_solving` | `geometry.triangles.angles_sides` | проверка допустимости углов |
| `geometry.trig_triangle.trigonometric_areas` | `geometry.area.basic_formulas` | связь площади с высотой |
| `geometry.trig_triangle.sine_ambiguity` | `geometry.trig_triangle.triangle_solving` | теорема синусов |
| `geometry.trig_triangle.sine_ambiguity` | `algebra.trig.unit_circle` | два угла с одинаковым синусом |
| `geometry.trig_triangle.circumradius_sine` | `geometry.triangles.perpendicular_bisectors` | равноудалённость центра от вершин |
| `geometry.trig_triangle.cosine_angle_type` | `geometry.trig_triangle.triangle_solving` | теорема косинусов |
| `geometry.trig_triangle.cosine_angle_type` | `algebra.trig.unit_circle` | знак косинуса |
| `geometry.transforms.symmetry_translation` | `geometry.basics.objects` | точки и отрезки |
| `geometry.transforms.invariants` | `geometry.transforms.symmetry_translation` | распознавание движения |
| `geometry.transforms.axis_center_recovery` | `geometry.transforms.symmetry_translation` | определение движения |
| `geometry.transforms.symmetry_proof` | `geometry.transforms.invariants` | сохранение длин и углов |
| `geometry.coord.line_incidence` | `geometry.basics.objects` | принадлежность точки прямой |
| `geometry.coord.circle_equation` | `geometry.circle.elements_tangents` | центр и радиус |
| `geometry.coord.line_circle_intersection` | `geometry.coord.line_incidence` | принадлежность прямой |
| `geometry.coord.line_circle_intersection` | `geometry.coord.circle_equation` | принадлежность окружности |
| `geometry.radial.coordinate_regions` | `geometry.coord.distance` | квадрат расстояния |
| `geometry.radial.coordinate_regions` | `arithmetic.intervals.operations` | пересечение ограничений |
| `geometry.solid_rel.relative_positions` | `geometry.basics.objects` | точки и прямые |
| `geometry.solid_rel.plane_determination` | `geometry.solid_rel.relative_positions` | пересекающиеся и параллельные прямые |
| `geometry.solid_rel.skew_lines` | `geometry.solid_rel.plane_determination` | наличие или отсутствие общей плоскости |
| `geometry.solid_rel.line_plane_parallel` | `geometry.solid_rel.relative_positions` | принадлежность и параллельность |
| `geometry.solid_rel.planes_parallel` | `geometry.solid_rel.line_plane_parallel` | направления прямых в плоскостях |
| `geometry.solid_rel.line_plane_perpendicular` | `geometry.parallel.perpendicularity` | перпендикулярность прямых |
| `geometry.solid_rel.line_plane_perpendicular` | `geometry.solid_rel.plane_determination` | две пересекающиеся прямые задают плоскость |
| `geometry.solid_rel.planes_perpendicular` | `geometry.solid_rel.line_plane_perpendicular` | прямая перпендикулярная плоскости |
| `geometry.solid_rel.three_perpendiculars` | `geometry.solid_rel.line_plane_perpendicular` | ортогональная проекция |
| `geometry.solid_rel.line_plane_angle` | `geometry.solid_rel.line_plane_perpendicular` | проекция и случай 90 градусов |
| `geometry.solid_rel.dihedral_angle` | `geometry.parallel.perpendicularity` | перпендикуляры к ребру |
| `geometry.solid_rel.point_plane_distance` | `geometry.solid_rel.line_plane_perpendicular` | перпендикуляр к плоскости |
| `geometry.solid_rel.skew_distance` | `geometry.solid_rel.skew_lines` | распознавание скрещивания |
| `geometry.solid_rel.section_trace` | `geometry.solid_rel.plane_determination` | пересечение плоскостей по прямой |
| `geometry.solid_rel.sections` | `geometry.solid_rel.section_trace` | следы на гранях |
| `geometry.polyhedra.surface_area` | `geometry.polyhedra.structure` | грани и развертки |
| `geometry.polyhedra.surface_area` | `geometry.area.basic_formulas` | площади граней |
| `geometry.polyhedra.volume` | `geometry.polyhedra.structure` | тип тела |
| `geometry.polyhedra.prism_height` | `geometry.solid_rel.point_plane_distance` | расстояние между основаниями |
| `geometry.polyhedra.prism_height` | `geometry.polyhedra.structure` | основания призмы |
| `geometry.polyhedra.pyramid_slant_height` | `geometry.polyhedra.structure` | вершина высота апофема |
| `geometry.polyhedra.pyramid_slant_height` | `geometry.pythagoras.apply` | вычисления в прямоугольных треугольниках |
| `geometry.polyhedra.truncated_pyramid` | `geometry.polyhedra.volume` | разность объёмов |
| `geometry.polyhedra.truncated_pyramid` | `geometry.similarity.similarity_dimensions` | масштаб подобных пирамид |
| `geometry.spatial_coord.distance_3d` | `geometry.coord.distance` | разности координат |
| `geometry.spatial_coord.distance_3d` | `geometry.coord.midpoint` | средние координаты |
| `geometry.spatial_coord.angles_planes` | `linalg.vector_geometry.angle` | векторное вычисление угла |
| `geometry.spatial_coord.plane_incidence` | `linalg.vector_geometry.plane_equation` | уравнение плоскости |
| `geometry.spatial_coord.coordinate_point_plane_distance` | `geometry.spatial_coord.plane_incidence` | подстановка координат |
| `geometry.spatial_coord.coordinate_point_plane_distance` | `linalg.vector_geometry.length` | длина нормали |
| `geometry.spatial_coord.coordinate_point_plane_distance` | `algebra.absolute_value.interpret` | модуль значения |
| `geometry.solids_round.axial_sections` | `geometry.solids_round.cylinder_cone` | радиус и высота |
| `geometry.solids_round.cone_slant_height` | `geometry.solids_round.axial_sections` | прямоугольный треугольник сечения |
| `geometry.solids_round.cone_slant_height` | `geometry.pythagoras.apply` | вычисление образующей по катетам |
| `geometry.solids_round.sphere_section_radius` | `geometry.solids_round.sphere_ball` | шар и сечение |
| `geometry.solids_round.sphere_section_radius` | `geometry.solid_rel.point_plane_distance` | расстояние от центра до плоскости |
| `geometry.solids_round.sphere_section_radius` | `geometry.pythagoras.apply` | радиус сечения из прямоугольного треугольника |
| `geometry.solids_round.frustum_cone` | `geometry.solids_round.cylinder_cone` | элементы и объём полного конуса |
| `geometry.solids_round.frustum_cone` | `geometry.similarity.scale_proportions` | восстановление высоты |
| `geometry.vector_method.collinearity_proof` | `linalg.vectors.collinearity` | пропорциональность направлений |
| `geometry.vector_method.collinearity_proof` | `linalg.vectors.subtract` | разность радиус-векторов |
| `geometry.vector_method.division_ratio` | `linalg.vectors.coordinates` | радиус-векторы |
| `geometry.vector_method.division_ratio` | `linalg.vectors.scale` | умножение на скаляр |
| `geometry.vector_method.division_ratio` | `linalg.vectors.add` | сложение векторов |
| `geometry.vector_method.division_ratio` | `arithmetic.ratios.ratios_scale` | отношение деления |
| `geometry.vector_method.geometric_vector_identity` | `linalg.vectors.subtract` | разности радиус-векторов |
| `geometry.vector_method.geometric_vector_identity` | `linalg.vectors.geometric_operations` | геометрический смысл равенства |

## Условные зависимости и альтернативные методы

Не включать автоматически как обязательные; условия применимости указаны в третьей колонке.

| Цель | Предпосылка | Условие |
|---|---|---|
| `geometry.area.incircle_area` | `arithmetic.ratios.proportions` | если из S=pr выражают неизвестный множитель |
| `geometry.triangles.congruence` | `logic.direct_proof.construct` | при полном доказательстве |
| `geometry.triangles.isosceles` | `geometry.triangles.congruence` | при доказательстве равенством треугольников |
| `geometry.triangles.perpendicular_bisectors` | `geometry.construction.locus_both_directions` | при доказательстве места равноудалённых точек |
| `geometry.triangles.incenter` | `geometry.construction.locus_both_directions` | при доказательстве свойства биссектрисы как геометрического места |
| `geometry.triangles.median_intersection` | `geometry.vector_method.division_ratio` | при векторном доказательстве |
| `geometry.triangles.bisector_ratio` | `geometry.similarity.similarity_criteria` | при доказательстве подобием |
| `geometry.circle.power_of_point` | `geometry.similarity.similarity_criteria` | при доказательстве подобием |
| `geometry.circle.chord_distance` | `geometry.triangles.congruence` | при доказательстве равенством треугольников |
| `geometry.circle.cyclic_quadrilateral` | `geometry.quadrilaterals.polygon_angles` | при выводе через сумму углов |
| `geometry.circle.length_area` | `arithmetic.ratios.proportions` | при вычислении по углу дуги или сектора |
| `geometry.construction.compass_straightedge` | `geometry.triangles.congruence` | при обосновании равенством треугольников |
| `geometry.construction.construction_feasibility` | `geometry.triangles.existence` | при построении по трём сторонам |
| `geometry.similarity.scale_proportions` | `arithmetic.ratios.proportions` | если длина вычисляется через пропорцию |
| `geometry.similarity.similarity_dimensions` | `arithmetic.roots.evaluate` | если масштаб восстанавливают из площади или объёма |
| `geometry.pythagoras.proof_by_area` | `geometry.area.composite_figures` | при доказательстве разбиением площади |
| `geometry.pythagoras.proof_by_area` | `geometry.similarity.similarity_criteria` | при альтернативном доказательстве подобием |
| `geometry.pythagoras.apply` | `algebra.linear.isolate_unknown` | если квадрат неизвестной стороны выражают линейным уравнением |
| `geometry.quadrilaterals.parallelogram_test` | `geometry.triangles.congruence` | при доказательстве равенством треугольников |
| `geometry.quadrilaterals.triangle_midline` | `geometry.similarity.similarity_criteria` | при доказательстве подобием |
| `geometry.quadrilaterals.regular_polygon_radius` | `geometry.trig_triangle.side_ratios` | при тригонометрическом вычислении апофемы |
| `geometry.quadrilaterals.regular_polygon_radius` | `geometry.pythagoras.apply` | при вычислении апофемы по радиусу и половине стороны |
| `geometry.trig_triangle.triangle_solving` | `algebra.trig.unit_circle` | если нужны функции тупых углов |
| `geometry.trig_triangle.trigonometric_areas` | `geometry.trig_triangle.side_ratios` | при формуле через синус острого угла |
| `geometry.trig_triangle.circumradius_sine` | `geometry.trig_triangle.triangle_solving` | при использовании расширенной теоремы синусов |
| `geometry.transforms.axis_center_recovery` | `geometry.triangles.perpendicular_bisectors` | если центр поворота находят пересечением серединных перпендикуляров |
| `geometry.coord.line_incidence` | `algebra.function_linear.line_plotting` | при составлении уравнения невертикальной прямой |
| `geometry.coord.line_circle_intersection` | `geometry.parallel.perpendicularity` | при сравнении расстояния до прямой и радиуса |
| `geometry.coord.coordinate_proof` | `geometry.coord.distance` | при доказательстве равенства длин |
| `geometry.coord.coordinate_proof` | `geometry.coord.midpoint` | при использовании середин |
| `geometry.coord.coordinate_proof` | `geometry.coord.line_incidence` | при доказательстве коллинеарности |
| `geometry.coord.line_circle` | `geometry.coord.line_incidence` | при работе с прямыми |
| `geometry.coord.line_circle` | `geometry.coord.circle_equation` | при работе с окружностями |
| `geometry.solid_rel.perpendicular_projections` | `geometry.solid_rel.line_plane_perpendicular` | при использовании признака перпендикулярности прямой плоскости |
| `geometry.solid_rel.perpendicular_projections` | `geometry.solid_rel.dihedral_angle` | при вычислении двугранного угла |
| `geometry.solid_rel.planes_perpendicular` | `geometry.solid_rel.dihedral_angle` | при вычислении линейного угла |
| `geometry.solid_rel.skew_distance` | `geometry.solid_rel.point_plane_distance` | если сводят к расстоянию до плоскости |
| `geometry.solid_rel.skew_distance` | `geometry.solid_rel.line_plane_parallel` | при выборе вспомогательной плоскости |
| `geometry.solid_rel.point_plane_distance` | `geometry.pythagoras.apply` | при вычислении через прямоугольный треугольник |
| `geometry.solid_rel.line_plane_angle` | `geometry.trig_triangle.side_ratios` | при вычислении угла по наклонной и проекции |
| `geometry.solid_rel.dihedral_angle` | `geometry.trig_triangle.side_ratios` | при вычислении линейного угла в прямоугольном треугольнике |
| `geometry.polyhedra.volume` | `geometry.polyhedra.prism_height` | если нужна высота наклонной призмы |
| `geometry.polyhedra.surface_area` | `geometry.polyhedra.pyramid_slant_height` | при вычислении боковой площади правильной пирамиды |
| `geometry.solids_round.composite_solids` | `geometry.solids_round.cylinder_cone` | если модель содержит цилиндр или конус |
| `geometry.solids_round.composite_solids` | `geometry.solids_round.sphere_ball` | если модель содержит шар |
| `geometry.solids_round.composite_solids` | `geometry.polyhedra.volume` | если модель содержит многогранник |
| `geometry.spatial_coord.angles_planes` | `linalg.vector_geometry.plane_equation` | при вычислении угла по нормалям |
| `geometry.spatial_coord.angles_planes` | `geometry.spatial_coord.coordinate_point_plane_distance` | при вычислении расстояния от точки до плоскости |
| `geometry.vector_method.geometric_vector_identity` | `geometry.vector_method.division_ratio` | если задано деление отрезка в отношении |

## Не добавленные прямые предложения

Нет.

## Навыки без прямых связей после прохода

- `geometry.circle.length_area` — Вычислять длины дуг, окружности и площади круга, сектора; проверить по конкретным задачам и условным зависимостям.
- `geometry.pythagoras.proof_by_area` — Доказывать теорему Пифагора геометрически; проверить по конкретным задачам и условным зависимостям.
- `geometry.coord.line_circle` — Составлять уравнения, находить пересечения, исследовать взаимное расположение; проверить по конкретным задачам и условным зависимостям.
- `geometry.coord.coordinate_proof` — Строить координатное доказательство геометрического утверждения; проверить по конкретным задачам и условным зависимостям.
- `geometry.solid_rel.perpendicular_projections` — Применять признаки, определять углы и расстояния в пространстве; проверить по конкретным задачам и условным зависимостям.
- `geometry.solids_round.composite_solids` — Выбирать геометрическую модель вложенных или составных тел; проверить по конкретным задачам и условным зависимостям.

## Проверки и ограничения

Программно проверены все конечные ID, отсутствие дублей и циклов, отсутствие новых транзитивно избыточных рёбер, неизменность иерархии/карточек и старых рёбер, идентичность встроенного JSON и исходника. Python, Node, браузер и LS локально не запускались. Известная ошибка CI до этого изменения: индекс Блицстайна ссылается на прежний путь банка; исправление отдельно. Предметная проверка на задачах, полный внешний кроссворк, независимое ревью и контракт условных/альтернативных зависимостей остаются открытыми.
