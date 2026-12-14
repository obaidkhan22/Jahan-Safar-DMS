import type { NextFunction, Request, Response } from "express";
import {
  createIncome,
  deleteIncome,
  getIncomes,
  updateIncome,
} from "./income.services.js";
import { isValidObjectId } from "mongoose";

export const addIncomeController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const income = await createIncome(req.body);
    income.toObject();
    return res.status(201).json({
      message: "Income added successfully.",
      success: true,
      data: { income },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteIncomeController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const id = req.params.id;
  if (!isValidObjectId(id))
    return res
      .status(400)
      .json({ message: "Invalid income id.", success: false });

  try {
    const income = await deleteIncome(id.toString());
    return res.status(200).json({
      message: "Income deleted successfully.",
      success: true,
      data: { income },
    });
  } catch (error) {
    next(error);
  }
};

export const getIncomesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const incomes = await getIncomes(req.query);
    return res.status(200).json({
      message: "Incomes fetched successfully.",
      success: true,
      data: { incomes },
    });
  } catch (error) {
    next(error);
  }
};

export const updateIncomeController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { id } = req.params;
  if (!id)
    return res
      .status(400)
      .json({ message: "Income not found", success: false });
  try {
    const updatedIncome = await updateIncome(id.toString(), req.body);
    return res
      .status(200)
      .json({
        message: "Income updated sucessfully.",
        success: true,
        data: { updatedIncome },
      });
  } catch (error) {
    next(error);
  }
};
