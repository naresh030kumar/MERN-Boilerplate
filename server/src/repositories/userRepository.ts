
import User, { IUser } from "../models/User.js";

// Create a new user
const createUser = async (userData: Partial<IUser>) => {
  return await User.create(userData);
};

// Find user by email and include password for login verification
const findByEmail = async (email: string) => {
  return await User.findOne({
    email: email.trim().toLowerCase(),
  }).select("+password");
};

// Find user by MongoDB ID
const findById = async (userId: string) => {
  return await User.findById(userId);
};

const userRepository = {
  createUser,
  findByEmail,
  findById,
};

export default userRepository;
