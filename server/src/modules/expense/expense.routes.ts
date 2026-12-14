import { Router } from "express";
import { expenseValidator } from "./expense.validator.js";
import { protect } from "../../middlewares/auth.middleware.js";
import { createExpenseController } from "./expense.controller.js";

const router = Router();

/**
 * @method post
 * @access protect
 * @description create an expense entry into the database
 * @url /api/expenses/create
 */
router.post("/create", expenseValidator, protect, createExpenseController);

export default router;
