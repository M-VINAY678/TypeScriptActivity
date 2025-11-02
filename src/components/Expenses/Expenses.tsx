import axios from "axios";
import { FormEvent, ReactElement, useContext, useState } from "react";
import { userContext } from "../../Providers";
import { queryClient } from "../../index";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Loading from "../Loading";
import useFetchData, { fetchExpenseData } from "../useFetchData";
import "./expenseStyling.css";
import { Button, MenuItem, TextField } from "@mui/material";
import { iExpenseData } from "../useFetchData";

export default function Expenses(): ReactElement {
  const [category, setCategory] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [filterData, setFilterData] = useState<iExpenseData[] | undefined>();

  const { uid, current, setCurrent, sumExpenses, setSumExpenses } =
    useContext(userContext)!;

  const { data, isLoading, error } = useFetchData("uid", uid, uid);
  if (isLoading) {
    return (
      <>
        <Loading />
      </>
    );
  }
  if (error) {
    if (error instanceof Error) {
      return (
        <>
          <div>{error.message}</div>
          <h2>Error....</h2>
        </>
      );
    }
  }
  let filter = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    let dataSortByCategory: iExpenseData[] | undefined = data;
    let dataSortByCategoryAndCategory: iExpenseData[] | undefined;
    if (!data) {
      return;
    }
    if (category) {
      dataSortByCategory = data.filter((expense) => {
        return expense.category === category;
      });
    }
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      if (dataSortByCategory) {
        dataSortByCategoryAndCategory = dataSortByCategory.filter((expense) => {
          const expenseDate = new Date(expense.date);
          return expenseDate >= start && expenseDate <= end;
        });
      }
    } else if (startDate) {
      const start = new Date(startDate);
      //start.setHours(0, 0, 0, 0);
      if (dataSortByCategory) {
        dataSortByCategoryAndCategory = dataSortByCategory.filter((expense) => {
          const expenseDate = new Date(expense.date);
          return expenseDate >= start;
        });
      }
    } else if (endDate) {
      const end = new Date(endDate);
      if (dataSortByCategory) {
        dataSortByCategoryAndCategory = dataSortByCategory.filter((expense) => {
          const expenseDate = new Date(expense.date);
          return expenseDate <= end;
        });
      }
    } else {
      dataSortByCategoryAndCategory = dataSortByCategory;
    }
    setFilterData(dataSortByCategoryAndCategory);
  };

  const deleteExpense = async (expenseId, amount) => {
    if (expenseId) {
      await axios.delete(`http://localhost:5000/expenses/${expenseId}`);
      const numberSumExpenses = sumExpenses - amount;
      const numberCurrent = current + amount;
      await axios.patch(`http://localhost:5000/users/${uid}`, {
        sumExpenses: Number(numberSumExpenses),
        current: Number(numberCurrent),
      });
      setCurrent(numberCurrent);
      setSumExpenses(numberSumExpenses);
      queryClient.invalidateQueries({ queryKey: ["expenses", uid] }); // Refresh data
    }
  };
  const expenseToShow: iExpenseData[] = Array.isArray(filterData)
    ? filterData
    : Array.isArray(data)
    ? data
    : [];
  return (
    <>
      <div className="expense-container">
        <div className="expense-left-container">
          <div className="expense-form-container">
            <form className="expense-forms" onSubmit={filter}>
              <div className="styleForMoney">
                Balance : <span> ₹ {current}</span>
              </div>
              <div className="styleForMoney">
                Total Expenses : <span> ₹ {sumExpenses}</span>
              </div>
              <div>
                <TextField
                  select
                  label="Enter the Category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  fullWidth
                >
                  <MenuItem value="investment">Investment</MenuItem>
                  <MenuItem value="travelling">Travelling</MenuItem>
                  <MenuItem value="food">Food</MenuItem>
                  <MenuItem value="grocery">Grocery</MenuItem>
                  <MenuItem value="shopping">Shopping</MenuItem>
                  <MenuItem value="emi">Emi</MenuItem>
                  <MenuItem value="entertainment">Entertainment</MenuItem>
                  <MenuItem value="vacation">Vacation</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </TextField>
              </div>

              <div>
                <TextField
                  label="Enter the Start Date"
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                    },
                  }}
                  fullWidth
                />
              </div>

              <div>
                <TextField
                  label="Enter the End Date"
                  type="date"
                  value={endDate}
                  onChange={(event) => setEndDate(event.target.value)}
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                    },
                  }}
                  fullWidth
                />
              </div>

              <div>
                <Button type="submit" variant="contained" color="primary">
                  SUBMIT
                </Button>
              </div>
            </form>
          </div>
        </div>
        <div className="expense-right-container">
          {expenseToShow &&
            expenseToShow.map((expense) => (
              <div style={{ marginBottom: "35px" }}>
                <Accordion key={expense.id}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <span>{expense.customCategory || expense.category}</span>
                    <span> {expense.amount}</span>
                    <span>{expense.date}</span>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography>
                      <strong>Title:</strong> {expense.title} <br />
                      <strong>Date:</strong> {expense.date} <br />
                    </Typography>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => deleteExpense(expense.id, expense.amount)}
                      sx={{ mt: 1 }}
                    >
                      Delete
                    </Button>
                  </AccordionDetails>
                </Accordion>
              </div>
            ))}
        </div>
      </div>
    </>
  );
}
