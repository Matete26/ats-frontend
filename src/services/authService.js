import apiClient from "@/lib/axios";

export const authService = {
  login: async (credentials) => {
    const { data } = await apiClient.post("/api/auth/login", credentials);
    return data;
  },

  register: async (userData) => {
    // Map frontend `confirmPassword` -> backend `passwordConfirm` if present
    const payload = { ...userData };
    if (payload.confirmPassword !== undefined) {
      payload.passwordConfirm = payload.confirmPassword;
      delete payload.confirmPassword;
    }
    const { data } = await apiClient.post("/api/auth/register", payload);
    return data;
  },

  forgotPassword: async (email) => {
    const { data } = await apiClient.post("/api/auth/forgot-password", {
      email,
    });
    return data;
  },

  verifyEmail: async (token) => {
    const { data } = await apiClient.post("/api/auth/verify-email", { token });
    return data;
  },

  // Accept either a password string or an object { password, confirmPassword }
  resetPassword: async (token, passwordOrPayload) => {
    let body;
    if (typeof passwordOrPayload === "string") {
      body = { token, password: passwordOrPayload };
    } else {
      body = {
        token,
        password: passwordOrPayload.password,
        // backend expects `passwordConfirm` field name
        passwordConfirm:
          passwordOrPayload.confirmPassword ??
          passwordOrPayload.passwordConfirm,
      };
    }
    const { data } = await apiClient.post("/api/auth/reset-password", body);
    return data;
  },

  getProfile: async () => {
    const { data } = await apiClient.get("/api/auth/me");
    return data;
  },

  updateProfile: async (profileData) => {
    const { data } = await apiClient.put("/api/auth/profile", profileData);
    return data;
  },

  refreshToken: async (refreshToken) => {
    const { data } = await apiClient.post("/api/auth/refresh", {
      refresh_token: refreshToken,
    });
    return data;
  },

  logout: async () => {
    try {
      await apiClient.post("/api/auth/logout");
    } catch {}
  },
};
