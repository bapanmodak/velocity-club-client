import axios from "axios";
import { useNavigate } from "react-router-dom";
import useAuth from "./useAuth";
import { auth } from "../firebase/firebase.config";

// Create a new Axios instance
const axiosSecure = axios.create({
    // baseURL: 'http://localhost:3000'
    baseURL: `https://velocity-club-server-side.vercel.app`,
    // withCredentials: true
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
