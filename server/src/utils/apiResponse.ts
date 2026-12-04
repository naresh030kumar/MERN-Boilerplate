
import { Response } from "express";

interface ApiResponseOptions {
  success: boolean;
  message: string;
  data?: unknown;
}

export const sendResponse = (
  res: Response,
  statusCode: number,
  options: ApiResponseOptions
) => {
  return res.status(statusCode).json({
    success: options.success,
    message: options.message,
    ...(options.data !== undefined && { data: options.data }),
  });
};
