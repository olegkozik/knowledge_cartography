# INDEX_SCHEMA — структура и совместимость индекса

Используется на этапе 4 для записи методов и на этапе 7 для сборки индекса. Правила идентификации навыков — в `MAP_PROTOCOL.md`, оригиналов и ID — в `EXERCISE_PROTOCOL.md`, сложности — в `DIFFICULTY_POLICY.md`.

## Запись метода в solutions[]

**Вход:** ответ, полный метод (если получен), фактическое происхождение, проверки, предыдущие поля при переносе; ссылки на навыки после их сопоставления.
**Результат:** запись метода и поля совместимости задачи или пункта.

| Поле | Что записать |
|---|---|
| `solution_id` | Стабильный ID внутри задачи или пункта, например `S01` |
| `method` | Короткое название математической или предметной идеи |
| `solution` | Полное решение этим методом |
| `origin` | `author`, `generated`, `adapted` или `source_bank` для переноса старой записи без доказанного авторства |
| `source_ref` | Локатор решения либо null. Ссылка на условие сама по себе не подтверждает авторство |
| `status` | `independently_solved`, `verified_against_author`, `unverified`, `disputed` или `legacy_unchecked` (запись перенесена из старого банка и не перепроверена при переносе; прежнюю отметку `verified` сохрани в её исходном поле и не считай подтверждением авторства метода) |
| `skill_ids` | Конкретные навыки данного метода из корневого массива |
| `checks` | Только фактически выполненные проверки, массив строк |

Первый метод — основной. Для новых записей копируй из него текст в прежнее поле `solution`, источник в `solution_ref`, статус в `solution_status`. Для совместимости с приложенным банком `solution_origin` принимает `verified` при фактической авторской сверке или `generated` для собственного решения. Если эти значения искажают происхождение, используй null и пояснение. Сохраняй прежние поля старого банка при переносе, отмечай расхождения. Авторство устанавливай по `origin` конкретного метода.

Если известен только ответ, сохрани его, укажи `answer_ref`, оставь `solutions: []`, `solution: null`, статус `unverified`. Не используй спорный или непроверенный метод как проверенный эталон.

**Переход:** верни записи методу «Решения» из `EXERCISE_PROTOCOL.md` на этапе 4. После этапа 5 заполни фактически сопоставленные `skill_ids`.

## Сборка индекса

**Вход:** все результаты этапов 1–6, ведомость, ограничения, очередь ревью и предыдущий индекс при наличии.
**Результат:** рабочий `chapter_index.json` для итоговой проверки.

Целевой контракт — формат, который читает Learning System (`read_chapter_index`; проверка описана в `VALIDATION_PROTOCOL.md`). Корневые `sources` и `personal_extensions` — **всегда JSON-объекты, а не массивы**. Сохраняй имена, дополнительные поля и ID предыдущего индекса; исключение — устаревшие временные ID кандидатов с префиксом `candidate:`: при повторной индексации сопоставь их с картой или предложи ID по `MAP_PROTOCOL.md` и согласованно замени все ссылки на них в текущем индексе; если тип корневого поля расходится с шаблоном ниже, приоритет у шаблона. Расширение обозначь `index_profile: "method-links-v1"`.

**Корневой контракт:**

- `schema_version` — целое `1`.
- `source_id` — строка, совпадает с именем папки `library/<source_id>/`.
- `chapter` — положительное целое, совпадает с номером `chapter_NN` в пути (минимум две цифры: `chapter_01`, ..., `chapter_10`).
- `title`, `author`, `edition`, `chapter_title`, `language` — непустые строки.
- `map_commit` — SHA снимка карты, по которому выполнялось сопоставление.
- `sources` — **объект** (словарь), ключи — короткие имена источников, значения — объекты с библиографическими данными (`title`, `author`, `edition`, `file`/`url`, страницы/роль при необходимости; внутри значения допустимо продублировать `source_id`). Массив запрещён.
- `personal_extensions` — **объект**, а не массив. Допустимо `{}` или, например, `{"topics": [], "skill_ids": []}`; `skill_ids` — массив строк, ссылающихся на `skills`.
- `skills` — массив объектов навыков (см. `MAP_PROTOCOL.md`); `id`, `title`, `criterion` непустые, `id` уникальны. У каждой записи обязательное логическое поле `candidate` (JSON `true` или `false`, не строка): `false` для совпавшего навыка (`status: "matched"`, `map_source: "kc"` или `"personal"`), `true` для предложенного навыка (`status: "candidate"`, `map_source: null`). ID кандидата имеет действующий формат KC v2, без префикса `candidate:`.
- `exercises` — массив задач (см. ниже); `exercise_id` непустые и уникальные в файле и между индексами.
- `index_profile` — `"method-links-v1"`.
- `coverage`, `limitations`, `review_queue` — по правилам ниже.

Минимальный шаблон (значения иллюстративные, содержимое бери из материалов):

