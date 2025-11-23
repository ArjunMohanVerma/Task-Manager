import { Navigate } from "react-router-dom";
import { isLoggedIn } from "./utils/auth";

const ProtectedRoute = ({ children }) => {
  if (!isLoggedIn()) {
    return <Navigate to="/" replace />; // Redirect to login if not logged in
  }
  return children;
};

export default ProtectedRoute;