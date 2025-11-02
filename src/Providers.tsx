import axios from "axios";
import { createContext, ReactNode, useEffect, useState } from "react";
//Taken Inteface to define the userContext,what type of variables it going to take
interface userContextType {
  uid: string;
  setUid: React.Dispatch<React.SetStateAction<string>>;
  current: number;
  setCurrent: React.Dispatch<React.SetStateAction<number>>;
  income: number;
  setIncome: React.Dispatch<React.SetStateAction<number>>;
  sumExpenses: number;
  setSumExpenses: React.Dispatch<React.SetStateAction<number>>;
  investments: number;
  setInvestments: React.Dispatch<React.SetStateAction<number>>;
  savings: number;
  setSavings: React.Dispatch<React.SetStateAction<number>>;
}
export const userContext = createContext<userContextType | null>(null);
export default function Providers({ children }: { children: ReactNode }) {
  const [uid, setUid] = useState<string>("");
  const [current, setCurrent] = useState<number>(0);
  const [income, setIncome] = useState<number>(0);
  const [sumExpenses, setSumExpenses] = useState<number>(0);
  const [investments, setInvestments] = useState<number>(0);
  const [savings, setSavings] = useState<number>(0);
  useEffect(() => {
    const fetchUser = async () => {
      if (!uid) return;
      try {
        const res = await axios.get(`http://localhost:5000/users/${uid}`);
        setCurrent(Number(res.data.current) || 0);
        setIncome(Number(res.data.income) || 0);
        setSumExpenses(Number(res.data.sumExpenses) || 0);
        setInvestments(Number(res.data.investments) || 0);
        setSavings(Number(res.data.savings) || 0);
      } catch (err) {
        console.error("Failed to fetch user", err);
      }
    };
    fetchUser();
  }, [uid]);
  return (
    <userContext.Provider
      value={{
        uid,
        setUid,
        current,
        setCurrent,
        sumExpenses,
        setSumExpenses,
        income,
        setIncome,
        savings,
        setSavings,
        investments,
        setInvestments,
      }}
    >
      {children}
    </userContext.Provider>
  );
}
