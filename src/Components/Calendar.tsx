import { MouseEvent, useEffect, useState } from "react";
import { MonthProps } from "../Types";
import classNames from "classnames";

export const Calendar = ({
  data,
  handleMonthClick,
  isCollapsed,
}: {
  data: MonthProps[];
  handleMonthClick: (event: MouseEvent) => void;
  isCollapsed: boolean;
}) => {
  const [list, setList] = useState<MonthProps[]>([]);

  useEffect(() => {
    setList([...data].reverse());
  }, [data]);

  return (
    <div className={classNames("list", isCollapsed && "list__collapsed")}>
      {list.map((month) => (
        <div
          className="list_item"
          key={month.month}
          id={month.month}
          onClick={handleMonthClick}
        >
          {month.month}
        </div>
      ))}
    </div>
  );
};
