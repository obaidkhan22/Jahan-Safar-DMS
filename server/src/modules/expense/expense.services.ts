import Expense from "./expense.model.js";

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
