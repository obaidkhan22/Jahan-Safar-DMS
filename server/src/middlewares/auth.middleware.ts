import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config/config.js";
export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { accessToken } = req.cookies;
  if (!accessToken)
    return res.status(401).json({
      message: "UnAuthorized. No access token found.",
      success: false,
    });

  const decoded = jwt.verify(accessToken, config.JWT_SECRET);
  if (typeof decoded === "string") {
    return res.status(401).json({
      message: "UnAuthorized. Invalid or expired access token.",
      success: false,
    });
  }

  req.user = decoded;
  next();
};
