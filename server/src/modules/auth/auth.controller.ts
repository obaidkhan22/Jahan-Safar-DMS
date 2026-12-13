import type { NextFunction, Request, Response } from "express";
import { loginUser, type LoginData } from "./auth.services.js";

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userData: LoginData = req.body;
    const { token, user } = await loginUser(userData);
    res.cookie("accessToken", token, {
      httpOnly: true,
      maxAge: userData.rememberMe
        ? 7 * 24 * 60 * 60 * 1000
        : 1 * 24 * 60 * 60 * 1000, //7days for rememberMe / 1day for default
    });
    return res.status(200).json({
      message: "Successfully login",
      success: true,
      data: { user: { ...user, password: undefined } },
    });
  } catch (error) {
    next(error);
  }
};
