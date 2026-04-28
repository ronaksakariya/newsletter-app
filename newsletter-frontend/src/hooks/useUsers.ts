import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProfile, updateProfile, deleteProfile } from "../api/users";
import type { UserProfile } from "../api/users";
import { useNavigate } from "react-router-dom";

export const useProfile = (id: string | null) => {
  return useQuery({
    queryKey: ["user", id],
    queryFn: () => getProfile(id!),
    enabled: !!id,
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<UserProfile> & { password?: string } }) => 
      updateProfile(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["user", variables.id] });
    },
  });
};

export const useDeleteProfile = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteProfile(id),
    onSuccess: () => {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user_id");
      queryClient.clear();
      navigate("/login");
    },
  });
};
