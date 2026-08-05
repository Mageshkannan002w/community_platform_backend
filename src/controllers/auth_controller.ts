import {
  asyncHandler,
  ConflictError,
  ApiResponse,
  UnauthorizedError,
  BadRequestError,
} from "../utils";
import { Request, Response } from "express";
import {
  createUserSchema,
  loginSchema,
  refreshTokenSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../validators";
import * as userService from "../services/user_service";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const handle_register = asyncHandler(
  async (req: Request, res: Response) => {
    const parsedData = createUserSchema.parse(req.body);
    const existing_user = await userService.find_user_by_email(
      parsedData.email,
    );
    if (existing_user)
      throw new ConflictError("User with this email already exists");

    const hashedPassword = await bcrypt.hash(parsedData.password, 10);
    const user_data = {
      ...parsedData,
      password: hashedPassword,
    };

    const createdUser = await userService.insert_user(user_data);
    return ApiResponse.success(
      res,
      createdUser,
      "User created successfully",
      201,
    );
  },
);

export const handle_login = asyncHandler(
  async (req: Request, res: Response) => {
    const parsedData = loginSchema.parse(req.body);
    const existing_user = await userService.find_user_by_email(
      parsedData.email,
    );

    if (!existing_user) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const is_matched = await bcrypt.compare(
      parsedData.password,
      existing_user.password,
    );
    if (!is_matched) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const jwt_payload = {
      user_id: existing_user.id,
      email: existing_user.email,
      role: existing_user.role.name,
    };

    const token = jwt.sign(jwt_payload, env.JWT_SECRET, {
      expiresIn: env.JWT_EXPIRES_IN as any,
    });
    const refresh_token = jwt.sign(jwt_payload, env.JWT_REFRESH_SECRET, {
      expiresIn: env.JWT_REFRESH_EXPIRES_IN as any,
    });

    return ApiResponse.success(
      res,
      { token, refresh_token },
      "Login successful",
    );
  },
);

export const handle_generate_refresh_token = asyncHandler(
  async (req: Request, res: Response) => {
    const { refresh_token } = refreshTokenSchema.parse(req.body);

    let decodedToken: any;
    try {
      decodedToken = jwt.verify(refresh_token, env.JWT_REFRESH_SECRET);
    } catch (error) {
      throw new UnauthorizedError("Invalid refresh token");
    }

    const jwt_payload = {
      user_id: decodedToken.user_id,
      email: decodedToken.email,
      role: decodedToken.role,
    };

    const new_token = jwt.sign(jwt_payload, env.JWT_SECRET, {
      expiresIn: env.JWT_EXPIRES_IN as any,
    });
    const new_refresh_token = jwt.sign(jwt_payload, env.JWT_REFRESH_SECRET, {
      expiresIn: env.JWT_REFRESH_EXPIRES_IN as any,
    });

    return ApiResponse.success(
      res,
      { token: new_token, refresh_token: new_refresh_token },
      "Refresh token generated successfully",
    );
  },
);



export const handle_reset_password = asyncHandler(
  async (req: Request, res: Response) => {
    const { token, new_password } = resetPasswordSchema.parse(req.body);

    let decodedToken: any;
    try {
      decodedToken = jwt.verify(token, env.JWT_SECRET);
    } catch (error) {
      throw new UnauthorizedError("Invalid or expired password reset token");
    }

    if (!decodedToken.full_name) {
      throw new UnauthorizedError("Invalid password reset token");
    }

    const existing_user = await userService.find_user_by_name(
      decodedToken.full_name,
    );
    if (!existing_user) {
      throw new BadRequestError("User not found");
    }

    const hashedPassword = await bcrypt.hash(new_password, 10);
    await userService.update_user_password(
      existing_user.id,
      hashedPassword,
    );

    return ApiResponse.success(
      res,
      null,
      "Password has been reset successfully",
    );
  },
);
