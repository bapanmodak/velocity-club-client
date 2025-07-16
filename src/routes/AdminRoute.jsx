// import React from 'react';
// import { Navigate, useLocation } from 'react-router-dom';
// import useAuth from '../hooks/useAuth';
// import useRole from '../hooks/useRole';


// const AdminRoute = ({ children }) => {
//     const { user, loading } = useAuth();
//     const [role, roleLoading] = useRole();  // ✅ Fix destructure
//     const location = useLocation();

//     if (loading || roleLoading) {
//         return <span>Loading....</span>;
//     }

//     if (!user || role !== 'admin') {
//         return <Navigate state={{ from: location }} to="/" />;
//     }

//     return children;
// };

// export default AdminRoute;


import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import useAuth from '../hooks/useAuth';
import useRole from '../hooks/useRole';
import { LoadingSpinner } from '../components/Shared/LoadingSpinner';

const AdminRoute = ({ children }) => {
    // FIX: Called hooks with lowercase 'u'
    const { user, loading: authLoading } = useAuth();
    const { role, roleLoading } = useRole();
    // const [role, isRoleLoading] = useRole();
    const location = useLocation();

    if (authLoading || roleLoading) {
        return <LoadingSpinner />
    }

    if (user && role === 'admin') {
        return children;
    }

    toast.error("Unauthorized: You do not have permission to access this page.");
    return <Navigate to="/" state={{ from: location }} replace />;
};

export default AdminRoute;