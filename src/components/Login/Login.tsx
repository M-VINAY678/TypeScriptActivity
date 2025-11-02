import { signInWithEmailAndPassword, UserCredential } from "firebase/auth";
import { FormEvent, ReactElement, useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { toast } from "react-toastify";
import { userContext } from "../../Providers";
import "./login.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
export default function Login(): ReactElement {
  const context = useContext(userContext);
  if (!context) {
    throw new Error("userContext must be used within a UserProvider");
  }
  const { setUid } = context;
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const [mail, setMail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  //handleLogin
  const login = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      const userData: UserCredential = await signInWithEmailAndPassword(
        auth,
        mail,
        password
      );
      setUid(userData.user.uid);
      //remove debug logs
      toast.success("Logged In");
      navigate("/home/", { replace: true });
    } catch (err) {
      //do we need this?remove if not
      if (
        typeof err === "object" &&
        err != null &&
        "code" in err &&
        "message" in err
      ) {
        const e = err as { code?: string; message?: string };
        toast(e.message);
        switch (e.code) {
          case "auth/invalid-credential":
            setError(
              "Incorrect email or password. If you don't have an account, please sign up."
            );
            break;
          case "auth/too-many-requests":
            setError("Too many failed attempts. Try again later");
            break;
          case "auth/network-request-failed":
            setError("Network error. Please check your connection");
            break;
          default:
            setError("Something went wrong. Please try again");
        }
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="login-form-container">
        <form className="login-forms" onSubmit={login}>
          <h2>Login</h2>
          <div>
            <TextField
              label="Email"
              variant="outlined"
              fullWidth
              margin="normal"
              type="email"
              id="mail"
              name="mail"
              value={mail}
              onChange={(event) => {
                setMail(event.target.value);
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
              name="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
              }}
            />
          </div>
          <div className="error">{error ? error : ""}</div>
          <div>
            <Button
              variant="contained"
              color="primary"
              type="submit"
              disabled={loading}
            >
              {loading ? "Please Wait..." : "SUBMIT"}
            </Button>
          </div>
          <div>
            <span>Don't have an Account?</span>
            <Link to="/register">SignUp here</Link>
          </div>
        </form>
      </div>
    </>
  );
}
