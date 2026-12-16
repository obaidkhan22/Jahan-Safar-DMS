import type { NextFunction, Request, Response } from "express";
import { body, validationResult } from "express-validator";

export const addEmployeeValidator = [
  body("name")
    .exists()
    .withMessage("Name is required.")
    .bail()
    .isString()
    .withMessage("Name must be string value.")
    .bail()
    .trim()
    .isLength({ min: 12 })
    .withMessage("Name must be minimum of 12 characters.")
    .bail(),
  body("email")
    .exists()
    .withMessage("Email is required.")
    .bail()
    .isEmail()
    .withMessage("Enter a valid email address.")
    .bail()
    .trim(),
  body("position")
    .exists()
    .withMessage("Position is required.")
    .bail()
    .isString()
    .withMessage("Position must be string value.")
    .bail()
    .trim()
    .isLength({ min: 8 })
    .withMessage("Position must be minimum of 8 characters."),
  body("address")
    .exists()
    .withMessage("Address is required.")
    .bail()
    .isString()
    .withMessage("Address must be string value")
    .bail()
    .trim()
    .isLength({ min: 15 })
    .withMessage("Address must be minimum of 15 characters."),
  body("dateOfBirth")
    .exists()
    .withMessage("Date of Birth is required.")
    .bail()
    .isISO8601({ strict: true })
    .withMessage("Date of Birth must be a valid ISO date.")
    .bail()
    .toDate(),
  body("joinDate")
    .exists()
    .withMessage("Join Data is required.")
    .bail()
    .isISO8601({ strict: true })
    .withMessage("Join Date must be a valid ISO date.")
    .bail()
    .toDate(),
  body("isActive")
    .exists()
    .withMessage("IsActive is required.")
    .isString()
    .withMessage("IsActive must be string.")
    .isIn(["Active", "InActive"])
    .withMessage("IsActive must be one of 'Active or 'InActive"),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({
        message: "Invalid employee data.",
        success: false,
        errors: errors.array(),
      });
    next();
  },
];
