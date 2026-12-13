import { Router } from "express";
import { protect } from "../../middlewares/auth.middleware.js";
import { addIncome } from "./income.controller.js";
import { incomeValidator } from "./income.validator.js";

const router = Router();
router.post("/add", incomeValidator, protect, addIncome);

export default router;
