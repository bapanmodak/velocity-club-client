import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import UseAuth from '../hooks/UseAuth';
import useRole from '../hooks/useRole';


const AdminRoute = ({ children }) => {
    const { user, loading } = UseAuth();
    const [role, roleLoading] = useRole();  // ✅ Fix destructure
    const location = useLocation();

    if (loading || roleLoading) {
        return <span>Loading....</span>;
    }

    if (!user || role !== 'admin') {
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    return children;
};

export default AdminRoute;
