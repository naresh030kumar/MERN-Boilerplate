
import mongoose from "mongoose";
import RefreshToken from "../models/RefreshToken.js";

const saveRefreshToken = async (
  userId: string,
  tokenHash: string,
  expiresAt: Date
) => {
  return RefreshToken.create({
    userId: new mongoose.Types.ObjectId(userId),
    tokenHash,
    expiresAt,
  });
};

const findByTokenHash = async (tokenHash: string) => {
  return RefreshToken.findOne({
    tokenHash,
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  }).select("+tokenHash");
};

const revokeByTokenHash = async (tokenHash: string) => {
  return RefreshToken.findOneAndUpdate(
    {
      tokenHash,
      revokedAt: null,
    },
    {
      $set: { revokedAt: new Date() },
    },
    { new: true }
  );
};

const revokeAllForUser = async (userId: string) => {
  return RefreshToken.updateMany(
    {
      userId: new mongoose.Types.ObjectId(userId),
      revokedAt: null,
    },
    {
      $set: { revokedAt: new Date() },
    }
  );
};

const refreshTokenRepository = {
  saveRefreshToken,
  findByTokenHash,
  revokeByTokenHash,
  revokeAllForUser,
};

export default refreshTokenRepository;
