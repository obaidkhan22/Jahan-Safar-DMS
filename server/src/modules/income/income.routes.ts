import { Router } from "express";
import { protect } from "../../middlewares/auth.middleware.js";
import {
  addIncomeController,
  deleteIncomeController,
  getIncomesController,
} from "./income.controller.js";
import { getIncomesValidator, incomeValidator } from "./income.validator.js";

const router = Router();
router.post("/add", incomeValidator, protect, addIncomeController);
router.delete("/:id", protect, deleteIncomeController);
router.get("/", getIncomesValidator, protect, getIncomesController);

export default router;
