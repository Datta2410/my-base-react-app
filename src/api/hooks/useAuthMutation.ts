import { useMutation } from '@tanstack/react-query';
import apiClient from '../../util/api-client';
import toast from 'react-hot-toast';

interface LoginCredentials {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
  user: {
    email: string;
    // add other user properties as needed
  };
}

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
      localStorage.setItem('token', response.data.token);
      return response.data;
    },
    onSuccess: () => {
      toast.success('Successfully logged in!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to login');
    },
  });
}; 