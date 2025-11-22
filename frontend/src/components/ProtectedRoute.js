import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, roleRequired }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user) return <Navigate to="/login" replace />;
  if (roleRequired && user.role !== roleRequired) return <Navigate to="/" replace />;

  return children;
}
