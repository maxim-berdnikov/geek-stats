import React, { useState } from "react";
import { Calendar } from "./Calendar";
import { MonthResults } from "./MonthResults";
import { AllMonths } from "./AllMonths";
import { MonthProps } from "../Types";
import "./styles.css";

export type ViewMode = "calendar" | "all";

export function MonthList({
  data,
  viewMode,
  onViewModeChange,
}: {
  data: MonthProps[];
  viewMode: ViewMode;
  onViewModeChange?: (mode: ViewMode) => void;
}) {
  const [showList, setShowList] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState("");

  const handleMonthClick = (event: React.MouseEvent) => {
    setShowList(true);
    const target = event.target as HTMLTextAreaElement;
    setSelectedMonth(target.id);
    onViewModeChange?.("calendar");
  };

  const handleBack = () => {
    setShowList(false);
    setSelectedMonth("");
    onViewModeChange?.("calendar");
  };

  return (
    <div className="container">
      <Calendar
        data={data}
        handleMonthClick={handleMonthClick}
        isCollapsed={showList}
      />
      {viewMode === "calendar" && showList && (
        <MonthResults
          data={data}
          selectedMonth={selectedMonth}
          handleBack={handleBack}
        />
      )}
      {viewMode === "all" && <AllMonths data={data} />}
    </div>
  );
}
