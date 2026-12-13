import type { NextFunction, Request, Response } from "express";
import { body, validationResult } from "express-validator";

export const loginValidator = [
  body("email")
    .exists()
    .withMessage("Eamil address is required.")
    .bail()
    .isEmail()
    .withMessage("Enter a valid email address.")
    .bail(),
  body("password")
    .exists()
    .withMessage("Password is required.")
    .bail()
    .isString()
    .withMessage("Password must be a string value.")
    .bail()
    .isLength({ min: 8 })
    .withMessage("Password must be minimum of 8 characters."),
  body("rememberMe")
    .exists()
    .withMessage("RememberMe is required.")
    .isBoolean()
    .withMessage("RememberMe must be a boolean value."),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({
        message: "Invalid login data.",
        success: false,
        errors: errors.array(),
      });
    next();
  },
];
