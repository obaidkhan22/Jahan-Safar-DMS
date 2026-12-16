import type { NextFunction, Request, Response } from "express";
import {
  createExpense,
  deleteExpense,
  getExpenses,
  updateExpense,
} from "./expense.services.js";

export const createExpenseController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const expense = await createExpense(req.body);
    return res.status(201).json({
      message: "Expense created successfully.",
      success: true,
      data: { expense },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteExpenseController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { id } = req.params;
  if (!id)
    return res
      .status(404)
      .json({ message: "Expense Id is required.", success: false });
  try {
    const expense = await deleteExpense(id.toString());
    return res.status(200).json({
      message: "Expense deleted successfully.",
      success: true,
      data: { expense },
    });
  } catch (error) {
    next(error);
  }
};

export const updateExpenseController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    if (!id)
      return res
        .status(400)
        .json({ message: "Expense ID is required.", success: false });
    const updatedExpense = await updateExpense(id?.toString(), req.body);
    return res.status(200).json({
      message: "Expense updated successfully.",
      success: true,
      data: { updatedExpense },
    });
  } catch (error) {
    next(error);
  }
};

export const getExpensesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const expenses = await getExpenses(req.query);
    return res
      .status(200)
      .json({
        message: "Expenses fetched successfully.",
        success: true,
        data: { expenses },
      });
  } catch (error) {
    next(error);
  }
};
