import axios from 'axios';

const API_BASE_URL = `http://${window.location.hostname}:3001/api`;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器 - 添加token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器 - 处理错误
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// 认证API
export const authAPI = {
  register: (username: string, password: string) =>
    api.post('/auth/register', { username, password }),
  login: (username: string, password: string) =>
    api.post('/auth/login', { username, password }),
};

// 档案API
export const profileAPI = {
  createOrUpdate: (data: any) => api.post('/profile', data),
  get: () => api.get('/profile'),
};

// 体重API
export const weightAPI = {
  record: (data: any) => api.post('/weight', data),
  getHistory: () => api.get('/weight'),
  delete: (id: number) => api.delete(`/weight/${id}`),
};

// 计划API
export const planAPI = {
  generate: (data?: any) => api.post('/plans/generate', data),
  getHistory: () => api.get('/plans'),
  getById: (id: number) => api.get(`/plans/${id}`),
  delete: (id: number) => api.delete(`/plans/${id}`),
};
