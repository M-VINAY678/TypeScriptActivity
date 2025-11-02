import { Outlet } from "react-router-dom";
import Navbar from "./Navbar/Navbar";
import { ReactElement } from "react";

export default function Home(): ReactElement {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}
