import type { Request, Response, NextFunction } from "express";
import AppError from "../utils/AppError.js";
import config from "../config/config.js";

const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  let error = err;
  if (err instanceof Error) {
    error = new AppError(error.message, 400);
  }
  if (!(error instanceof AppError)) {
    error = new AppError("Something went wrong on the server", 500);
  }

  const appError = error as AppError;

  // Development response
  if (config.NODE_ENV === "development") {
    res.status(appError.statusCode).json({
      success: false,
      status: appError.status,
      message: appError.message,
      stack: appError.stack,
    });

    return;
  }

  // Production response
  res.status(appError.statusCode).json({
    success: false,
    message: appError.isOperational
      ? appError.message
      : "Internal server error",
  });
};

export default errorMiddleware;
