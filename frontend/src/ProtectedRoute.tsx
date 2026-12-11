import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "./redux/store";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isCheckingSession } = useSelector(
    (state: RootState) => state.auth
  );

  // Wait for the answer before deciding, or a page refresh would
  // send a logged-in user to the login page.
  if (isCheckingSession)
    return <p className="text-center py-20">Loading...</p>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default ProtectedRoute;
