import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    source: {
      type: String,
      required: true,
      min: [12, "Source must be minimum of 12 characters."],
    },
    amount: {
      type: Number,
      required: true,
      min: [0, "Amount cannot be negative."],
    },
    currency: {
      type: String,
      enum: ["AFN", "USD"],
      required: true,
    },
    category: {
      type: String,
      enum: ["visa", "ticket", "exchange", "other"],
      required: true,
      default: "other",
    },
    date: {
      type: Date,
      required: true,
      default: Date.now(),
    },
    description: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

const Expense = mongoose.model("expense", expenseSchema);
export type ExpenseDocument = typeof expenseSchema;
export default Expense;
