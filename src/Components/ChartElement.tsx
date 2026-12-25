import React, { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { MonthProps } from "../Types";
import { getTitle, isCategoriesKey } from "./MonthResults";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: "top",
    },
  },
};

const colors = {
  comics: {
    line: "#F5B041",
    bg: "#FAD7A0",
  },
  tv_shows: {
    line: "#52BE80",
    bg: "#ABEBC6",
  },
  games: {
    line: "#EC7063",
    bg: "#F5B7B1",
  },
  movies: {
    line: "#5DADE2",
    bg: "#AED6F1",
  },
  books: {
    line: "#63ec70",
    bg: "#B1F5B7",
  },
  audiobooks: {
    line: "#E3F500",
    bg: "#F1FA7F",
  },
  drop: {
    line: "#999999",
    bg: "#CCCCCC",
  },
};

export const ChartElement = ({ data }: { data: MonthProps[] }) => {
  const [isOpen, setIsOpen] = useState(false);

  const showedData = Object.keys(colors).map((key) =>
    isCategoriesKey(key)
      ? {
          label: getTitle(key),
          data: data.map((month) => month.content[key]?.length || 0),
          borderColor: colors[key].line,
          backgroundColor: colors[key].bg,
        }
      : [],
  );

  const labels = data.map((month) => month.month);

  return (
    <React.Fragment>
      <button onClick={() => setIsOpen((status) => !status)}>
        {isOpen ? "Скрыть" : "Показать"} граф
      </button>
      {isOpen && (
        <div className="canvas-container">
          {/* @ts-ignore */}
          <Line options={options} data={{ labels, datasets: showedData }} />
        </div>
      )}
    </React.Fragment>
  );
};
