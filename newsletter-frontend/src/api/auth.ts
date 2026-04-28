import apiClient from "./client";

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    sub: string;
    email: string;
    organizationId: string;
    role: string;
  };
}

export const login = async (credentials: Record<string, unknown>): Promise<LoginResponse> => {
  const response = await apiClient.post("/users/login", credentials);
  return response.data;
};

export const register = async (userData: Record<string, unknown>) => {
  const response = await apiClient.post("/users/register", userData);
  return response.data;
};
