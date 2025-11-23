import { Navigate } from "react-router-dom";
import { isLoggedIn } from "./utils/auth";

const PublicRoute = ({ children }) => {
  if (isLoggedIn()) {
    return <Navigate to="/home" replace />; // Redirect to home if already logged in
  }
  return children;
};

export default PublicRoute;