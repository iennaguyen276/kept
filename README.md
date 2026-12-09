# Kept

Самостоятельно размещённая система учёта вещей с открытым исходным кодом. Она хранит информацию о том, что у вас есть и где это находится.

[Kept](https://keptinventory.info/) ведёт учёт домов, гаражей и кладовых, комнат, полок и коробок, а также вложенных вещей: фотографий, документов, инструкций, гарантий и истории.

## Возможности

- Инвентаризация помещений, шкафов, коробок и вещей с фотографиями и документами.
- Трёхмерная карта дома, QR-метки, поиск и офлайн-приложение для телефона.
- Гарантии, техническое обслуживание, счётчики, напоминания и отчёты.
- Управление займами, переездами, комплектами, транспортом и расходными материалами.
- Персональный ИИ-помощник и сервер MCP при использовании совместимого провайдера.
- Интеграция с Home Assistant и связь с Paperless-ngx.
- Ночной резервный копии restic на диск, S3 или SFTP.

Kept можно запустить в Docker Compose, Kubernetes или как приложение Home Assistant.

## Быстрый запуск с Docker Compose

Требуется Docker с плагином Compose v2:

```sh
mkdir kept && cd kept
curl -fsSLO https://raw.githubusercontent.com/keptinventory/kept/v1.14.12/compose.yaml
docker compose run --rm init
docker compose up -d
```

Команда `docker compose run --rm init` запросит адрес сервера, создаст файл `.env` и выведет код настройки. После запуска откройте адрес Kept, введите код и создайте первую учётную запись — она станет администратором экземпляра.

Подробные инструкции:

- [Установка](https://keptinventory.info/install/)
- [Docker Compose](https://keptinventory.info/install/compose/)
- [HTTPS](https://keptinventory.info/install/https/)
- [Резервное копирование](https://keptinventory.info/admin/backups/)
- [Проверка релиза](https://keptinventory.info/admin/verify-release/)

## Языки

Kept поддерживает арабский, английский, французский, немецкий, итальянский, упрощённый китайский, испанский, украинский и русский языки.

Региональные настройки дат, чисел и валют могут отличаться от языка интерфейса.

## Ссылки

- [Документация](https://keptinventory.info/)
- [HTTP API](https://keptinventory.info/api/)
- [MCP-клиенты](https://keptinventory.info/users/mcp-clients/)
- [Вопросы и идеи](https://github.com/keptinventory/kept/discussions)
- [Discord](https://discord.gg/g4WCXPfuNv)
- [Участие в разработке](CONTRIBUTING.md)
- [Безопасность](SECURITY.md)
- [Журнал изменений](CHANGELOG.md)

## Лицензия

Kept распространяется по GNU Affero General Public License версии 3. Текст лицензии находится в файле [`LICENSE`](LICENSE).
