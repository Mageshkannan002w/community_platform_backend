import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/errors";
import { ApiResponse } from "../utils/api_response";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppError) {
    return ApiResponse.error(res, err.message, err.statusCode, err.errors);
  }

  console.error(" Error:", err);
  return ApiResponse.error(
    res,
    err.message || "Something went wrong",
    500
  );
};
