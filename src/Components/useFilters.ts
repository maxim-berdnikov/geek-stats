import { useState, useMemo } from "react";
import { DB } from "./DB";
import { MonthProps } from "../Types";

export type Category = "movies" | "tv_shows" | "comics" | "games" | "books" | "audiobooks";
export type ViewMode = "calendar" | "all";

const ALL_CATEGORIES: Category[] = ["movies", "tv_shows", "comics", "games", "books", "audiobooks"];

const CATEGORY_LABELS: Record<Category, string> = {
  movies: "Фильмы",
  tv_shows: "Сериалы",
  comics: "Комиксы",
  games: "Игры",
  books: "Книги",
  audiobooks: "Аудиокниги",
};

function extractYear(month: string): string {
  const parts = month.split(", ");
  if (parts.length === 2) {
    return "20" + parts[1];
  }
  return "";
}

export function useFilters() {
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [selectedCategories, setSelectedCategories] = useState<Set<Category>>(new Set(ALL_CATEGORIES));

  const years = useMemo(() => {
    const yearSet = new Set<string>();
    for (const month of DB) {
      const year = extractYear(month.month);
      if (year) yearSet.add(year);
    }
    return Array.from(yearSet).sort().reverse();
  }, []);

  const filteredDB = useMemo(() => {
    return DB.filter((month) => {
      const year = extractYear(month.month);
      if (selectedYear !== "all" && year !== selectedYear) return false;

      const hasVisibleCategory = Object.keys(month.content).some(
        (key) => selectedCategories.has(key as Category),
      );
      if (!hasVisibleCategory) return false;

      return true;
    }).map((month) => ({
      ...month,
      content: Object.fromEntries(
        Object.entries(month.content).filter(([key]) => selectedCategories.has(key as Category)),
      ) as MonthProps["content"],
    }));
  }, [selectedYear, selectedCategories]);

  const toggleCategory = (cat: Category) => {
    setSelectedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  return {
    years,
    selectedYear,
    setSelectedYear,
    selectedCategories,
    toggleCategory,
    filteredDB,
    CATEGORY_LABELS,
  };
}
