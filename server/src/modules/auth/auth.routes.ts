import { Router } from "express";
import { loginValidator } from "./auth.validator.js";
import { login } from "./auth.controller.js";

const router = Router();

router.post("/login", loginValidator, login);

export default router;
