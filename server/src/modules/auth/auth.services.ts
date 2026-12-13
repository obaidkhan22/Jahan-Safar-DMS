import config from "../../config/config.js";
import { verifyPassword } from "../../utils/bcrypt.js";
import User from "./auth.model.js";
import jwt from "jsonwebtoken";
export interface LoginData {
  email: string;
  password: string;
  rememberMe: boolean;
}
export const loginUser = async (userData: LoginData) => {
  const user = await User.findOne({ email: userData.email });
  if (!user) throw new Error("Invalid Credentials.");
  const validPassword = await verifyPassword(userData.password, user.password);
  if (!validPassword) throw new Error("Invalid Credentials.");

  const token = jwt.sign({ userId: user.id }, config.JWT_SECRET, {
    expiresIn: userData.rememberMe
      ? 7 * 24 * 60 * 60 * 1000
      : 1 * 24 * 60 * 60 * 1000, //7days for rememberMe / 1day for default
  });
  return { user: user.toObject(), token };
};
