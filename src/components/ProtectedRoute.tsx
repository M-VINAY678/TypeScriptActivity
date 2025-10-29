import { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "./firebase";
import { userContext } from "../Providers";
import Loading from "./Loading";
export default function ProtectedRoute({children}) {
    const [user, setUser] = useState<null | User>(null);     
    const {setUid} = useContext(userContext)!;
    const [loading, setLoading] = useState(true); 
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);   
            if(currentUser){
                setUid(currentUser.uid); 
            }
            else
            {
                setUid(""); 
            }
            setLoading(false);     
        });
        return () => unsubscribe();
    }, [setUid]);
    if (loading) {
        return <Loading/>
    }
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    return children;
}
