# Forma UI — компонентная библиотека

Микропроект W8 по дисциплине «Современные веб-технологии». Отдельное приложение на Vite, React 19 и TypeScript: шесть переиспользуемых компонентов, интерактивная демонстрационная страница и светлая/тёмная темы. Проект не зависит от BookNest.

## Запуск

Требуется Node.js 22 или новее.

```bash
npm ci --legacy-peer-deps
npm run dev
```

Откройте адрес, показанный Vite. Для production-версии:

```bash
npm run build
npm run preview
```

Компоненты экспортируются из `src/components/index.ts`. Общие цвета, отступы и состояния задаются CSS-токенами в `src/styles/tokens.css`; стили компонентов находятся в `src/styles/components.css`.

## API

Все компоненты имеют явные TypeScript props без `any`. Стандартные DOM-атрибуты наследуются там, где это указано в таблицах.

### Button

Наследует `ButtonHTMLAttributes<HTMLButtonElement>`: в том числе `disabled`, `onClick`, `type` и `aria-*`.

| Prop | Тип | По умолчанию | Назначение |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger'` | `'primary'` | Оформление |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Размер |
| `loading` | `boolean` | `false` | Показывает индикатор, ставит `aria-busy` и блокирует кнопку |
| `leadingIcon` | `ReactNode` | — | Декоративная иконка перед текстом |
| `trailingIcon` | `ReactNode` | — | Декоративная иконка после текста |

### Input

Наследует `InputHTMLAttributes<HTMLInputElement>`: в том числе `placeholder`, `disabled`, `value`, `onChange` и `type`.

| Prop | Тип | По умолчанию | Назначение |
| --- | --- | --- | --- |
| `label` | `string` | обязателен | Связан с полем через `htmlFor` |
| `error` | `string` | — | Текст ошибки, `aria-invalid` и `aria-describedby` |
| `hint` | `string` | — | Подсказка под полем; скрывается при наличии ошибки |

### Select

`Select<T extends string>` наследует атрибуты HTML `select`, кроме `onChange`, `value` и `defaultValue`. Выбор управляется через `value` и `onValueChange`.

| Prop | Тип | По умолчанию | Назначение |
| --- | --- | --- | --- |
| `label` | `string` | обязателен | Подпись поля |
| `options` | `readonly SelectOption<T>[]` | обязателен | Варианты `{ value: T, label: string, disabled?: boolean }` |
| `value` | `T \| ''` | обязателен | Текущее значение |
| `onValueChange` | `(value: T \| '') => void` | обязателен | Обработчик выбора |
| `placeholder` | `string` | — | Пустой недоступный вариант |
| `error` | `string` | — | Ошибка и ARIA-связь с сообщением |
| `hint` | `string` | — | Подсказка под полем |

### Badge

Наследует `HTMLAttributes<HTMLSpanElement>`.

| Prop | Тип | По умолчанию | Назначение |
| --- | --- | --- | --- |
| `variant` | `'neutral' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'neutral'` | Смысловой цвет |
| `dot` | `boolean` | `false` | Декоративная точка перед текстом |

### Card

Наследует `HTMLAttributes<HTMLElement>`; содержимое передаётся через `children`.

| Prop | Тип | По умолчанию | Назначение |
| --- | --- | --- | --- |
| `title` | `string` | — | Заголовок карточки |
| `description` | `string` | — | Подзаголовок |
| `action` | `ReactNode` | — | Действие в шапке |
| `footer` | `ReactNode` | — | Нижняя часть карточки |

### Modal

| Prop | Тип | По умолчанию | Назначение |
| --- | --- | --- | --- |
| `open` | `boolean` | обязателен | Видимость окна |
| `onClose` | `() => void` | обязателен | Закрытие по кнопке, Escape или клику по фону |
| `title` | `string` | обязателен | Доступное имя диалога |
| `description` | `string` | — | Описание диалога |
| `children` | `ReactNode` | обязателен | Содержимое |
| `footer` | `ReactNode` | — | Действия внизу |
| `closeLabel` | `string` | `'Close dialog'` | Доступное имя кнопки закрытия |

При открытии Modal переводит фокус на кнопку закрытия, удерживает Tab внутри окна, закрывается по Escape и возвращает фокус на исходный элемент.

## Пример использования

```tsx
import { useState } from 'react'
import { Badge, Button, Card, Input, Modal, Select } from './components'

type Role = 'reader' | 'editor'
const roles = [
  { value: 'reader', label: 'Reader' },
  { value: 'editor', label: 'Editor' },
] as const

export function Example() {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Role | ''>('')

  return <Card title="Workspace" action={<Badge variant="success" dot>Active</Badge>}>
    <Input label="Email" type="email" placeholder="you@example.com" value={email} onChange={event => setEmail(event.target.value)} />
    <Select<Role> label="Role" options={roles} value={role} onValueChange={setRole} placeholder="Choose a role" />
    <Button onClick={() => setOpen(true)}>Open details</Button>
    <Modal open={open} onClose={() => setOpen(false)} title="Details">
      <p>Dialog content</p>
    </Modal>
  </Card>
}
```

Подключите `src/styles/tokens.css` и `src/styles/components.css` один раз в точке входа приложения.

## Проверки

Проверено на финальной production-сборке в Edge, 16 декабря 2026 г.:

| Команда / проверка | Результат |
| --- | --- |
| `npm run typecheck` | ошибок нет |
| `npm run lint` | замечаний нет |
| `npm run test` | 10 тестов, все прошли |
| `npm run build` | успешно |
| `npm run browser:check` | темы, загрузка, валидация, мобильная ширина, фокус Modal и Escape прошли |
| Lighthouse Accessibility | **100/100**, эмуляция Moto G Power |

Для повторного браузерного прогона сначала выполните `npm run build` и `npm run preview` в отдельном терминале, затем `npm run browser:check`. Скрипт использует установленный Microsoft Edge по пути Windows по умолчанию; для другого браузера на Chromium задайте `BROWSER_PATH`, а для другого адреса preview — `PREVIEW_URL`.

Ограничения: компоненты экспортируются как исходный код внутри проекта, отдельный npm-пакет не публикуется. `npm audit --omit=dev` не выявил уязвимостей production-зависимостей; полный `npm audit` сообщил о 33 предупреждениях в dev-зависимостях (21 moderate, 10 high, 2 critical), включая инструменты проверок.

## Скриншоты

Все изображения — PNG, полученные из работающей production-сборки и отчёта Lighthouse.

### Светлая тема, полная страница

![Полная демонстрационная страница в светлой теме](docs/screenshots/desktop-light.png)

### Тёмная тема, полная страница

![Полная демонстрационная страница в тёмной теме](docs/screenshots/desktop-dark.png)

### Мобильная версия

![Мобильная демонстрационная страница](docs/screenshots/mobile-light.png)

### Открытое модальное окно

![Открытое модальное окно](docs/screenshots/modal-open.png)

### Ошибки валидации

![Состояния ошибки полей формы](docs/screenshots/form-validation.png)

### Lighthouse Accessibility

![Отчёт Lighthouse Accessibility со значением 100](docs/screenshots/lighthouse-accessibility.png)
