import type { NextFunction, Request, Response } from "express";
import { body, validationResult } from "express-validator";

export const expenseValidator = [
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
