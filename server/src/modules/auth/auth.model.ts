import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      length: { min: 8, message: "Username must be minimum of 8 characters." },
    },
    email: {
      type: String,
      required: true,
      index: true,
    },
    password: {
      type: String,
      required: true,
      length: { min: 8, message: "Password must be minimum of 8 characters." },
    },
    image: {
      type: String,
      required: true,
      default: "",
    },
  },
  { timestamps: true },
);

const User = mongoose.model("user", userSchema);

export default User;
