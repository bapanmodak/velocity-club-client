import React from 'react';
import axiosInstance from '../hooks/UseAuth';
import { Navigate } from 'react-router';

const PrivateRoute = ({ children }) => {

    const { user, loading } = axiosInstance();

    if (loading) {
        return <p>Loading.....</p>
    }

    if (!user) {
        return <Navigate to="/register"></Navigate>
    }



    return children
};

export default PrivateRoute;