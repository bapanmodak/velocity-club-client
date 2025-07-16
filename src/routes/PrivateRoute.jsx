import React from 'react';
import axiosInstance from '../hooks/useAuth';
import { Navigate } from 'react-router';
import { LoadingSpinner } from '../components/Shared/LoadingSpinner';

const PrivateRoute = ({ children }) => {

    const { user, loading } = axiosInstance();

    if (loading) {
        return <LoadingSpinner />
    }

    if (!user) {
        return <Navigate to="/register"></Navigate>
    }



    return children
};

export default PrivateRoute;