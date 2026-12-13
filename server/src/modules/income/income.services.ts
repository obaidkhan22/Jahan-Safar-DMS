import Income from "./income.model.js";

interface Income {
  source: string;
  amount: number;
  currency: "AFN" | "USD";
  date: Date;
  category: "visa" | "ticket" | "exchange" | "other";
  description: string;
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
