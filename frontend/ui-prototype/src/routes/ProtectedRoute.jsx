
import { Navigate, Outlet } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import useAuth from "../hooks/useAuth";

export default function ProtectedRoute({ allowedRoles }) {

  const { user, loading, isAuthenticated } = useAuth();

  // Wait while checking authentication

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col
                      items-center justify-center
                      gap-4 bg-[#080e1c]">

        <LoaderCircle
          size={42}
          className="animate-spin text-indigo-500"
        />

        <p className="text-slate-400">
          Checking authentication...
        </p>

      </div>
    );
  }

  // Redirect unauthenticated users

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // Check user role

  if (allowedRoles && !allowedRoles.includes(user.role)) {

    return (
      <Navigate
        to={
          user.role === "ADMIN"
            ? "/admin/dashboard"
            : "/dashboard"
        }
        replace
      />
    );

  }

  // Allow access

  return <Outlet />;
}
