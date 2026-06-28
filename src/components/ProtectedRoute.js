// src/components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";  // <-- Fix relative path here

const ProtectedRoute = ({ children }) => {
  const { isAdminLoggedIn } = useAuth();

  if (!isAdminLoggedIn) {
     return <Navigate to="/admin/login" />;
  }

  return children;
};

export default ProtectedRoute;
