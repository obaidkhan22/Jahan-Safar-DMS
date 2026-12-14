import { Router } from "express";
import { protect } from "../../middlewares/auth.middleware.js";
import {
  addIncomeController,
  deleteIncomeController,
  getIncomesController,
  updateIncomeController,
} from "./income.controller.js";
import {
  getIncomesValidator,
  incomeValidator,
  updateIncomeValidator,
} from "./income.validator.js";

const router = Router();
router.post("/add", incomeValidator, protect, addIncomeController);
router.delete("/:id", protect, deleteIncomeController);
router.get("/", getIncomesValidator, protect, getIncomesController);
router.patch("/:id", updateIncomeValidator, protect, updateIncomeController);

export default router;
