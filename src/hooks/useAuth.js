"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import useAuthStore from "@/store/authStore";
import { authService } from "@/services/authService";

export function useLogin() {
  const { setAuth, getDashboardPath } = useAuthStore();
  const router = useRouter();

  return useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      const user = data.user || data.data?.user || data;
      const token = data.token || data.access_token || data.data?.token;
      const refreshToken = data.refresh_token || data.data?.refresh_token;
      setAuth(user, token, refreshToken);
      toast.success(`Welcome back, ${user?.name || "User"}!`);
      const path = {
        admin: "/admin/dashboard",
        recruiter: "/recruiter/dashboard",
        candidate: "/candidate/dashboard",
      };
      router.push(path[user?.role] || "/candidate/dashboard");
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Login failed. Please try again.",
      );
    },
  });
}

export function useRegister() {
  const router = useRouter();
  return useMutation({
    mutationFn: authService.register,
    onSuccess: () => {
      toast.success("Account created! Please verify your email.");
      router.push("/auth/login");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Registration failed.");
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (email) => authService.forgotPassword(email),
    onSuccess: () => toast.success("Password reset link sent to your email!"),
    onError: (error) =>
      toast.error(
        error.response?.data?.message || "Failed to send reset link.",
      ),
  });
}

export function useVerifyEmail() {
  return useMutation({
    mutationFn: ({ token }) => authService.verifyEmail(token),
    onSuccess: () =>
      toast.success("Email verified successfully. You can now sign in."),
    onError: (error) =>
      toast.error(
        error.response?.data?.message ||
          "Email verification failed. The link may have expired.",
      ),
  });
}

export function useLogout() {
  const { logout } = useAuthStore();
  const queryClient = useQueryClient();
  const router = useRouter();

  return () => {
    authService.logout().finally(() => {
      logout();
      queryClient.clear();
      toast.success("Logged out successfully");
      router.push("/auth/login");
    });
  };
}

export function useProfile() {
  const { isAuthenticated } = useAuthStore();
  return useQuery({
    queryKey: ["profile"],
    queryFn: authService.getProfile,
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
