import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useContext } from "react";
import { userContext } from "../Providers";

//fetch only the needed data
export const fetchExpenseData = async (uid) => {
    const response = await axios.get("http://localhost:5000/expenses/")
    const ResponseData = response.data;
    const filteredData = (ResponseData).filter(data => data.uid === uid);
    return (filteredData);
};

const useFetchData = (queryKeyName, queryKeyValue, functionToBeExecuted,params) => {
    return( useQuery({
        queryKey: [queryKeyName, queryKeyValue],
        queryFn: ()=>functionToBeExecuted(params)
    }));
}
export default useFetchData;