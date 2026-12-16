import mongoose from "mongoose";

const employeeModel = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      min: [12, "Name must be minimum of 12 characters."],
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    position: {
      type: String,
      required: true,
    },
    phone: {
      type: Number,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      min: [15, "Address must be minimum of 15 characters."],
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    joinDate: {
      type: Date,
      required: true,
    },
    isActive: {
      type: String,
      required: true,
      enum: ["Active", "InActive"],
    },
  },
  { timestamps: true },
);

const Employee = mongoose.model("employee", employeeModel);

export default Employee;
