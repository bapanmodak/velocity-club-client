// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from './useAxiosSecure';
// import useAuth from './useAuth';




// const useRole = () => {
//     const { user, loading: authLoading } = useAuth();
//     const axiosSecure = useAxiosSecure();

//     const { data: role, isLoading: roleLoading } = useQuery({

//         queryKey: ['role', user?.email],

//         enabled: !authLoading && !!user?.email,

//         queryFn: async () => {
//             if (user?.email) {
//                 const res = await axiosSecure.get(`/users/role/${user.email}`);
//                 return res.data.role;
//             }
//             return null;
//         }
//     });

//     console.log("Role:", role);


//     return [role, roleLoading];
// };

// export default useRole;


// import { useQuery } from '@tanstack/react-query';
// // import useAuth from './useAuth';
// import useAxiosSecure from './useAxiosSecure';
// import useAuth from './useAuth';

// const useRole = () => {
//     // FIX: Called hooks with lowercase 'u'
//     const { user, loading: authLoading } = useAuth();
//     const axiosSecure = useAxiosSecure();

//     const { data: role, isLoading: isRoleLoading } = useQuery({
//         queryKey: ['role', user?.email],
//         enabled: !authLoading && !!user?.email,
//         queryFn: async () => {
//             if (user?.email) {
//                 const res = await axiosSecure.get(`/users/role/${user.email}`);
//                 return res.data.role;
//             }
//             return null;
//         }
//     });
//     console.log(role);
//     // FIX: Returning an array to match how it's used in Sidebar/AdminRoute
//     return { role, roleLoading: authLoading || isRoleLoading };
// };

// export default useRole;


import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from './useAxiosSecure';
import useAuth from './useAuth';

// useRole.js
const useRole = () => {
    const { user, loading: authLoading } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { data: role, isLoading: isRoleLoading } = useQuery({
        queryKey: ['role', user?.email],
        enabled: !authLoading && !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/users/role/${user.email}`);
            return res.data.role;
        },
    });
    console.log(role);

    return { role, roleLoading: authLoading || isRoleLoading }; // ✅ Object return
};
export default useRole;
