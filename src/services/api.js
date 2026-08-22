import axios from 'axios';

// 1. Create a centralized Axios instance
const apiClient = axios.create({
  
  baseURL: import.meta.env.VITE_API_BASE_URL, // Automatically grabs development or production URL
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // Safe termination point if API takes more than 10 seconds
});

// 2. Optional: Add a request interceptor (perfect for injecting Auth tokens later)
apiClient.interceptors.request.use(
  (config) => {
    // If you add JWT authentication later, you can grab the token here:
    // const token = localStorage.getItem('token');
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 3. Optional: Add a response interceptor for global error handling
apiClient.interceptors.response.use(
  (response) => response, // Directly returns the response if successful
  (error) => {
    // Centralized logging for network crashes, 401 Unauthorized, or 500 Server errors
    console.error('Global API Error:', error.response?.status || 'Network Error');
    return Promise.reject(error);
  }
);

// 4. Define and export common HTTP methods
const apiService = {
  get: (url, config = {}) => apiClient.get(url, config),
  post: (url, data, config = {}) => apiClient.post(url, data, config),
  put: (url, data, config = {}) => apiClient.put(url, data, config),
  delete: (url, config = {}) => apiClient.delete(url, config),
};

export default apiService;
