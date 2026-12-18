
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const ProtectedRoute = ({ allowedRoles }) => {

  const { user } = useAuth(); 

  

  // Check authentication
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check authorization
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
