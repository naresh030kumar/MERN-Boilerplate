
import { Response } from "express";
import userRepository from "../repositories/userRepository.js";
import { AuthenticatedRequest } from "../middlewares/authMiddleware.js";

export const getCurrentUser = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const user = await userRepository.findById(req.user!.userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  return res.status(200).json({
    success: true,
    data: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
    },
  });
};
