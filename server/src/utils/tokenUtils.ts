
import crypto from "crypto";
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";

interface AccessTokenPayload {
  userId: string;
  role: string;
}

export const generateAccessToken = (
  userId: string,
  role: string
): string => {
  return jwt.sign(
    { userId, role },
    env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: env.ACCESS_TOKEN_EXPIRES_IN as jwt.SignOptions["expiresIn"],
    }
  );
};

export const generateRefreshToken = (): string => {
  return crypto.randomBytes(64).toString("hex");
};

export const hashRefreshToken = (token: string): string => {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
};

export const verifyAccessToken = (token: string): AccessTokenPayload => {
  return jwt.verify(
    token,
    env.ACCESS_TOKEN_SECRET
  ) as AccessTokenPayload;
};
