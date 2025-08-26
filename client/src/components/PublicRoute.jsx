import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function PublicRoute() {
  const { currentUser } = useSelector((state) => state.user);

  // Redirect to dashboard if the user is logged in
  if (currentUser) {
    return <Navigate to="/dashboard?tab=profile" replace />;
  }

  // Otherwise, render the child routes
  return <Outlet />;
}
