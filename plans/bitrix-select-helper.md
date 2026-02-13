# План: Интеграция поиска и сортировки select'ов в UI-панель

## Цель

Добавить в существующую UI-панель userscript'а новое окно «Select Helper» для работы с select'ами свойств (`UF_PROPS_PRODUCT_DETAIL_T[N][VALUE]` и др.) на любой странице, где авторизован как админ.

---

## Архитектура

### Диаграмма взаимодействия

```mermaid
flowchart TB
    subgraph UI Panel
        MP[MiniLauncher]
        PS[PanelShell]
        SHW[SelectHelperWindow]
    end

    subgraph Features
        SH[SelectHelper]
    end

    subgraph Any Admin Page
        S1[select UF_PROPS...N1]
        S2[select UF_PROPS...N2]
        S3[select UF_PROPS...N3]
    end

    MP --> PS
    PS -->|кнопка Select| SHW
    SHW -->|scan| SH
    SH -->|querySelectorAll| S1
    SH -->|querySelectorAll| S2
    SH -->|querySelectorAll| S3
    SHW -->|sortSelect| SH
    SHW -->|filterSelect| SH
```

---

## Файловая структура

```
packages/
├── features/
│   └── site-enhancements/
│       ├── index.ts                    # [ИЗМЕНИТЬ] добавить экспорт
│       └── select-helper/              # [НОВОЕ]
│           ├── index.ts
│           └── select-helper.ts
│
├── shared/
│   └── types/
│       └── selectHelper.ts             # [НОВОЕ] типы
│
└── ui-kit/
    └── src/
        └── components/
            ├── layout/
            │   ├── index.ts            # [ИЗМЕНИТЬ] добавить экспорт
            │   └── SelectHelperWindow/ # [НОВОЕ]
            │       ├── index.ts
            │       ├── SelectHelperWindow.tsx    # главный компонент с переключением режимов
            │       ├── SelectListView.tsx        # режим 1: список select'ов
            │       ├── OptionsSearchView.tsx     # режим 2: поиск по опциям
            │       └── SelectItem.tsx            # строка select в списке
            └── primitives/
                └── SearchInput/        # [НОВОЕ] переиспользуемый компонент
                    ├── index.ts
                    └── SearchInput.tsx
```

---

## Контракты данных

### Типы (`packages/shared/types/selectHelper.ts`)

```typescript
/** Информация о найденном select */
export interface SelectInfo {
  /** Уникальный ID для React key */
  id: string;
  /** name атрибут, например UF_PROPS_PRODUCT_DETAIL_T[1][VALUE] */
  name: string;
  /** Номер в скобках [N] */
  index: number;
  /** Количество опций */
  optionsCount: number;
  /** Текст связанного label если есть */
  label?: string;
}

/** Опции для сканирования */
export interface SelectScanOptions {
  /** Паттерн для поиска select по name */
  namePattern: RegExp;
  /** Минимальное количество опций для включения в список */
  minOptions?: number;
}
```

### Класс SelectHelper (`packages/features/.../select-helper.ts`)

```typescript
export class SelectHelper {
  /** Сканирует страницу и возвращает список найденных select'ов */
  scan(options?: SelectScanOptions): SelectInfo[];

  /** Сортирует опции в select по алфавиту (кириллица) */
  sortSelect(selectElement: HTMLSelectElement): void;

  /** Фильтрует опции по поисковому запросу */
  filterSelect(selectElement: HTMLSelectElement, query: string): void;

  /** Восстанавливает все опции (отменяет фильтрацию) */
  restoreSelect(selectElement: HTMLSelectElement): void;

  /** Подсвечивает select на странице (scroll + outline) */
  highlightSelect(selectElement: HTMLSelectElement): void;

  /** Получить элемент select по ID из SelectInfo */
  getSelectElement(id: string): HTMLSelectElement | null;
}
```

### Props компонентов

#### SelectHelperWindow

```typescript
export interface SelectHelperWindowProps {
  /** Паттерн для поиска select'ов */
  namePattern?: RegExp;
  /** Минимальное количество опций */
  minOptions?: number;
}
```

#### SelectListView

```typescript
export interface SelectListViewProps {
  selects: SelectInfo[];
  onScan: () => void;
  onSelect: (info: SelectInfo) => void; // переход в режим поиска опций
  onSort: (id: string) => void;
  onHighlight: (id: string) => void;
  isScanning: boolean;
}
```

#### OptionsSearchView

```typescript
export interface OptionsSearchViewProps {
  selectInfo: SelectInfo;
  onBack: () => void; // возврат к списку select'ов
  onSelectOption: (value: string) => void; // выбор опции в select
}

/** Опция select'а для отображения */
export interface SelectOption {
  value: string;
  text: string;
}
```

