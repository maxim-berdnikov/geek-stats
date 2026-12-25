import React from "react";
import { MonthProps } from "../Types";
import clsx from "classnames";

type Category = keyof MonthProps["content"];

export const Categories: Record<Category, string> = {
  movies: "Фильмы",
  tv_shows: "Сериалы",
  comics: "Комиксы",
  games: "Игры",
  books: "Книги",
  audiobooks: "Аудиокниги",
  drop: "Бросил",
};

export const isCategoriesKey = (
  value: string,
): value is keyof typeof Categories => {
  return Object.keys(Categories).includes(value);
};

export const getTitle = (key: string) => {
  if (isCategoriesKey(key)) {
    return Categories[key];
  }

  return null;
};

export const MonthResults = ({
  data,
  selectedMonth,
  handleBack,
}: {
  data: MonthProps[];
  selectedMonth: string;
  handleBack: () => void;
}) => {
  const currentMonth: MonthProps = data.filter(
    (month) => month.month === selectedMonth,
  )[0];

  return (
    <div className="result">
      <div className="back-button" onClick={handleBack}>
        Назад
      </div>
      {currentMonth !== undefined ? (
        <>
          <h2>{currentMonth.month}</h2>
          {Object.keys(currentMonth.content)
            .sort()
            .map((key) => {
              const values = currentMonth.content[key as Category];
              return values?.length ? (
                <div>
                  <h3>{getTitle(key)}</h3>
                  {values.map((value) =>
                    typeof value === "string" ? (
                      <p key={value}>{value}</p>
                    ) : (
                      <p
                        key={value.title}
                        className={clsx(value.perfect && "perfect")}
                      >
                        {value.title}
                      </p>
                    ),
                  )}
                </div>
              ) : null;
            })}
        </>
      ) : (
        void 0
      )}
    </div>
  );
};
