import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import LoadingState from '../components/LoadingState';

const ProtectedAdminRoute = () => {
  const { adminUser, loading } = useStore();

  if (loading) {
    return <LoadingState message="Checking authentication session..." />;
  }

  if (!adminUser) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedAdminRoute;
