import mongoose from "mongoose";

const incomeSchema = new mongoose.Schema(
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

const Income = mongoose.model("income", incomeSchema);
export type IncomeDocument = typeof incomeSchema;
export default Income;
