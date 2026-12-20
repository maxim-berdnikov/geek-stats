# GIGACODE.md — geek-stats

## О проекте

**geek-stats** — персональный React-приложение для трекинга медиа-потребления по месяцам (фильмы, сериалы, комиксы, игры, книги, аудиокниги). Данные хранятся инлайн в `DB.ts`. Деплой на GitHub Pages.

**Стек:** React 17 + TypeScript 4.5 + Chart.js 3 + react-chartjs-2 + Create React App (react-scripts 5).

---

## Архитектура

```
src/
├── App.tsx                 # Корневой компонент (ChartElement + MonthList)
├── index.tsx               # Точка входа (ReactDOM.render, StrictMode)
├── index.css               # Глобальные стили + компоненты
├── react-app-env.d.ts      # Директив для CRA типов
├── Components/
│   ├── index.ts            # Экспорты: ChartElement, MonthList
│   ├── ChartElement.tsx    # Line-график (Chart.js) по категориям
│   ├── MonthList.tsx       # Контейнер: Calendar + MonthResults
│   ├── Calendar.tsx        # Календарь-список месяцев (DB.reverse())
│   ├── MonthResults.tsx    # Детализация месяца (категории + названия)
│   ├── DB.ts               # БД данных (MonthProps[], ~900 строк)
│   └── styles.css          # Стили Calendar
└── Types/
    └── index.tsx           # MonthProps — единственная тип-декларация
```

**Потоки данных:**
1. `DB.ts` → `Calendar.tsx` (отображение месяцев)
2. `Calendar` → `MonthList` (selectedMonth, handleBack)
3. `MonthList` → `MonthResults` (отображение контента месяца)
4. `DB.ts` → `ChartElement` (Line-график по всем месяцам)

---

## Команды

```bash
npm start          # Dev-сервер (localhost:3000, hot reload)
npm test           # Тесты (Jest, watch mode)
npm run build      # Продакшн-билд → build/
npm run deploy     # Деплой на GitHub Pages (gh-pages)
```

---

## Конвенции

- **Файлы:** PascalCase для компонентов (`*.tsx`), camelCase для утилит (`*.ts`)
- **Экспорты:** именованные (`export const / export function`), нет default-экспортов
- **Типизация:** `strict: true` в tsconfig. `MonthProps` — единственный тип данных
- **Стили:** CSS-классы в camelCase через `className` + `classnames` / `clsx`
- **Категории:** movies, tv_shows, comics, games, books, audiobooks (опциональные)
- **Игры:** `{ title: string; perfect?: boolean }` — perfect = 100% прохождение
- **Язык интерфейса:** русский (категории, кнопки, навигация)
- **Данные:** DB.ts — единственный источник правды, не вынесен в API/файл

---

## Развёртывание

- **Хост:** GitHub Pages
- **URL:** https://maxim-berdnikov.github.io/geek-stats/
- **CI/CD:** `.github/workflows/main.yml` — авто-деплой при push в master
- **Механизм:** `gh-pages` npm-пакет (npm run deploy)

---

## Известные особенности

- `DB.reverse()` мутирует исходный массив в `Calendar.tsx` (побочный эффект)
- `@ts-ignore` на `<Line />` в `ChartElement.tsx` (несовместимость типов react-chartjs-2)
- `games` в `MonthResults` рендерит `{ title }` через `clsx` с классом `perfect`
- `Calendar` не обрабатывает пустые месяцы (DB может содержать месяцы без контента)
- Тестов нет (Testing Library подключён, но не используется)
