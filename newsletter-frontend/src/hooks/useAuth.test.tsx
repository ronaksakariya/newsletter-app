import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useLogin, useRegister } from './useAuth';
import { login, register } from '../api/auth';
import { ReactNode } from 'react';

// Mock the api calls
vi.mock('../api/auth', () => ({
  login: vi.fn(),
  register: vi.fn(),
}));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe('useAuth hooks', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('useLogin', () => {
    it('should call login api and set localStorage on success', async () => {
      const mockResponse = {
        accessToken: 'test-access-token',
        refreshToken: 'test-refresh-token',
        user: { sub: 'test-user-id' },
      };
      
      (login as ReturnType<typeof vi.fn>).mockResolvedValueOnce(mockResponse);

      const { result } = renderHook(() => useLogin(), {
        wrapper: createWrapper(),
      });

      result.current.mutate({ email: 'test@example.com', password: 'password' });

      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(login).toHaveBeenCalledWith(
        { email: 'test@example.com', password: 'password' },
        expect.anything()
      );
      expect(localStorage.getItem('access_token')).toBe('test-access-token');
      expect(localStorage.getItem('refresh_token')).toBe('test-refresh-token');
      expect(localStorage.getItem('user_id')).toBe('test-user-id');
    });
  });

  describe('useRegister', () => {
    it('should call register api', async () => {
      const mockResponse = { message: 'Success' };
      (register as ReturnType<typeof vi.fn>).mockResolvedValueOnce(mockResponse);

      const { result } = renderHook(() => useRegister(), {
        wrapper: createWrapper(),
      });

      const registerData = {
        email: 'test@example.com',
        password: 'password',
        firstName: 'Test',
        lastName: 'User',
      };

      result.current.mutate(registerData);

      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(register).toHaveBeenCalledWith(registerData, expect.anything());
    });
  });
});
