import React from "react";
import { MonthProps } from "../Types";
import clsx from "classnames";
import { getTitle } from "./MonthResults";

type Category = keyof MonthProps["content"];

export const AllMonths = ({ data }: { data: MonthProps[] }) => {
  if (data.length === 0) {
    return <div className="result">Нет данных для отображения</div>;
  }

  return (
    <div className="all-months">
      {data.map((month) => (
        <div key={month.month} className="all-months__block">
          <h2 className="all-months__title">{month.month}</h2>
          {Object.keys(month.content)
            .sort()
            .map((key) => {
              const values = month.content[key as Category];
              if (!values?.length) return null;

              const label = getTitle(key);
              if (!label) return null;

              return (
                <div key={key} className="all-months__category">
                  <h3 className="all-months__category-title">{label}</h3>
                  {values.map((value) =>
                    typeof value === "string" ? (
                      <p key={value} className="all-months__item">
                        {value}
                      </p>
                    ) : (
                      <p
                        key={value.title}
                        className={clsx(
                          "all-months__item",
                          value.perfect && "all-months__item--perfect",
                        )}
                      >
                        {value.title}
                        {value.perfect && " ✓"}
                      </p>
                    ),
                  )}
                </div>
              );
            })}
        </div>
      ))}
    </div>
  );
};
