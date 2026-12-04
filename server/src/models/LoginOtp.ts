
import mongoose, { Schema } from "mongoose";

export interface ILoginOtp {
  userId: mongoose.Types.ObjectId;
  otpHash: string;
  expiresAt: Date;
  attempts: number;
  createdAt?: Date;
}

const loginOtpSchema = new Schema<ILoginOtp>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    otpHash: {
      type: String,
      required: true,
      select: false,
    },

    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 },
    },

    attempts: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  }
);

const LoginOtp =
  mongoose.models.LoginOtp ||
  mongoose.model<ILoginOtp>("LoginOtp", loginOtpSchema);

export default LoginOtp;
