import { Router } from "express";
import { protect } from "../../middlewares/auth.middleware.js";
import {
  addIncomeController,
  deletedIncomeController,
} from "./income.controller.js";
import { incomeValidator } from "./income.validator.js";

const router = Router();
router.post("/add", incomeValidator, protect, addIncomeController);
router.delete("/:id", protect, deletedIncomeController);

export default router;
