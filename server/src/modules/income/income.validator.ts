import type { NextFunction, Request, Response } from "express";
import { body, validationResult, query } from "express-validator";

export const incomeValidator = [
  body("source")
    .exists()
    .withMessage("Source is required.")
    .bail()
    .isString()
    .withMessage("Source must be string value.")
    .bail()
    .trim()
    .isLength({ min: 12 })
    .withMessage("Source must be minimum of 12 characters.")
    .bail(),
  body("amount")
    .exists()
    .withMessage("Amount is required.")
    .bail()
    .isLength({ min: 0 })
    .withMessage("Amount cannot be negative.")
    .bail(),
  body("currency")
    .exists()
    .withMessage("Currency is required.")
    .bail()
    .isIn(["AFN", "USD"])
    .withMessage("Currency can only be 'AFG' or 'USD'.")
    .bail()
    .trim()
    .isString()
    .withMessage("Currency must be string value."),
  body("category")
    .exists()
    .withMessage("Category is required.")
    .bail()
    .isIn(["visa", "ticket", "exchange", "other"])
    .withMessage(
      "Category can only be one of these. 'visa', 'ticket', 'exchange' or 'other'.",
    )
    .bail()
    .trim()
    .isString()
    .withMessage("Category must be string value."),
  body("date")
    .exists()
    .withMessage("Date is required.")
    .bail()
    .isISO8601({ strict: true })
    .withMessage("Date must be a valid ISO date.")
    .bail()
    .toDate(),
  body("description").optional(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({
        message: "Invalid income data.",
        success: false,
        errors: errors.array(),
      });

    next();
  },
];

export const getIncomesValidator = [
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

export const updateIncomeValidator = [
  body("source")
    .optional()
    .bail()
    .isString()
    .withMessage("Source must be string value.")
    .bail()
    .trim()
    .isLength({ min: 12 })
    .withMessage("Source must be minimum of 12 characters.")
    .bail(),
  body("amount")
    .optional()
    .bail()
    .isLength({ min: 0 })
    .withMessage("Amount cannot be negative.")
    .bail(),
  body("currency")
    .optional()
    .bail()
    .isIn(["AFN", "USD"])
    .withMessage("Currency can only be 'AFG' or 'USD'.")
    .bail()
    .trim()
    .isString()
    .withMessage("Currency must be string value."),
  body("category")
    .optional()
    .bail()
    .isIn(["visa", "ticket", "exchange", "other"])
    .withMessage(
      "Category can only be one of these. 'visa', 'ticket', 'exchange' or 'other'.",
    )
    .bail()
    .trim()
    .isString()
    .withMessage("Category must be string value."),
  body("date")
    .optional()
    .bail()
    .isISO8601({ strict: true })
    .withMessage("Date must be a valid ISO date.")
    .bail()
    .toDate(),
  body("description").optional(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({
        message: "Invalid income data.",
        success: false,
        errors: errors.array(),
      });

    next();
  },
];
