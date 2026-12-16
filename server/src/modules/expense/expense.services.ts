import mongoose, { isValidObjectId } from "mongoose";
import Expense, { type ExpenseDocument } from "./expense.model.js";
import AppError from "../../utils/AppError.js";
import Income from "../income/income.model.js";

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

interface GetExpensesData {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  currency?: string;
  sortBy?: "createdAt" | "date" | "amount";
  order?: "asc" | "desc";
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
const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export const getExpenses = async ({
  page = 1,
  limit = 10,
  search,
  category,
  currency,
  sortBy = "createdAt",
  order = "desc",
}: GetExpensesData) => {
  limit = Math.min(limit, 100);
  const skip = (page - 1) * limit;
  const filter: mongoose.QueryFilter<ExpenseDocument> = {};
  if (search?.trim()) {
    filter.source = {
      $regex: escapeRegex(search.trim()),
      $options: "i",
    };
  }

  if (category) {
    filter.category = category;
  }

  if (currency) {
    filter.currency = currency;
  }
  let sortOrder = order === "asc" ? 1 : -1;
  let sort = { [sortBy]: sortOrder } as Record<string, 1 | -1>;

  const [expenses, totalExpenses] = await Promise.all([
    Income.find(filter).limit(limit).sort(sort),
    Income.countDocuments(filter),
  ]);

  return {
    expenses,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(totalExpenses / limit),
      totalExpenses,
      limit,
      hasNextPage: skip + expenses.length < totalExpenses,
      hasPrevPage: page > 1,
    },
  };
};
