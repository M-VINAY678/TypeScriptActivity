import { ReactElement, useContext } from "react";
import { userContext } from "../../Providers";
import { useQuery } from "@tanstack/react-query";
import { PieChart, BarChart } from "@mui/x-charts";
import axios from "axios";
import Loading from "../Loading";
import "./dashBoradSytling.css";
type Categories<T> = {
  investment: T;
  travelling: T;
  food: T;
  grocery: T;
  shopping: T;
  emi: T;
  entertainment: T;
  vacation: T;
  other: T;
};
const categoryColors: Categories<string> = {
  investment: "#4e79a7", // cool blue
  travelling: "#f28e2b", // orange
  food: "#e15759", // coral red
  grocery: "#76b7b2", // teal
  shopping: "#59a14f", // green
  emi: "#edc949", // golden yellow
  entertainment: "#af7aa1", // purple
  vacation: "#ff9da7", // soft pink
  other: "#9c755f",
};
export default function Dashboard(): ReactElement {
  console.log("rerendered");
  const { uid, savings, investments, current } = useContext(userContext)!;

  const fetchExpenseDataInCategoryWise = async (): Promise<
    Categories<number>
  > => {
    const response = await axios.get(
      `http://localhost:5000/expenses?uid=${uid}`
    );
    const ResponseData = response.data;
    const sums: Categories<number> = {
      investment: 0,
      travelling: 0,
      food: 0,
      grocery: 0,
      shopping: 0,
      emi: 0,
      entertainment: 0,
      vacation: 0,
      other: 0,
    };
    //const filteredData= ResponseData.filter((data) => data.uid === uid);
    ResponseData.forEach((item) => {
      const category = item.category;
      const amount = Number(item.amount);
      if (sums.hasOwnProperty(category)) {
        sums[category] += amount;
      } else {
        sums.other += amount;
      }
    });
    return sums;
  };
  const { data, isLoading, error } = useQuery({
    queryKey: ["category", uid],
    queryFn: fetchExpenseDataInCategoryWise,
  });
  let chartData: Categories<number>;
  if (!data) {
    chartData = {
      investment: 0,
      travelling: 0,
      food: 0,
      grocery: 0,
      shopping: 0,
      emi: 0,
      entertainment: 0,
      vacation: 0,
      other: 0,
    };
  } else {
    chartData = data;
  }
  if (isLoading) {
    return (
      <>
        return <Loading />
      </>
    );
  }
  if (error) {
    return (
      <>
        <h2>Error....</h2>
      </>
    );
  }
  return (
    <>
      <div className="chart-container">
        <div>
          <BarChart
            series={[
              {
                data: Object.values(chartData),
              },
            ]}
            xAxis={[
              {
                data: Object.keys(chartData),
                colorMap: {
                  type: "ordinal",
                  colors: Object.keys(chartData).map(
                    (key) => categoryColors[key]
                  ), // map to your color mapping
                },
              },
            ]}
            yAxis={[{ width: 50 }]}
            width={700}
            height={500}
          />
        </div>
        <div>
          <BarChart
            series={[
              {
                data: [chartData.investment, current],
              },
              {
                data: [investments, savings],
              },
            ]}
            xAxis={[{ data: ["investments", "savings"] }]}
            yAxis={[{ width: 50 }]}
            width={300}
            height={500}
          />
        </div>
        <div>
          <PieChart
            series={[
              {
                data: Object.entries(chartData).map(([key, value], idx) => ({
                  id: idx,
                  value: value,
                  label: key,
                  color: categoryColors[key],
                })),
              },
            ]}
            width={400}
            height={400}
          />
        </div>
      </div>
    </>
  );
}
