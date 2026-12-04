
import LoginOtp from "../models/LoginOtp.js";
import mongoose from "mongoose";

const createOrUpdateOtp = async (
  userId: string,
  otpHash: string,
  expiresAt: Date
) => {
  return LoginOtp.findOneAndUpdate(
    { userId: new mongoose.Types.ObjectId(userId) },
    {
      $set: {
        otpHash,
        expiresAt,
        attempts: 0,
      },
    },
    {
      upsert: true,
      new: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    }
  );
};

const findOtpByUserId = async (userId: string) => {
  return LoginOtp.findOne({
    userId: new mongoose.Types.ObjectId(userId),
  }).select("+otpHash");
};

const incrementAttempts = async (userId: string) => {
  return LoginOtp.findOneAndUpdate(
    { userId: new mongoose.Types.ObjectId(userId) },
    { $inc: { attempts: 1 } },
    { new: true }
  );
};

const deleteOtp = async (userId: string) => {
  return LoginOtp.deleteOne({
    userId: new mongoose.Types.ObjectId(userId),
  });
};

const otpRepository = {
  createOrUpdateOtp,
  findOtpByUserId,
  incrementAttempts,
  deleteOtp,
};

export default otpRepository;
