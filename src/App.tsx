import "./App.css";
import AddExpenses from "./components/AddExpenses/AddExpenses";
import Dashboard from "./components/Dashboard/Dashboard";
import Expenses from "./components/Expenses/Expenses";
import Home from "./components/Home";
import Login from "./components/Login/Login";
import NotFound from "./components/NotFound";
import Profile from "./components/Profile/Profile";
import ProtectedRoute from "./components/ProtectedRoute";
import SignUp from "./components/SignUp/SignUp";
import { BrowserRouter, Routes, Route } from "react-router-dom";

//Make the folder structure clean and readable
//Move NavBar here
//go over the entire applications and add better namings for variables,components,functions.....(ex : state and loading)
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />}></Route>
          <Route path="/login" element={<Login />}></Route>
          {/* follow any one naming convention */}
          <Route path="/register" element={<SignUp />}></Route>
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          >
            {/* add protection for childs as well for better syntactactical explanation */}
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="addExpenses" element={<AddExpenses />} />
            <Route path="expenses" element={<Expenses />} />
          </Route>
          <Route path="*" element={<NotFound />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
