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

  // Handle Zod validation errors
  if (err?.name === "ZodError" || err?.errors) {
    const formattedErrors = err.errors?.map((e: any) => ({
      field: e.path?.join(".") || "field",
      message: e.message,
    }));
    return ApiResponse.error(res, "Validation Error", 400, formattedErrors || err);
  }

  // Handle Prisma Known Request Errors
  if (err?.code === "P2002") {
    return ApiResponse.error(
      res,
      `Duplicate field value entered: ${err.meta?.target || "unique field"}`,
      409
    );
  }

  if (err?.code === "P2025") {
    return ApiResponse.error(res, "Requested record not found", 404);
  }

  console.error("Unhandled Error:", err);
  return ApiResponse.error(
    res,
    err.message || "Internal Server Error",
    500
  );
};
