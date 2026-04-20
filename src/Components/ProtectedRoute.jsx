import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthService from '../services/auth';

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = AuthService.isLoggedIn();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // إذا كان المستخدم مصادقًا، عرض المحتوى المحمي
  return <Outlet />;
};

export default ProtectedRoute;