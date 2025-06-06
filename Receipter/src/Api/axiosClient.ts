import axios, { AxiosResponse } from 'axios';
import { useAuthStore } from '@/Store/auth';
import { toast } from 'react-toastify'; 



const axiosClient = axios.create({
  baseURL: 'https://zen-api.stlsolution.com/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().accessToken;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);


axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const res = error.response;

    const isHandled =
      Array.isArray(res?.data) || res?.data?.message || res?.data?.errors;

    if (!isHandled) {
      // fallback nếu lỗi không rõ
      // toast.error('Đã có lỗi xảy ra. Vui lòng thử lại.'); 
    }

    
    return Promise.reject(error);
  }
);

export default axiosClient;