#### SelectItem

```typescript
export interface SelectItemProps {
  info: SelectInfo;
  onSort: (id: string) => void;
  onHighlight: (id: string) => void;
  onClick: (info: SelectInfo) => void; // клик для перехода в поиск опций
}
```

#### SearchInput

```typescript
export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
}
```

---

## План реализации

### Этап 1: Типы и утилиты

- [ ] Создать `packages/shared/types/selectHelper.ts` с интерфейсами
- [ ] Экспортировать из `packages/shared/types/index.ts`

### Этап 2: Класс SelectHelper

- [ ] Создать `packages/features/site-enhancements/select-helper/select-helper.ts`
- [ ] Реализовать методы:
  - `scan()` — поиск select по паттерну (по умолчанию `UF_PROPS_PRODUCT_DETAIL_T\[(\d+)\]\[VALUE\]`)
  - `sortSelect()` — сортировка с сохранением первой пустой опции
  - `filterSelect()` — фильтрация с сохранением оригинала в `_originalOptions`
  - `restoreSelect()` — восстановление из `_originalOptions`
  - `highlightSelect()` — scroll + временный outline
- [ ] Создать `index.ts` с экспортом
- [ ] Добавить экспорт в `packages/features/site-enhancements/index.ts`

### Этап 3: UI компоненты

- [ ] Создать `SearchInput` примитив с debounce
- [ ] Создать `SelectItem` — строка select с кнопками (сортировать, показать)
- [ ] Создать `SelectListView` — режим 1: список найденных select'ов
- [ ] Создать `OptionsSearchView` — режим 2: поиск по опциям выбранного select'а
- [ ] Создать `SelectHelperWindow` — главный компонент с переключением режимов
- [ ] Добавить экспорт в `packages/ui-kit/src/components/layout/index.ts`

### Этап 4: Интеграция в UserPanel

- [ ] Добавить кнопку «Select» в PanelShell через `extraShellButtons`
- [ ] Добавить окно «Select Helper» через `extraWindows`
- [ ] Передать `SelectHelperWindow` как content

### Этап 5: Интеграция в automation

- [ ] Обновить `packages/automation/src/app/App.tsx`
- [ ] Добавить extraShellButtons и extraWindows в UserPanel
- [ ] Проверить typecheck
- [ ] Собрать production build

---

## UX Flow

### Режим 1: Список select'ов

1. Пользователь открывает панель (клик по MiniLauncher)
2. Нажимает кнопку «Select» в PanelShell
3. Открывается окно «Select Helper» с кнопкой «Сканировать»
4. После сканирования появляется список найденных select'ов:

   ```
   [Сканировать]

   ─────────────────────────────────────────────────
   [1] UF_PROPS_PRODUCT_DETAIL_T[1][VALUE] (45 опций)
       [↕ Сортировать] [👁 Показать на странице]

   [2] UF_PROPS_PRODUCT_DETAIL_T[2][VALUE] (38 опций)
       [↕ Сортировать] [👁 Показать на странице]
   ```

### Режим 2: Поиск по опциям (при клике на select)

5. При клике на строку select'а → открывается режим поиска по опциям:

   ```
   [← Назад к списку]   UF_PROPS_PRODUCT_DETAIL_T[1][VALUE]

   ┌─────────────────────────────────────────────────┐
   │ 🔍 Поиск опции...                               │
   └─────────────────────────────────────────────────┘

   Найдено: 5 из 45 опций
   ─────────────────────────────────────────────────
   • Белый
   • Белый перламутр
   • Бело-золотой
   • Бежевый
   • Бежевый металлик
   ```

6. При вводе текста — список фильтруется в реальном времени (debounce 300ms)
7. При клике на опцию — она выбирается в select'е на странице
8. Кнопка «Назад» — возврат к списку select'ов

### Кнопки в списке select'ов

- **↕ Сортировать** — сортирует опции в select по алфавиту (кириллица)
- **👁 Показать** — scroll к select + временная подсветка на странице

---

## Технические детали

### Debounce

Использовать существующий `debounce` из `@workspace/shared/utils`.

### Кеширование оригинальных опций

При первой фильтрации сохранять `Array.from(select.options)` в `select._originalOptions`.

### Идентификация select'ов

Для получения элемента по ID использовать атрибут `name` как селектор:

```typescript
document.querySelector(`select[name="${name}"]`);
```

### Сортировка кириллицы

```typescript
options.sort((a, b) => a.textContent.trim().localeCompare(b.textContent.trim(), "ru"));
```
