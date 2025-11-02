import { createUserWithEmailAndPassword, UserCredential } from "firebase/auth";
import { useContext, useState } from "react";
import { auth } from "../firebase";
import { toast } from "react-toastify";
import { FirebaseError } from "firebase/app";
import { Link, useNavigate } from "react-router-dom";
import { userContext } from "../../Providers";
import axios from "axios";
import "./signUp.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
export default function SignUp() {
  //remove unused variables and imports across the application
  const { setUid } = useContext(userContext)!;
  //add better namings for state and Loading
  const [state, setState] = useState<{ password: string; email: string }>({
    password: "",
    email: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const getErrorMessage = (code: string): string => {
    switch (code) {
      case "auth/email-already-in-use":
        return "This email is already registered. Please log in instead.";
      case "auth/invalid-email":
        return "The email address is invalid.";
      case "auth/weak-password":
        return "Password is too weak. Try adding numbers & symbols.";
      case "auth/network-request-failed":
        return "Network error. Check your internet connection.";
      default:
        return "Something went wrong. Please try again.";
    }
  };
  const handleRegister = async (e) => {
    e.preventDefault();
    //we don't need this
    if (loading) return;
    setLoading(true);
    try {
      const userData: UserCredential = await createUserWithEmailAndPassword(
        auth,
        state.email,
        state.password
      );
      //use optional chaining to avoid unexpected errors
      const id = userData.user.uid;
      setUid(id);
      //use atleast one useMutation
      await axios.post<void>("http://localhost:5000/users", { id: id });
      toast.success("Successfully Registered");
      navigate("/home/profile/", { replace: true });
      //What if user tries to access login/signup page after logged in
    } catch (err) {
      const e: FirebaseError = err as FirebaseError;
      const friendlyMsg: string = getErrorMessage(e.code);
      toast.error(friendlyMsg);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="signUp-form-container">
      <form className="signUp-forms" onSubmit={handleRegister}>
        <h2>SignUp</h2>
        <div>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            margin="normal"
            type="email"
            id="email"
            value={state.email}
            name="email"
            onChange={(event) => {
              setState({ ...state, email: event.target.value });
            }}
          />
        </div>
        <div>
          <TextField
            label="Password"
            variant="outlined"
            fullWidth
            margin="normal"
            type="password"
            id="password"
            value={state.password}
            name="password"
            onChange={(event) => {
              setState({ ...state, password: event.target.value });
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
            {loading ? "Please wait..." : "SUBMIT"}
          </Button>
        </div>
        <div>
          <span>Already have an Account?</span>
          <Link to="/login">login here</Link>
        </div>
      </form>
    </div>
  );
}
