import { ReactElement } from "react";
import { Link } from "react-router-dom";

export default function NotFound(): ReactElement {
  return (
    <>
      <div>
        Page Not Found <Link to="/home">Click Here</Link>
      </div>
    </>
  );
}
