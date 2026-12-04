
import type { CookieOptions, Response } from "express";
import { env } from "../config/env.js";

// Access token cookie: valid for 15 minutes
export const accessCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 15 * 60 * 1000,
  path: "/api",
};

// Refresh token cookie: valid for 7 days
export const refreshCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: env.REFRESH_TOKEN_EXPIRES_IN_DAYS * 24 * 60 * 60 * 1000,
  path: "/api/auth",
};

// Set access token cookie
export const setAccessTokenCookie = (
  res: Response,
  token: string
): void => {
  res.cookie("accessToken", token, accessCookieOptions);
};

// Clear access token cookie
export const clearAccessTokenCookie = (res: Response): void => {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api",
  });
};

// Set refresh token cookie
export const setRefreshTokenCookie = (
  res: Response,
  token: string
): void => {
  res.cookie("refreshToken", token, refreshCookieOptions);
};

// Clear refresh token cookie
export const clearRefreshTokenCookie = (res: Response): void => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/auth",
  });
};