```json
{
  "schema_version": 1,
  "source_id": "hammack",
  "title": "Book of Proof",
  "author": "Richard Hammack",
  "edition": "3.4 (Third Edition)",
  "chapter": 1,
  "chapter_title": "Sets",
  "language": "en",
  "map_commit": "<40-символьный SHA снимка карты>",
  "sources": {
    "hammack": {
      "source_id": "hammack",
      "title": "Book of Proof",
      "author": "Richard Hammack",
      "edition": "3.4 (Third Edition)",
      "file": "<файл главы>"
    },
    "kc": {
      "source_id": "kc",
      "title": "Knowledge Cartography",
      "url": "https://olegkozik.github.io/knowledge_cartography/",
      "role": ["skill_map"]
    }
  },
  "personal_extensions": {
    "topics": [],
    "skill_ids": []
  },
  "skills": [
    {
      "id": "sets.notation.equality",
      "title": "Сравнивать описания множеств",
      "criterion": "Установить равенство или различие по составу элементов.",
      "discipline_id": "mathematics",
      "category_id": "math.sets",
      "topic_id": "sets.topic.notation",
      "status": "matched",
      "candidate": false,
      "map_source": "kc",
      "roles": ["taught"],
      "source_refs": ["hammack: §1.1, с. 3"]
    }
  ],
  "exercises": [
    {
      "exercise_id": "hammack:1:01",
      "section": "1",
      "number": "1",
      "printed_page": 7,
      "pdf_page": 19,
      "source_ref": "hammack: §1.1, с. 7, №1",
      "disciplines": ["mathematics"],
      "categories": ["math.sets"],
      "topics": ["sets.topic.notation"],
      "statement": "...",
      "answer": "...",
      "answer_ref": null,
      "solution": "...",
      "solution_ref": null,
      "solution_origin": "generated",
      "solution_status": "independently_solved",
      "difficulty": 1,
      "difficulty_basis": "...",
      "parts": [],
      "skill_ids": ["sets.notation.equality"],
      "solutions": [
        {
          "solution_id": "S01",
          "method": "...",
          "solution": "...",
          "origin": "generated",
          "source_ref": null,
          "status": "independently_solved",
          "skill_ids": ["sets.notation.equality"],
          "checks": ["..."]
        }
      ]
    }
  ],
  "index_profile": "method-links-v1",
  "coverage": {
    "status": "partial",
    "blocks": [],
    "checks_done": [],
    "checks_unavailable": []
  },
  "limitations": [],
  "review_queue": []
}
```

- `coverage` — `status` (complete или partial), `blocks`, `checks_done`, `checks_unavailable`, границы теории и упражнений. Полнота охвата и достоверность решений проверяются отдельно. Без сверенной ведомости не ставь complete.
- `review_queue[]` — `ref` (ID либо локатор), `reason`, `candidate_ids` (при наличии), `severity`: `block_issue` (не выдавать ученику до решения ревью), `needs_caveat` (выдавать только с оговоркой, которую сформулируй в `reason`) или `editorial` (заметка не влияет на выдачу). Для совместимости сохрани `blocking`: `true` только при `block_issue`. Включи только конкретные вопросы для второго прохода. `limitations` — массив строк с локаторами. Не создавай поле `issue` для обычных замечаний. Существующее сохрани.
- Задача — `exercise_id`, `section`, `number` (строка), `printed_page`, `pdf_page`, `source_ref`, `disciplines`, `categories`, `topics`, `statement`, `answer`, `answer_ref`, `solution`, `solution_ref`, `solution_origin`, `solution_status`, `solutions[]`, `difficulty`, `difficulty_basis`, `skill_ids`, `parts`. Сохраняй `section_title` при наличии. Поля `statement`, `answer`, `solution` присутствуют всегда (значение может быть `null` по правилам ниже).
- Для составной задачи `parts[]`. Пункт содержит `part_id`, `statement`, `answer`, `answer_ref`, `solution`, `solution_ref`, `solution_origin`, `solution_status`, `solutions[]`, `difficulty`, `difficulty_basis`, `dependencies` (ID предыдущих пунктов), `skill_ids`. `part_id` уникальны внутри задачи; сложность пункта не выше сложности задачи. Не дублируй ответы пунктов у родителя. Для простых задач без пунктов сохраняй форму предыдущего банка. При новом банке используй `parts: []`.
- `solution` задачи без частей и каждой части — непустая строка, если решение известно. Пустой `solution` при известном ответе допустим только по правилу «известен только ответ» ниже; такая задача импортируется, но Learning System не допустит её к выдаче. Поле `issue` без согласованного дефекта не добавляй: оно также исключает задачу из выдачи.
- Неизвестные страницы и ссылки — null. Недоступные данные — null с причиной. Нет упражнений — `exercises: []` с указанием проверенных границ. Нет заданий в доступной части и недоступна остальная глава — только partial.

Сохраняй правила языка из `EXERCISE_PROTOCOL.md`. Для `skills[]` применяй правила `MAP_PROTOCOL.md`, включая поля совпавших записей, кандидатов, роли и локаторы.

**Переход:** верни рабочий JSON в этап 7 `BOOK_PROTOCOL.md`. Не выдавай его как окончательный до процедуры проверки этапа 8.
