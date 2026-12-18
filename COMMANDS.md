# Как попросить ИИ о помощи

Откройте папку с README.md. Для первой пробы достаточно написать «Запусти учебный пример по docs/commands/onboarding.md». После доработки попросите «Проверь результат по docs/commands/check.md и покажи, что получилось».

## Команды

Команда даёт агенту последовательность действий. В Claude Code и Cursor начните с `/`, в Codex выберите навык через `$`. Если редактор не видит команду или имя занято встроенной функцией, укажите путь к инструкции из последнего столбца прямо в чате. В терминале эти команды не выполняют.

| Claude Code и Cursor | Codex | Задача и инструкция |
|---|---|---|
| `/onboarding` | `$app-onboarding` | [Запустить учебный пример или начать свою задачу на компьютере](docs/commands/onboarding.md) |
| `/check` | `$app-check` | [Проверить доработку на компьютере без публикации](docs/commands/check.md) |
| `/status` | `$app-status` | [Проверить доступность приложения и указать, что удалось проверить](docs/commands/status.md) |
| `/logs` | `$app-logs` | [Разобрать ошибку, скрыв ключи и личные данные](docs/commands/logs.md) |
| `/ship` | `$app-ship` | [По просьбе владельца отправить проверенные изменения на GitHub](docs/commands/ship.md) |
| `/rollback` | `$app-rollback` | [По подтверждению владельца отменить конкретное обновление подключённого приложения](docs/commands/rollback.md) |

Для первых четырёх задач достаточно локальной копии. Отправка изменений требует доступа к своему репозиторию. В исходном шаблоне после отправки выполняются проверки. Для публикации своей копии на сервере есть [отдельная инструкция](DEPLOYMENT.md).

## Навыки

Навык подсказывает агенту, как решать задачу. Можно просто описать задачу своими словами. В Cursor можно указать путь к соответствующему файлу из таблицы.

| Когда пригодится | Руководство | Codex |
|---|---|---|
| Обсудить идею и выбрать первую функцию | [brainstorming](.claude/skills/brainstorming/SKILL.md) | `$app-brainstorming` |
| Разбить работу на шаги | [writing-plans](.claude/skills/writing-plans/SKILL.md) | `$app-writing-plans` |
| Выполнить согласованный план | [executing-plans](.claude/skills/executing-plans/SKILL.md) | `$app-executing-plans` |
| Написать проверку до изменения кода | [test-driven-development](.claude/skills/test-driven-development/SKILL.md) | `$app-test-driven-development` |
| Выяснить причину ошибки | [systematic-debugging](.claude/skills/systematic-debugging/SKILL.md) | `$app-systematic-debugging` |
| Подобрать компоненты интерфейса | [shadcn](.claude/skills/shadcn/SKILL.md) | `$app-shadcn` |

## Пример проверки

Загрузить examples/prices.csv, дождаться разбора и проверить три строки и среднюю цену 20. Если результат отличается, попросите агента воспроизвести ошибку на учебных данных и объяснить причину до исправления.

## Для разработчиков

Инструкции проекта адаптированы по [Superpowers 7.1.0](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills) ([MIT](.claude/skills/LICENSE-superpowers)). Руководство по [shadcn/ui](https://github.com/shadcn-ui/ui/tree/b19754fa65a9b47d361d1c4c3d4167505fdaf41c/skills/shadcn) ([MIT](.claude/skills/shadcn/LICENSE)) настроено на локальный пакет. Команды описаны один раз в docs/commands. Точки входа для редакторов ссылаются на эти файлы.
