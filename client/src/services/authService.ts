
import api from "../config/api";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    message: string;
  };
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    message: string;
    userId: string;
  };
}

export interface VerifyOtpResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
  };
}

// Register
const register = async (
  name: string,
  email: string,
  password: string
): Promise<RegisterResponse> => {
  const response = await api.post<RegisterResponse>("/auth/register", {
    name,
    email,
    password,
  });

  return response.data;
};

// Login: validate credentials and send OTP
const login = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/auth/login", {
    email,
    password,
  });

  return response.data;
};

// Verify OTP
const verifyLoginOtp = async (
  userId: string,
  otp: string
): Promise<VerifyOtpResponse> => {
  const response = await api.post<VerifyOtpResponse>(
    "/auth/verify-otp",
    { userId, otp }
  );

  // Tokens are stored in HttpOnly cookies by the backend.
  localStorage.setItem("user", JSON.stringify(response.data.data.user));

  return response.data;
};

// Refresh tokens using the HttpOnly refresh-token cookie
const refreshAccessToken = async (): Promise<void> => {
  await api.post("/auth/refresh", {});
};

// Get currently logged-in user using the access-token cookie
const getCurrentUser = async () => {
  const response = await api.get("/users/me");

  return response.data;
};

// Clear local user information
const clearLocalSession = (): void => {
  localStorage.removeItem("user");
};

// Logout
const logout = async (): Promise<void> => {
  try {
    await api.post("/auth/logout", {});
  } finally {
    clearLocalSession();
  }
};

const authService = {
  register,
  login,
  verifyLoginOtp,
  refreshAccessToken,
  getCurrentUser,
  clearLocalSession,
  logout,
};

export default authService;
