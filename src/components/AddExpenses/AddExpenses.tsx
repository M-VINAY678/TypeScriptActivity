import axios from "axios";
import { ReactElement, useContext, useState } from "react";
import { userContext } from "../../Providers";
import { toast } from "react-toastify";
import "./addExpenses.css";
import { Button, MenuItem, TextField } from "@mui/material";
interface iCategoryType {
  value: string;
  label: string;
}
interface iExpenseData {
  uid: string;
  amount: number;
  category: string;
  date: string;
  time: String;
  title: string;
  note: string;
}
const categories: iCategoryType[] = [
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
export default function AddExpenses(): ReactElement {
  const { uid, current, setCurrent, sumExpenses, setSumExpenses } =
    useContext(userContext)!;
  const [expenseAmount, setExpenseAmount] = useState<number>(0);
  const [category, setCategory] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const [customCategory, setCustomCategory] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  if (!uid) {
    return <>Error....</>;
  }

  const addExpenses = async (
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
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
      const expenseData: iExpenseData = {
        uid: uid,
        amount: Number(expenseAmount),
        category: category === "other" ? customCategory : category,
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString(),
        title: title,
        note: note,
      };
      await axios.post<void>("http://localhost:5000/expenses", expenseData);
      await axios.patch<void>(`http://localhost:5000/users/${uid}`, {
        sumExpenses: newSumExpenses,
        current: newCurrent,
      });
      setSumExpenses(newSumExpenses);
      setCurrent(newCurrent);

      toast.success("Expense Added");
      // Do we need to reset them?
      //Here we need to reset them, because user can clearly seen they have added their expenses,
      //by resetting,the data entered in the form would be cleared automatically.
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
                label="Enter the Custom Category"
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
              value={expenseAmount === 0 ? "" : expenseAmount}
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
        </form>
      </div>
    </>
  );
}
