import Income from "./income.model.js";
import mongoose, { isValidObjectId } from "mongoose";
import type { IncomeDocument } from "./income.model.js";
interface Income {
  source: string;
  amount: number;
  currency: "AFN" | "USD";
  date: Date;
  category: "visa" | "ticket" | "exchange" | "other";
  description: string;
}

interface GetIncomesData {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  currency?: string;
  sortBy?: "createdAt" | "date" | "amount";
  order?: "asc" | "desc";
}
interface UpdateIncome {
  source?: string;
  amount?: number;
  currency?: "AFN" | "USD";
  date?: Date;
  category?: "visa" | "ticket" | "exchange" | "other";
  description?: string;
}

export const createIncome = async (incomeData: Income) => {
  const { amount, category, currency, date, description, source } = incomeData;
  try {
    const income = await Income.create({
      source,
      amount,
      currency,
      category,
      date,
      description,
    });
    return income;
  } catch (error) {
    throw error;
  }
};

export const deleteIncome = async (incomeId: string) => {
  const income = await Income.findOneAndDelete({
    _id: incomeId,
  });

  if (!income) {
    throw new Error("Income not found.");
  }

  return income;
};

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const getIncomes = async ({
  page = 1,
  limit = 10,
  search,
  category,
  currency,
  sortBy = "createdAt",
  order = "desc",
}: GetIncomesData) => {
  limit = Math.min(limit, 100);
  const skip = (page - 1) * limit;
  const filter: mongoose.QueryFilter<IncomeDocument> = {};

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

  const sortOrder = order === "asc" ? 1 : -1;
  const sort = { [sortBy]: sortOrder } as Record<string, 1 | -1>;

  const [incomes, totalIncomes] = await Promise.all([
    Income.find(filter).sort(sort).skip(skip).limit(limit),
    Income.countDocuments(filter),
  ]);

  return {
    incomes,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(totalIncomes / limit),
      totalIncomes,
      limit,
      hasNextPage: skip + incomes.length < totalIncomes,
      hasPrevPage: page > 1,
    },
  };
};

export const updateIncome = async (
  incomeId: string,
  incomeData: UpdateIncome,
) => {
  if (!isValidObjectId(incomeId)) throw new Error("Invalid ID.");
  const income = await Income.findById(incomeId);
  if (!income) throw new Error("Income not found.");

  income.source = incomeData.source ?? income.source;
  income.category = incomeData.category ?? income.category;
  income.amount = incomeData.amount ?? income.amount;
  income.currency = incomeData.currency ?? income.currency;
  income.date = incomeData.date ?? income.date;
  income.description = incomeData.description ?? income.description;

  const updatedIncome = await income.save();
  return updatedIncome;
};
