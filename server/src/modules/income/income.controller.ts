import type { NextFunction, Request, Response } from "express";
import { createIncome } from "./income.services.js";

export const addIncome = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const income = await createIncome(req.body);
    income.toObject();
    return res
      .status(201)
      .json({
        message: "Income added successfully.",
        success: true,
        data: { income },
      });
  } catch (error) {
    next(error);
  }
};
