import { isValidObjectId } from "mongoose";
import Expense from "./expense.model.js";
import AppError from "../../utils/AppError.js";

interface Expense {
  source: string;
  amount: number;
  currency: "AFN" | "USD";
  date: Date;
  category: "visa" | "ticket" | "exchange" | "other";
  description: string;
}
export const createExpense = async (expenseData: Expense) => {
  const expense = await Expense.create(expenseData);
  return expense.toObject();
};

export const deleteExpense = async (expenseId: string) => {
  if (!isValidObjectId(expenseId))
    throw new AppError("Invalid expense ID.", 400);
  const expense = await Expense.findOneAndDelete({
    _id: expenseId,
  })
    .lean()
    .exec();
  if (!expense) {
    throw new AppError("Expense not found.", 404);
  }

  return expense;
};
