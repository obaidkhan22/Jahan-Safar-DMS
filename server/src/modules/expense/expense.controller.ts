import type { NextFunction, Request, Response } from "express";
import { createExpense } from "./expense.services.js";

export const createExpenseController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const expense = await createExpense(req.body);
    return res
      .status(201)
      .json({
        message: "Expense created successfully.",
        success: true,
        data: { expense },
      });
  } catch (error) {
    next(error);
  }
};
