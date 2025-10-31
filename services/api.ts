import { Platform } from 'react-native';
import { API_BASE_URL } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ApiResponse<T> = {
  data?: T;
  error?: string;
  status: number;
};

class ApiService {
  private baseUrl: string;
  
  constructor() {
    this.baseUrl = Platform.OS === 'android' 
      ? 'http://10.0.2.2:3000/api' // For Android emulator
      : 'http://localhost:3000/api'; // For iOS simulator or device
  }

  private async getAuthToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem('authToken');
    } catch (error) {
      console.error('Error getting auth token:', error);
      return null;
    }
  }

  private async request<T>(
    endpoint: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
    data?: any,
    isFormData: boolean = false
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const token = await this.getAuthToken();
    
    const headers: HeadersInit = {
      'Content-Type': isFormData ? 'multipart/form-data' : 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config: RequestInit = {
      method,
      headers,
      body: isFormData ? data : (data ? JSON.stringify(data) : undefined),
    };

    try {
      const response = await fetch(url, config);
      const responseData = await response.json().catch(() => ({}));
      
      if (!response.ok) {
        return {
          error: responseData.message || 'Something went wrong',
          status: response.status,
        };
      }

      return {
        data: responseData,
        status: response.status,
      };
    } catch (error) {
      console.error('API Error:', error);
      return {
        error: 'Network error. Please check your connection.',
        status: 500,
      };
    }
  }

  // Auth
  async login(email: string, password: string) {
    return this.request<{ token: string; user: any }>('/auth/login', 'POST', { email, password });
  }

  async register(name: string, email: string, password: string) {
    return this.request<{ token: string; user: any }>('/auth/register', 'POST', { name, email, password });
  }

  // Transactions
  async getTransactions() {
    return this.request<Array<any>>('/transactions');
  }

  async addTransaction(amount: number, type: 'deposit' | 'withdrawal', description: string) {
    return this.request('/transactions', 'POST', { amount, type, description });
  }

  // Goals
  async getGoals() {
    return this.request<Array<any>>('/goals');
  }

  async createGoal(title: string, targetAmount: number, targetDate: string) {
    return this.request('/goals', 'POST', { title, targetAmount, targetDate });
  }

  // User
  async getUserProfile() {
    return this.request<any>('/user/profile');
  }

  async updateUserProfile(updates: any) {
    return this.request('/user/profile', 'PUT', updates);
  }
}

export const api = new ApiService();
