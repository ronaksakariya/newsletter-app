import apiClient from "./client";

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export const getProfile = async (id: string): Promise<UserProfile> => {
  const response = await apiClient.get(`/users/profile/${id}`);
  return response.data;
};

export const updateProfile = async (id: string, data: Partial<UserProfile>): Promise<UserProfile> => {
  const response = await apiClient.patch(`/users/profile/${id}`, data);
  return response.data;
};

export const deleteProfile = async (id: string): Promise<void> => {
  await apiClient.delete(`/users/profile/${id}`);
};
