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
interface UpdateExpense {
  source?: string;
  amount?: number;
  currency?: "AFN" | "USD";
  date?: Date;
  category?: "visa" | "ticket" | "exchange" | "other";
  description?: string;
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

export const updateExpense = async (
  expenseId: string,
  expenseData: UpdateExpense,
) => {
  if (!isValidObjectId(expenseId))
    throw new AppError("Invalid expense ID.", 400);
  const expense = await Expense.findById(expenseId);
  if (!expense) throw new AppError("Expense not found.", 404);
  expense.source = expenseData.source ?? expense.source;
  expense.category = expenseData.category ?? expense.category;
  expense.amount = expenseData.amount ?? expense.amount;
  expense.currency = expenseData.currency ?? expense.currency;
  expense.date = expenseData.date ?? expense.date;
  expense.description = expenseData.description ?? expense.description;
  const updatedExpense = await expense.save();
  return updatedExpense;
};
