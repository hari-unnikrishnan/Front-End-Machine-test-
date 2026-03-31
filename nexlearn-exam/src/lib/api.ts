import Axios from 'axios';
import type { SendOtpPayload, VerifyOtpPayload, CreateProfilePayload, SubmitAnswersPayload } from '@/types';

const API_BASE_URL = 'https://nexlearn.noviindusdemosites.in';

const api = Axios.create<AxiosRequestConfig>({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/send-otp';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  sendOtp: (payload: SendOtpPayload) => api.post('/auth/send-otp', payload),
  verifyOtp: (payload: VerifyOtpPayload) => api.post('/auth/verify-otp', payload),
  createProfile: (payload: CreateProfilePayload) => {
    const formData = new FormData();
    formData.append('mobile', payload.mobile);
    formData.append('name', payload.name);
    formData.append('email', payload.email);
    formData.append('qualification', payload.qualification);
    formData.append('profile_image', payload.profile_image);
    return api.post('/auth/create-profile', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  logout: () => api.post('/auth/logout'),
};

export const examAPI = {
  listQuestions: () => api.get('/question/list'),
  submitAnswers: (payload: SubmitAnswersPayload) => api.post('/answers/submit', payload),
};

export default api;

