import axios from "axios";
import { FormEvent, useContext, useEffect, useState } from "react";
import { userContext } from "../../Providers";
import { toast } from "react-toastify";
import "./profile.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
interface iProfileInfo {
  id: string;
  name: string;
  phno: string;
  income: number;
  savings: number;
  investments: number;
  sumExpenses: number;
  current: number;
}
export default function Profile() {
  const context = useContext(userContext)!;
  const {
    uid,
    current,
    setCurrent,
    income,
    setIncome,
    sumExpenses,
    setSumExpenses,
  } = context;
  const [name, setName] = useState<string>("");
  const [phno, setPhno] = useState<string>("");
  const [savings, setSavings] = useState<number>(0);
  const [investments, setInvestments] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const saveChanges = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      const numberIncome: number = Number(income);
      const numberSavings: number = Number(savings);
      const numberInvestements: number = Number(investments);
      const numberSumExpenses: number = Number(sumExpenses);
      const numberCurrent: number = numberIncome - numberSumExpenses;
      if (!name.trim()) {
        toast.error("Name is required");
        return;
      }
      if (!/^\d{10}$/.test(phno)) {
        toast.error("Phone number must be 10 digits");
        return;
      }
      if (numberIncome <= 0) {
        toast.error("Income must be greater than 0");
        return;
      }
      if (numberSavings < 0) {
        toast.error("Savings cannot be negative");
        return;
      }
      if (numberInvestements < 0) {
        toast.error("Investments cannot be negative");
        return;
      }
      if (numberSavings > numberIncome) {
        toast.error("Savings should be less than Income");
        return;
      }
      if (numberInvestements > numberIncome) {
        toast.error("Investments should be less than Income");
        return;
      }
      if (numberSavings + numberInvestements > numberIncome) {
        toast.error(
          "Sum of Investments and Savings should be less than Income"
        );
        return;
      }
      const ProfileInfo: iProfileInfo = {
        id: uid,
        name: name,
        phno: phno,
        income: numberIncome,
        savings: numberSavings,
        investments: numberInvestements,
        sumExpenses: numberSumExpenses,
        current: numberCurrent,
      };
      await axios.patch<void>(
        `http://localhost:5000/users/${uid}`,
        ProfileInfo
      );
      setIncome(numberIncome);
      setSavings(numberSavings);
      setInvestments(numberInvestements);
      setSumExpenses(numberSumExpenses);
      setCurrent(numberCurrent);
      toast.success("Successful Saved Your Changes");
    } catch (error) {
      toast.error("Error occured while updating profile details.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(`http://localhost:5000/users/${uid}`);
      const userData: iProfileInfo = response.data;
      setName(userData.name || "");
      setPhno(userData.phno || "");
      setIncome(userData.income || 0);
      setSavings(userData.savings || 0);
      setInvestments(userData.investments || 0);
      setSumExpenses(userData.sumExpenses || 0);
      setCurrent(userData.current || 0);
    };
    fetchData();
  }, [uid]);
  return (
    <>
      <div className="profile-form-container">
        <form className="profile-forms" onSubmit={saveChanges}>
          <div className="styleForMoney">
            Balance : <span> ₹ {current}</span>
          </div>
          <div className="styleForMoney">
            Total Expenses : <span> ₹ {sumExpenses}</span>
          </div>
          <div>
            <TextField
              label="Name"
              variant="outlined"
              fullWidth
              margin="normal"
              type="text"
              id="name"
              name="name"
              value={name}
              required
              onChange={(event) => {
                setName(event.target.value);
              }}
            />
          </div>
          <div>
            <TextField
              label="Phone Number"
              variant="outlined"
              fullWidth
              margin="normal"
              type="number"
              id="phno"
              name="phno"
              value={phno}
              onChange={(event) => {
                setPhno(event.target.value);
              }}
            />
          </div>
          <div>
            <TextField
              label="Income"
              variant="outlined"
              fullWidth
              margin="normal"
              type="number"
              id="income"
              name="income"
              value={income}
              required
              onChange={(event) => {
                setIncome(Number(event.target.value));
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">₹</InputAdornment>
                  ),
                },
              }}
            />
          </div>
          <div>
            <TextField
              label="Savings Needed"
              variant="outlined"
              fullWidth
              margin="normal"
              type="number"
              id="savings"
              name="savings"
              value={savings}
              required
              onChange={(event) => {
                setSavings(Number(event.target.value));
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">₹</InputAdornment>
                  ),
                },
              }}
            />
          </div>
          <div>
            <TextField
              label="Investment Needed"
              variant="outlined"
              fullWidth
              margin="normal"
              type="number"
              id="investments"
              name="investments"
              value={investments}
              required
              onChange={(event) => {
                setInvestments(Number(event.target.value));
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">₹</InputAdornment>
                  ),
                },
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
              {loading ? "Please Wait..." : "SAVE CHANGES"}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
