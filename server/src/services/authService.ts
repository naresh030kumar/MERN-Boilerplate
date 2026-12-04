
import bcrypt from "bcryptjs";
import crypto from "crypto";

import userRepository from "../repositories/userRepository.js";
import otpRepository from "../repositories/otpRepository.js";
import refreshTokenRepository from "../repositories/refreshTokenRepository.js";

import { sendOtpEmail } from "../config/mail.js";
import {
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
} from "../utils/tokenUtils.js";

import { env } from "../config/env.js";
import AppError from "../utils/AppError.js";

const MAX_OTP_ATTEMPTS = 5;
const OTP_EXPIRY_MINUTES = 5;

const getUserDetails = (user: any) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

// Register a new user
const register = async (
  name: string,
  email: string,
  password: string
) => {
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await userRepository.findByEmail(
    normalizedEmail
  );

  if (existingUser) {
    throw new AppError("Email already registered", 409);
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await userRepository.createUser({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    role: "user",
  });

  return {
    user: getUserDetails(user),
    message: "Registration successful. Please login to verify your email.",
  };
};

// Login: verify password and send OTP
const login = async (email: string, password: string) => {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await userRepository.findByEmail(normalizedEmail);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new AppError("Invalid email or password", 401);
  }

  if (!user.isActive) {
    throw new AppError("Account is inactive", 403);
  }

  const otp = crypto.randomInt(100000, 1000000).toString();
  const otpHash = await bcrypt.hash(otp, 10);

  const expiresAt = new Date(
    Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000
  );

  await otpRepository.createOrUpdateOtp(
    user.id,
    otpHash,
    expiresAt
  );

  try {
    await sendOtpEmail(user.email, otp);
  } catch (error) {
    await otpRepository.deleteOtp(user.id);
    throw error;
  }

  return {
    message: "OTP sent to your registered email address.",
    userId: user.id,
  };
};

// Verify OTP and issue tokens
const verifyLoginOtp = async (
  userId: string,
  otp: string
) => {
  const user = await userRepository.findById(userId);

  if (!user || !user.isActive) {
    throw new AppError("Invalid or inactive account", 401);
  }

  const otpRecord = await otpRepository.findOtpByUserId(userId);

  if (!otpRecord || otpRecord.expiresAt <= new Date()) {
    await otpRepository.deleteOtp(userId);
    throw new AppError("OTP is invalid or expired", 400);
  }

  if (otpRecord.attempts >= MAX_OTP_ATTEMPTS) {
    await otpRepository.deleteOtp(userId);
    throw new AppError("Maximum OTP attempts exceeded. Please login again.", 429);
  }

  const isOtpValid = await bcrypt.compare(otp, otpRecord.otpHash);

  if (!isOtpValid) {
    await otpRepository.incrementAttempts(userId);
    throw new AppError("Incorrect OTP", 400);
  }

  await otpRepository.deleteOtp(userId);

  const accessToken = generateAccessToken(user.id, user.role);
  const refreshToken = generateRefreshToken();

  const refreshTokenHash = hashRefreshToken(refreshToken);

  const refreshExpiresAt = new Date(
    Date.now() +
      env.REFRESH_TOKEN_EXPIRES_IN_DAYS * 24 * 60 * 60 * 1000
  );

  await refreshTokenRepository.saveRefreshToken(
    user.id,
    refreshTokenHash,
    refreshExpiresAt
  );

  return {
    user: getUserDetails(user),
    accessToken,
    refreshToken,
  };
};

// Refresh access token and rotate refresh token
const refreshAccessToken = async (oldRefreshToken: string) => {
  const oldTokenHash = hashRefreshToken(oldRefreshToken);

  const storedToken =
    await refreshTokenRepository.findByTokenHash(oldTokenHash);

  if (!storedToken) {
    throw new AppError("Invalid or expired refresh token", 401);
  }

  const user = await userRepository.findById(
    storedToken.userId.toString()
  );

  if (!user || !user.isActive) {
    await refreshTokenRepository.revokeByTokenHash(oldTokenHash);
    throw new AppError("Invalid or inactive account", 401);
  }

  await refreshTokenRepository.revokeByTokenHash(oldTokenHash);

  const newRefreshToken = generateRefreshToken();
  const newRefreshTokenHash = hashRefreshToken(newRefreshToken);

  const refreshExpiresAt = new Date(
    Date.now() +
      env.REFRESH_TOKEN_EXPIRES_IN_DAYS * 24 * 60 * 60 * 1000
  );

  await refreshTokenRepository.saveRefreshToken(
    user.id,
    newRefreshTokenHash,
    refreshExpiresAt
  );

  return {
    accessToken: generateAccessToken(user.id, user.role),
    refreshToken: newRefreshToken,
  };
};

// Logout: revoke refresh token
const logout = async (refreshToken: string) => {
  const tokenHash = hashRefreshToken(refreshToken);

  await refreshTokenRepository.revokeByTokenHash(tokenHash);

  return {
    message: "Logged out successfully",
  };
};

const authService = {
  register,
  login,
  verifyLoginOtp,
  refreshAccessToken,
  logout,
};

export default authService;
