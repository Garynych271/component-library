# PR: компонентная библиотека Forma UI

## Что сделано

- Создан отдельный проект Vite + React + TypeScript на ветке `feature/component-library`.
- Реализованы Button, Input, Select, Badge, Card и Modal с типизированными props и публичным экспортом через `src/components/index.ts`.
- Добавлены CSS-токены, светлая и тёмная темы, адаптивная демонстрационная страница.
- Добавлены модульные тесты и автоматизированная браузерная проверка; приложены шесть настоящих PNG в `docs/screenshots/`.
- README содержит API props, пример использования, команды запуска и результаты проверок.

## Проверено

- `npm run typecheck` — успешно.
- `npm run lint` — успешно.
- `npm run test` — 10/10 тестов.
- `npm run build` — успешно.
- `npm run browser:check` — успешно: темы, desktop/mobile, loading, валидация, фокус и Escape модального окна.
- Lighthouse Accessibility — 100/100 на финальной production-сборке (эмуляция Moto G Power).

## Скриншоты

- `desktop-light.png` — полная страница, светлая тема.
- `desktop-dark.png` — полная страница, тёмная тема.
- `mobile-light.png` — мобильная версия.
- `modal-open.png` — открытый Modal.
- `form-validation.png` — ошибки Input и Select.
- `lighthouse-accessibility.png` — результат Lighthouse.

Все файлы находятся в `docs/screenshots/` и встроены в README.

## Ограничения

Библиотека экспортирует исходные компоненты внутри проекта; отдельный npm-пакет не публиковался. Браузерный сценарий по умолчанию использует Microsoft Edge на Windows.

`npm audit --omit=dev` — 0 уязвимостей. Полный `npm audit` — 33 предупреждения в dev-зависимостях (21 moderate, 10 high, 2 critical); обновление инструментов проверок остаётся отдельной задачей.
