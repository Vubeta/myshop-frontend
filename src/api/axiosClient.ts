import axios from "axios";
import type { InternalAxiosRequestConfig } from "axios";

// Tạo instance của axios
const axiosClient = axios.create({
    baseURL: "http://localhost:8080/api",
});

// Gắn token vào header
axiosClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default axiosClient;
