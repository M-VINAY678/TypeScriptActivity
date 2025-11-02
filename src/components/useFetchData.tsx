import { useQuery } from "@tanstack/react-query";
import axios from "axios";
export interface iExpenseData {
  id: string;
  uid: string;
  amount: number;
  category: string;
  date: string;
  time: string;
  title: string;
  note: string;
  customCategory?: string;
}
//fetch only the needed data
export const fetchExpenseData = async (
  uid: string
): Promise<iExpenseData[] | undefined> => {
  const response = await axios.get(`http://localhost:5000/expenses?uid=${uid}`);
  const ResponseData: iExpenseData[] = response.data;
  return ResponseData;
};

const useFetchData = (
  queryKeyName: string,
  queryKeyValue: string,
  params: string
): {
  data: iExpenseData[] | undefined;
  isLoading: boolean;
  error: Error | null;
} => {
  const { data, isLoading, error } = useQuery<
    iExpenseData[] | undefined,
    Error | null
  >({
    queryKey: [queryKeyName, queryKeyValue],
    queryFn: () => fetchExpenseData(params),
  });
  return { data, isLoading, error };
};
export default useFetchData;
