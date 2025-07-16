// import axios from 'axios';
// import React from 'react';

// import { useNavigate } from 'react-router';
// import useAuth from './useAuth';

// const axiosSecure = axios.create({
//     baseURL: `http://localhost:3000`
// });

// const useAxiosSecure = () => {
//     const { user, logOut } = useAuth();
//     const navigate = useNavigate();

//     axiosSecure.interceptors.request.use(config => {
//         config.headers.Authorization = `Bearer ${user.accessToken}`
//         return config;
//     }, error => {
//         return Promise.reject(error);
//     })

//     axiosSecure.interceptors.response.use(res => {
//         return res;
//     }, error => {
//         const status = error.status;
//         if (status === 403) {
//             navigate('/');
//         }
//         else if (status === 401) {
//             logOut()
//                 .then(() => {
//                     navigate('/login')
//                 })
//                 .catch(() => { })
//         }

//         return Promise.reject(error);
//     })


//     return axiosSecure;
// };

// export default useAxiosSecure;


import axios from "axios";
import { useNavigate } from "react-router-dom";
import useAuth from "./useAuth";
import { auth } from "../firebase/firebase.config";

// Create a new Axios instance
const axiosSecure = axios.create({
    baseURL: 'http://localhost:3000'
});

const useAxiosSecure = () => {
    const navigate = useNavigate();
    const { logOut } = useAuth();

    axiosSecure.interceptors.request.use(async (config) => {
        const user = auth.currentUser;
        if (user) {

            const token = await user.getIdToken();

            config.headers.authorization = `Bearer ${token}`;
        }
        return config;
    }, (error) => {
        return Promise.reject(error);
    });

    axiosSecure.interceptors.response.use((response) => {
        return response;
    }, async (error) => {
        const status = error.response?.status;
        // If the error is 401 (Unauthorized) or 403 (Forbidden),
        // log the user out and redirect to the login page.
        if (status === 401 || status === 403) {
            await logOut();
            navigate('/login');
        }
        return Promise.reject(error);
    });

    return axiosSecure;
};

export default useAxiosSecure;
