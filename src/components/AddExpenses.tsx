import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { userContext } from "../Providers";
import { toast } from "react-toastify";
import "./addExpenses.css";
import {
  Box,
  Button,
  MenuItem,
  Select,
  TextField,
  InputLabel,
  FormControl,
} from "@mui/material";
export default function AddExpenses() {
  const { uid, current, setCurrent, sumExpenses, setSumExpenses, income } =
    useContext(userContext)!;
  const [expenseAmount, setExpenseAmount] = useState(0);
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [title, setTitle] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const addExpenses = async (event) => {
    event.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      if (Number(expenseAmount) > Number(current)) {
        toast.error("Expense is Greater than Current Amount!!");
        return;
      }
      const newSumExpenses = sumExpenses + Number(expenseAmount);
      const newCurrent = current - Number(expenseAmount);

      const now = new Date();
      const expenseData = {
        uid: uid,
        amount: Number(expenseAmount),
        category: category === "other" ? customCategory : category,
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString(),
        title: title,
        note: note,
      };
      //in our use case I feel having expenses under users is easier
      await axios.post("http://localhost:5000/expenses", expenseData);
      await axios.patch(`http://localhost:5000/users/${uid}`, {
        sumExpenses: newSumExpenses,
        current: newCurrent,
        //better naming here
      });
      setSumExpenses(newSumExpenses);
      setCurrent(newCurrent);

      toast.success("Expense Added");
      // Do we need to reset them?
      setExpenseAmount(0);
      setCategory("");
      setCustomCategory("");
      setTitle("");
      setNote("");
    } catch (error) {
      console.error("Error adding expense:", error);
      toast.error("Failed to add expense");
    } finally {
      setLoading(false);
    }
  };
  const categories = [
    { value: "investment", label: "Investment" },
    { value: "travelling", label: "Travelling" },
    { value: "food", label: "Food" },
    { value: "grocery", label: "Grocery" },
    { value: "shopping", label: "Shopping" },
    { value: "emi", label: "Emi" },
    { value: "entertainment", label: "Entertainment" },
    { value: "vacation", label: "Vacation" },
    { value: "other", label: "Other" },
  ];
  return (
    <>
      <div className="addExpenses-form-container">
        <form className="addExpenses-forms" onSubmit={addExpenses}>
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
              id="category"
              required
              fullWidth
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((cat) => (
                <MenuItem key={cat.value} value={cat.value}>
                  {cat.label}
                </MenuItem>
              ))}
            </TextField>
            {category === "other" && (
              <TextField
                id="customCategory"
                // label="Enter your Category"
                value={customCategory}
                onChange={(event) => setCustomCategory(event.target.value)}
                fullWidth
                margin="normal"
              />
            )}
          </div>
          <div>
            <TextField
              label="Amount"
              variant="outlined"
              fullWidth
              margin="normal"
              type="number"
              id="expenseAmount"
              name="expenseAmount"
              value={expenseAmount==0?"":expenseAmount}
              required
              onChange={(event) => {
                setExpenseAmount(Number(event.target.value));
              }}
            />
          </div>
          <div>
            <TextField
              label="Title"
              variant="outlined"
              fullWidth
              margin="normal"
              type="text"
              id="title"
              name="title"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
              }}
            />
          </div>
          <div>
            <TextField
              label="Description"
              variant="outlined"
              multiline
              maxRows={3}
              fullWidth
              margin="normal"
              type="text"
              id="note"
              name="note"
              value={note}
              onChange={(event) => {
                setNote(event.target.value);
              }}
            />
          </div>
          <div>
            <Button
              variant="contained"
              color="primary"
              type="submit"
              disabled={loading}
            >
              ADD EXPENSE
            </Button>
          </div>
          {/*<div>
            <label htmlFor="category">Enter the Category</label>
            <select
              id="category"
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
              }}
            >
              
              <option value="">Choose the Category</option>
              <option value="investment">Investment</option>
              <option value="travelling">Travelling</option>
              <option value="food">Food</option>
              <option value="grocery">Grocery</option>
              <option value="shopping">Shopping</option>
              <option value="emi">Emi</option>
              <option value="entertainment">Entertainment</option>
              <option value="vacation">Vacation</option>
              <option value="other">Other</option>
            </select>
            {category === "other" && (
              <div>
                <input
                  type="text"
                  id="customCategory"
                  value={customCategory}
                  placeholder="Enter your Category"
                  onChange={(event) => {
                    setCustomCategory(event.target.value);
                  }}
                />
              </div>
            )}
            <div>
              <label htmlFor="expenseAmount">Enter the Amount</label>
              <input
                type="number"
                id="expenseAmount"
                name="expenseAmount"
                value={expenseAmount}
                required
                onChange={(event) => {
                  setExpenseAmount(Number(event.target.value));
                }}
              />
            </div>
            <div>
              <label htmlFor="title">Enter the Title</label>
              <input
                type="text"
                id="title"
                name="title"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                }}
              />
            </div>
            <div>
              <label htmlFor="note">Enter the Description</label>
              <input
                type="text"
                id="note"
                name="note"
                value={note}
                onChange={(event) => {
                  setNote(event.target.value);
                }}
              />
            </div>
          </div>
          <div>
            <button type="submit" disabled={loading}>
              ADD EXPENSE
            </button>
          </div>*/}
        </form>
      </div>
    </>
  );
}
