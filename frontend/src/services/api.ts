import axios, { AxiosInstance, AxiosError, AxiosResponse } from 'axios';

interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string>;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  phone: string;
  role?: string;
  nisn?: string;
  nip?: string;
}

export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    profilePicture?: string;
  };
  token: string;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor untuk menambahkan token
    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Response interceptor untuk handle error
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError<ApiResponse>) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const response = await this.api.post<ApiResponse<AuthResponse>>('/auth/register', credentials);
    return response.data.data!;
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await this.api.post<ApiResponse<AuthResponse>>('/auth/login', credentials);
    return response.data.data!;
  }

  async getCurrentUser() {
    const response = await this.api.get<ApiResponse>('/auth/me');
    return response.data.data;
  }

  async updateProfile(data: any) {
    const response = await this.api.put<ApiResponse>('/auth/profile', data);
    return response.data.data;
  }

  // School endpoints
  async getSchoolProfile() {
    const response = await this.api.get<ApiResponse>('/school/profile');
    return response.data.data;
  }

  async updateSchoolProfile(data: any) {
    const response = await this.api.put<ApiResponse>('/school/profile', data);
    return response.data.data;
  }

  async getStatistics() {
    const response = await this.api.get<ApiResponse>('/school/statistics');
    return response.data.data;
  }

  // Academic year endpoints
  async getAcademicYears() {
    const response = await this.api.get<ApiResponse>('/academic-years');
    return response.data.data;
  }

  async getAcademicYear(id: string) {
    const response = await this.api.get<ApiResponse>(`/academic-years/${id}`);
    return response.data.data;
  }

  async createAcademicYear(data: any) {
    const response = await this.api.post<ApiResponse>('/academic-years', data);
    return response.data.data;
  }

  async updateAcademicYear(id: string, data: any) {
    const response = await this.api.put<ApiResponse>(`/academic-years/${id}`, data);
    return response.data.data;
  }

  async deleteAcademicYear(id: string) {
    await this.api.delete(`/academic-years/${id}`);
  }

  async setActiveAcademicYear(id: string) {
    const response = await this.api.patch<ApiResponse>(`/academic-years/${id}/set-active`);
    return response.data.data;
  }
}

export const apiService = new ApiService();
