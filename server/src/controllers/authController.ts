
import { Request, Response } from "express";
import { z } from "zod";

import AppError from "../utils/AppError.js";

import authService from "../services/authService.js";
import {
  registerSchema,
  loginSchema,
} from "../validators/authValidator.js";

import {
  setAccessTokenCookie,
  setRefreshTokenCookie,
  clearAccessTokenCookie,
  clearRefreshTokenCookie,
} from "../utils/cookieUtils.js";

// Register
export const register = async (req: Request, res: Response) => {
  const validation = registerSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid registration data",
      errors: validation.error.flatten().fieldErrors,
    });
  }

  const { name, email, password } = validation.data;

  const result = await authService.register(name, email, password);

  return res.status(201).json({
    success: true,
    message: "Registration successful",
    data: result,
  });
};

// Login: send OTP
export const login = async (req: Request, res: Response) => {
  const validation = loginSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid login data",
      errors: validation.error.flatten().fieldErrors,
    });
  }

  const { email, password } = validation.data;

  const result = await authService.login(email, password);

  return res.status(200).json({
    success: true,
    message: "OTP sent successfully",
    data: result,
  });
};

// Verify OTP
export const verifyLoginOtp = async (
  req: Request,
  res: Response
) => {
  const validation = z.object({
    userId: z.string().min(1),
    otp: z.string().regex(/^\d{6}$/, "OTP must contain 6 digits"),
  }).safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid OTP verification data",
      errors: validation.error.flatten().fieldErrors,
    });
  }

  const { userId, otp } = validation.data;

  const result = await authService.verifyLoginOtp(userId, otp);

  // Store both tokens in HttpOnly cookies
  setAccessTokenCookie(res, result.accessToken);
  setRefreshTokenCookie(res, result.refreshToken);

  return res.status(200).json({
    success: true,
    message: "OTP verified successfully",
    data: {
      user: result.user,
    },
  });
};

// Refresh both tokens

// Refresh both tokens
export const refresh = async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
  clearRefreshTokenCookie(res);

  return res.status(401).json({
    success: false,
    message: "Refresh token is missing. Please login again.",
  });
}

  try {
    const result = await authService.refreshAccessToken(refreshToken);

    // Update both cookies after successful refresh-token rotation
    setAccessTokenCookie(res, result.accessToken);
    setRefreshTokenCookie(res, result.refreshToken);

    return res.status(200).json({
      success: true,
      message: "Tokens refreshed successfully",
    });
  } catch (error) {
    // Clear cookies when the refresh token is invalid or expired
    if (error instanceof AppError && error.statusCode === 401) {
      clearRefreshTokenCookie(res);

      return res.status(401).json({
        success: false,
        message: error.message,
      });
    }

    throw error;
  }
};


// Logout
export const logout = async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.refreshToken;

  if (refreshToken) {
    await authService.logout(refreshToken);
  }

  // Clear both cookies
  clearAccessTokenCookie(res);
  clearRefreshTokenCookie(res);

  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};
