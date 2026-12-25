import React from "react";
import { ChartElement, MonthList } from "./Components";
import { useFilters, Category, ViewMode } from "./Components/useFilters";

const CATEGORY_LABELS: Record<Category, string> = {
  movies: "Фильмы",
  tv_shows: "Сериалы",
  comics: "Комиксы",
  games: "Игры",
  books: "Книги",
  audiobooks: "Аудиокниги",
};

export function App() {
  const {
    years,
    selectedYear,
    setSelectedYear,
    selectedCategories,
    toggleCategory,
    filteredDB,
  } = useFilters();

  const [viewMode, setViewMode] = React.useState<ViewMode>("calendar");

  const isAllView = viewMode === "all";

  return (
    <div className="app">
      <h1>Monthly Stats</h1>

      <div className="filters">
        <select
          className="filter-year"
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
        >
          <option value="all">Все годы</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>

        <div className="filter-categories">
          {(Object.keys(CATEGORY_LABELS) as Category[]).map((cat) => (
            <label key={cat} className="filter-category">
              <input
                type="checkbox"
                checked={selectedCategories.has(cat)}
                onChange={() => toggleCategory(cat)}
              />
              {CATEGORY_LABELS[cat]}
            </label>
          ))}
        </div>

        <button
          className="filter-show-all"
          onClick={() => setViewMode(isAllView ? "calendar" : "all")}
        >
          {isAllView ? "Свернуть" : "Раскрыть все"}
        </button>
      </div>

      <div>
        <ChartElement data={filteredDB} />
        <MonthList
          data={filteredDB}
          viewMode={viewMode}
          onViewModeChange={(mode) => setViewMode(mode)}
        />
      </div>
    </div>
  );
}
