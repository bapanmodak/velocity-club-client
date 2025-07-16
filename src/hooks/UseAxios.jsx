import axios from "axios";

const axiosInstance = axios.create({
    // baseURL: `http://localhost:3000`
    baseURL: `https://velocity-club-server-side.vercel.app`,
    // withCredentials: true
})

const useAxios = () => {
    return axiosInstance
};

export default useAxios;