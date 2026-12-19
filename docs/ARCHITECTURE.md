# Архитектура Knowledge Cartography

Проверено 18.12.2026 по исходному HEAD `main` до публикации документа.

- KC [17e23cbcabd4d7b7eb926e94273257b34a41a159](https://github.com/olegkozik/knowledge_cartography/commit/17e23cbcabd4d7b7eb926e94273257b34a41a159)
- LS [681e5fdd48d57fbbd2b12f6a5c75d9482ef687eb](https://github.com/olegkozik/learning-system/commit/681e5fdd48d57fbbd2b12f6a5c75d9482ef687eb)

**Подтверждено** по коду, деревьям Git, истории и локальным проверкам ниже. Правила промптов описывают работу наставника и авторов. Они сами по себе не подтверждают выполнение действий внешними сервисами.

[Указатель](#указатель) · [Потоки](#потоки) · [Хранение](#хранение) · [Обмен](#обмен-между-репозиториями) · [Проверки](#проверки)

KC хранит общую карту знаний, описания источников, индексы и банки оригиналов. Навигация документации актуализирована после исходного аудита; результаты проверок ниже относятся к указанным снимкам. Основные точки входа — [готовый просмотрщик](../index.html), [сборщик](../tools/build.py) и [протокол главы](../prompts/core/BOOK_PROTOCOL.md). Персональные оценки и журнал находятся за границей проекта.

## Указатель

| Задача | Файлы и функции |
|---|---|
| Уточнить решения и границы работы | [AGENTS](../AGENTS.md), [цели](VISION.md), [план](ROADMAP.md), история Git |
| Проверить смысл навыка и критерия | [Концепция](VISION.md), [определения](DEFINITIONS.md), [форматы](FORMAT.md), [карта v2](../data/skill-map-v2.json) |
| Найти предпосылки | `prerequisites` карты, [граф для обучения](../data/learning-dependencies.json), материалы анализа в [reviews](../reviews/) |
| Изменить представление карты | [web/template.html](../web/template.html) · `renderDisciplines`, `selectDiscipline`, `renderAreas`, `filtered`, `render` |
| Разобрать внешний каталог | [web/external.js](../web/external.js) · `loadExternal`, `parseCSV`, `parseEedi`, `parseCoherence`, `parseMathua`, `renderExternal` |
| Проверить каталог совместимости | [tools/validate.py](../tools/validate.py) · `load/validate/acyclic`, [tools/validate_provenance.py](../tools/validate_provenance.py) |
| Найти источники и банки | [library](../library/), [exercises](../exercises/), [tools/check_book.py](../tools/check_book.py) · `inventory/check` |
| Проверить индекс, отчёт, ссылку на банк | [tools/validate_index_report.py](../tools/validate_index_report.py) · `shape`, `validate_report`, `validate_section`, `validate_exercise_registry`, `validate_bank_reference` |
| Разобрать предложение ревью | [web/review.js](../web/review.js) · `freshWorkspace/importBookReport/acceptProposal`, [tools/apply_review.py](../tools/apply_review.py) · `prepare/main` |
| Найти инструкции автору | [Протокол главы](../prompts/core/BOOK_PROTOCOL.md), [ревью](../prompts/core/REVIEW.md), [профиль преподавателя](../prompts/core/PEDAGOGICAL_PROFILE_PROTOCOL.md), [AGENTS](../AGENTS.md) |

## Потоки

### Публикация и просмотр

`python tools/build.py` запускает `build()`. Он последовательно формирует два артефакта из разных источников.

1. [Манифест](../data/manifest.json) → домен `mathematics` → [school.json](../data/domains/mathematics/school.json). Сборщик открывает существующий [book-analysis-pilot.json](../exports/book-analysis-pilot.json), обновляет версию, ветви, статистику, узлы, связи и метаданные ревизии. Из канонических узлов исключаются служебные поля целей и кандидатов. При смене версии сбрасывается `catalog_source_commit`.
2. `catalog_digest` вычисляется по UTF-8 сериализации объекта `map` с `ensure_ascii=False, indent=2, sort_keys=True` без завершающего перевода строки. [Происхождение](../data/provenance/elementary.json) добавляется отдельно от хешируемого объекта.
3. В шаблон HTML встраиваются карта v2, [локальный каталог](../external/catalog-browser.json), [описания удалённых источников](../external/remote-sources.json) и код `web/external.js`. `json_for_html` экранирует специальные символы. Каждый заполнитель ожидается ровно один раз. Результат — `index.html`.
4. Открытие HTML в браузере → выбор дисциплины → категория, тема и поиск → карточка навыка. Обработчик `exportBookPackage` сериализует встроенную карту в `kc-skill-map-v2.json`. Для основной карты не нужен сервер. Внешние наборы имеют отдельную загрузку через браузер или ручной выбор файлов. Сетевой доступ и доступность источников влияют на этот путь.

### Сборка и контроль производных файлов

Вспомогательные инструменты проекта расположены в каталоге `tools/`.

Основная команда сборки:

```bash
python tools/build.py
```

Сборщик формирует `exports/book-analysis-pilot.json` и `index.html`.

Автоматические проверки определены в `.github/workflows/catalog-checks.yml` и запускаются при push, pull request и ручном запуске workflow.

Workflow выполняет:

- проверку каталога;
- проверку происхождения данных;
- проверку отчётов индексации;
- тесты Python;
- тесты JavaScript;
- повторную сборку и проверку отсутствия изменений в производных файлах.

Производные файлы должны соответствовать исходным данным и результатам работы сборщика.

### Индексация и ревью

- [BOOK_PROTOCOL](../prompts/core/BOOK_PROTOCOL.md) задаёт авторскую процедуру индексации главы. Редакция 18.12 требует корневые `skills` с критериями и ссылками на источник. При наличии оригиналов добавляются упражнения и связи `skill_ids`, включая связи частей. Кандидатов нужно различать с опубликованными ID. Инструкции не запускают сборщик.
- Реализованное обнаружение банков ищет файлы по путям. `validate_flat_exercise_bank` ожидает массив `exercises`, проверяет метаданные, оригиналы, части и категории по карте v2. `validate_area_exercise_bank` разбирает прежний формат области. Межфайловое повторение ID проверяется в `validate_exercise_registry`. Эти проверки не удостоверяют полноту нового массива навыков главы.
- `python tools/validate_index_report.py report.json` проверяет отдельный отчёт по [схеме](../schemas/chapter-index-report.schema.json) и каталогу совместимости. Без аргумента обходятся банки и [реестр разделов](../indexes/manifest.json), затем проверяются область и связи каждого индекса.
- В отдельном процессе ревью `web/review.js` оперирует рабочей копией каталога. Текущий `build.py` встраивает только внешний JS из `web/external.js`. `python tools/apply_review.py workspace.json --version VERSION` проверяет исходную версию и допустимые отличия. Запись каталога и пересборка требуют `--apply`. Эта операция при инвентаризации не выполнялась.

## Хранение

Основная единица публикации — файл в Git. Историю правок можно восстановить по коммитам. Текущий HTML воспроизводится сборкой.

| Слой | Контракт и связи |
|---|---|
| Карта v2 | `package_type=kc_skill_map`, `schema_version=2`. Основная `discipline` и `additional_disciplines[]` → `categories[]` → `topics[]` → `skills[]`. У навыка есть ID, название, критерий и сведения о проверке. `prerequisites[]` связывает `prerequisite_id` с `target_id` и статусом |
| Граф прогноза | `kc_learning_dependencies` → `edges[]`. Кроме концов ребра хранятся уровень, отношение, статус и обоснование. Это самостоятельный набор для LS |
| Каталог совместимости | Домены и области в манифесте, ветви и `canonical_skills[].children[]` в школьном каталоге. Уровни, обратные ссылки и граф проверяются в `validate.py`. [Соответствия ID](../data/migrations/semantic-ids-0.1.6.json) относятся к конкретному переходу |
| Источники | `library/<id>/source.json` задаёт отображаемое название и главы. В папках глав — материалы и банки при наличии. Профиль хранится на уровне источника. [Перспективные источники](FUTURE_SOURCES.md) ведутся отдельно |
| Банк главы | Версия 1 или строка `1.0`. Источник и глава задаются в корне или записи. У оригинала есть `exercise_id`, локатор, условие, категории, сложность и сведения о решении. Части вложены. Файлы [Siyavula](../exercises/mathematics/siyavula_grade10_caps/) проверяются также по описям в `reviews/` |
| Индекс раздела | `sources[].sections[].path` → [пример Blitzstein](../indexes/blitzstein/ch01.json). Входы и результаты привязаны к `canonical_id/elementary_id`. `exercise_bank_ref` описывает путь, область, книгу, главу и ожидаемое количество. `exercises/manifest.json` пропускается при обходе банков |
| Внешние наборы | [external](../external/) содержит источники, метаданные и лицензии. Статус проверки внешней записи не переносится автоматически на навык KC |

### Структура библиотеки учебных материалов

Учебные материалы хранятся в каталоге `library/`.

Структура источника:

```text
library/
    <source_id>/
        source.json
        pedagogical_profile.md
        chapter_NN/
            chapter_index.json
            учебные материалы главы
```

- `source.json` — метаданные учебного источника.
- `pedagogical_profile.md` — необязательный педагогический профиль источника.
- `chapter_index.json` — индекс главы, содержащий метаданные, навыки, оригиналы упражнений, связи упражнений с навыками и сведения об источниках.
- PDF, Markdown и другие поддерживаемые файлы в папке главы — учебные материалы.

Learning System обнаруживает проиндексированные главы по наличию `chapter_index.json`. Глава без упражнений может использоваться для изучения теории.

## Обмен между репозиториями

Поставщик общих данных — [Knowledge Cartography](https://github.com/olegkozik/knowledge_cartography) (KC). Потребитель — [Learning System](https://github.com/olegkozik/learning-system) (LS). Пути в колонках даны от корней соответствующих проектов. Проверены оба снимка из шапки.

| KC · ресурс | Формат и назначение | LS · точка чтения |
|---|---|---|
| `exports/book-analysis-pilot.json` | Каталог совместимости, `map`, версия, digest | `kc_pilot.Catalog`, `kc_upgrade.refresh` при запуске |
| `data/skill-map-v2.json` | `kc_skill_map` v2, критерии и иерархия | `kc_v2.load_catalog`, журнал, ссылка в `kc_context_export.lesson_payload` |
| `data/learning-dependencies.json` + карта v2 | JSON рёбер и карта на SHA главы | `kc_forecast_context.download` → `assemble` |
| `library/<id>/source.json` | Имена книг, главы, метаданные | `kc_sources.discover_sources`, `Names`, кэш отображения 30 с |
| `library/<id>/chapter_NN/exercises.json`, `exercises/<…>/*.json` | Плоские банки главы или прежние банки области, без `exercises/manifest.json` | `kc_bank_discovery.bank_paths` → `read_bank` → `normalize_bank` |
| `library/<id>/chapter_NN/`, `library/<id>/pedagogical_profile.md` | Текст главы, лекции и необязательный профиль | `kc_learning_package.load_chapter` → `build_zip` |
| `indexes/manifest.json` → JSON разделов | Прежний индекс, результаты и предпосылки, ссылки на банк | `kc_sections.registry/get_index`, резервные названия в `kc_lesson_chapters` |
| `tools/validate_index_report.py`, `schemas/chapter-index-report.schema.json` | Проверка отчёта об индексации | `kc_index.request` передаёт URL валидатора и встраивает локальную `schemas/kc_chapter_index_report.schema.json`. Схемы различаются, в KC есть дополнительные поля сложности и отбора |

LS обращается к GitHub API и raw-файлам. Обнаружение банков использует дерево одного коммита. Ссылки на `main` разрешаются отдельно. В частности, обычная загрузка материалов в `app.py` заново определяет SHA, а прогноз использует `idx['commit']`. Личные результаты остаются в LS. В проверенных цепочках нет автоматической записи в KC. Обнаружение проиндексированных глав по `chapter_index.json` реализовано на стороне LS.

Контроль на 18.12.2026 в изолированных копиях с локальной подстановкой ответов GitHub и пустой историей для экспорта. LS прочитал каталог `mathematics-0.1.14` и 1 452 навыка v2. По дереву и JSON обнаружены 14 книжных глав. В 16 банках 874 уникальных ID. После `solution_eligible` проекции 871 оригинала совпали в JSON и ZIP без вложений. Это проверка формата, содержательная экспертиза решений не проводилась.

## Проверки

Запуск из корня изолированной копии. [Workflow](../.github/workflows/catalog-checks.yml) задаёт Python 3.12. Локально использованы Python 3.12.16 и Node.js 24.24.0, без дополнительных переменных окружения и секретов.

| Команда | Граница проверки и результат |
|---|---|
| `python tools/validate.py` | Структура математического каталога совместимости прошла проверку |
| `python tools/validate_provenance.py` | Связи с источниками происхождения прошли проверку |
| `python tools/validate_index_report.py` | Реестр банков прочитан. На ссылке из Blitzstein, глава 1, получено `unknown referenced exercise bank`: владелец намеренно удалил старый банк для переиндексации по новому формату. Не восстанавливать автоматически |
| `python -m unittest discover -s tests -v` | Все 24 теста прошли. [tests](../tests/) содержит проверки каталога, дерева, нескольких дисциплин, протокола и индекса |
| `node tests/test_external_parsers.js` | Локальные проверки парсеров прошли |
| `python tools/build.py` | В копии SHA-256 обоих выходов совпали с исходными. В полном Git checkout эквивалентная проверка — `git diff --exit-code -- exports/book-analysis-pilot.json index.html` |
| `python tools/check_book.py BANK INVENTORY` | Для глав 02 и 03 Siyavula с соответствующими `reviews/school-siyavula-grade10-chNN-selected-inventory.json` получены 14 и 3 упражнения, списки ревью пусты |

Проверки запускались независимо. Их результаты не устанавливают экспертную корректность материалов или статус удалённого CI. Живые внешние каталоги, браузерный интерфейс и закрытые материалы не проверялись.

История для навигации по Git — семантические ID `aba5ebf08`, упрощение просмотрщика `327bb8a1c`, единый индекс главы в протоколе `1abf91b2d`. Проверены пути сборки и JS-вставок, обходы файлов, CLI, схемы, workflow и чтение со стороны LS. Потребители за пределами этих проектов не исследовались.

