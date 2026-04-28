import { useMutation } from "@tanstack/react-query";
import { login, register } from "../api/auth";

export const useLogin = () => {
  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      if (data.accessToken) {
        localStorage.setItem("access_token", data.accessToken);
      }
      if (data.refreshToken) {
        localStorage.setItem("refresh_token", data.refreshToken);
      }
      if (data.user?.sub) {
        localStorage.setItem("user_id", data.user.sub);
      }
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: register,
  });
};
