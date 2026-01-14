import axios, { type AxiosInstance } from "axios";

const axiosApiInstance: AxiosInstance = axios.create({
  baseURL: "https://dummyjson.com",
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosApiInstance