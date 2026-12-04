
import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import AppError from "../utils/AppError.js";

const errorMiddleware = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error("Application Error:", error);

  let statusCode = 500;
  let message = "Internal Server Error";

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (error instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    message = error.message;
  } else if (
    error instanceof mongoose.Error.CastError
  ) {
    statusCode = 400;
    message = "Invalid resource ID";
  } else if (
    "code" in error &&
    error.code === 11000
  ) {
    statusCode = 409;
    message = "A record with this value already exists";
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development"
      ? { stack: error.stack }
      : {}),
  });
};

export default errorMiddleware;
