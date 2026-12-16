import { Router } from "express";
import {
  expenseValidator,
  getExpensesValidator,
  updateExpenseValidator,
} from "./expense.validator.js";
import { protect } from "../../middlewares/auth.middleware.js";
import {
  createExpenseController,
  deleteExpenseController,
  getExpensesController,
  updateExpenseController,
} from "./expense.controller.js";

const router = Router();

/**
 * @method post
 * @access protect
 * @description create an expense entry into the database
 * @url /api/expenses/create
 */
router.post("/create", expenseValidator, protect, createExpenseController);

/**
 * @method delete
 * @access protect
 * @description delete a single expense entry from the database
 * @url /api/expenses/:id
 */

router.delete("/:id", protect, deleteExpenseController);

/**
 * @method patch
 * @access protect
 * @description update a single expense entry in the database
 * @url /api/expenses/:id
 */

router.patch("/:id", updateExpenseValidator, protect, updateExpenseController);
router.get("/", getExpensesValidator, protect, getExpensesController);
export default router;
