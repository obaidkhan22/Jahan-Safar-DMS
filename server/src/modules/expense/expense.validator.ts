import type { NextFunction, Request, Response } from "express";
import { body, validationResult, query } from "express-validator";

export const expenseValidator = [
  body("source")
    .exists({ values: "falsy" })
    .withMessage("Source is required.")
    .bail()
    .isString()
    .withMessage("Source must be a string.")
    .bail()
    .trim()
    .isLength({ min: 3, max: 120 })
    .withMessage("Source must be between 3 and 120 characters."),
  body("amount")
    .exists({ values: "null" })
    .withMessage("Amount is required.")
    .bail()
    .isFloat({ gt: 0 })
    .withMessage("Amount must be greater than 0.")
    .toFloat(),
  body("currency")
    .exists({ values: "falsy" })
    .withMessage("Currency is required.")
    .bail()
    .isString()
    .withMessage("Currency must be a string.")
    .bail()
    .trim()
    .isIn(["AFN", "USD"])
    .withMessage("Currency can only be 'AFN' or 'USD'."),
  body("category")
    .exists({ values: "falsy" })
    .withMessage("Category is required.")
    .bail()
    .isString()
    .withMessage("Category must be a string.")
    .bail()
    .trim()
    .isIn(["visa", "ticket", "exchange", "other"])
    .withMessage("Category must be one of: visa, ticket, exchange, other."),
  body("date")
    .exists({ values: "falsy" })
    .withMessage("Date is required.")
    .bail()
    .isISO8601({ strict: true })
    .withMessage("Date must be a valid ISO 8601 date.")
    .toDate(),
  body("description")
    .optional({ values: "null" })
    .isString()
    .withMessage("Description must be a string.")
    .trim(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Invalid expense data.",
        success: false,
        errors: errors.array(),
      });
    }
    next();
  },
];

export const updateExpenseValidator = [
  body("source")
    .optional()
    .bail()
    .isString()
    .withMessage("Source must be a string.")
    .bail()
    .trim()
    .isLength({ min: 3, max: 120 })
    .withMessage("Source must be between 3 and 120 characters."),
  body("amount")
    .optional()
    .bail()
    .isFloat({ gt: 0 })
    .withMessage("Amount must be greater than 0.")
    .toFloat(),
  body("currency")
    .optional()
    .bail()
    .isString()
    .withMessage("Currency must be a string.")
    .bail()
    .trim()
    .isIn(["AFN", "USD"])
    .withMessage("Currency can only be 'AFN' or 'USD'."),
  body("category")
    .optional()
    .bail()
    .isString()
    .withMessage("Category must be a string.")
    .bail()
    .trim()
    .isIn(["visa", "ticket", "exchange", "other"])
    .withMessage("Category must be one of: visa, ticket, exchange, other."),
  body("date")
    .optional()
    .bail()
    .isISO8601({ strict: true })
    .withMessage("Date must be a valid ISO 8601 date.")
    .toDate(),
  body("description")
    .optional({ values: "null" })
    .isString()
    .withMessage("Description must be a string.")
    .trim(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Invalid expense data.",
        success: false,
        errors: errors.array(),
      });
    }
    next();
  },
];

export const getExpensesValidator = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer.")
    .toInt(),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100.")
    .toInt(),

  query("search").optional().isString().trim(),

  query("category")
    .optional()
    .isIn(["visa", "ticket", "exchange", "other"])
    .withMessage("Invalid income category."),

  query("currency")
    .optional()
    .isIn(["AFN", "USD"])
    .withMessage("Invalid currency."),

  query("sortBy")
    .optional()
    .isIn(["createdAt", "date", "amount"])
    .withMessage("Invalid sorting field."),

  query("order")
    .optional()
    .isIn(["asc", "desc"])
    .withMessage("Invalid sorting order."),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({
        message: "Invalid query data.",
        success: false,
        errors: errors.array(),
      });

    next();
  },
];
