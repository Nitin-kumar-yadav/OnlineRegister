import mongoose from "mongoose";

const registerSchema = new mongoose.Schema(
  {
    registerName: {
      type: String,
      required: [true, "Register Name is required"],
      unique: true,
      trim: true,
    },
    startSerialNumber: {
      type: Number,
      default: 1,
      min: 0,
    },
    nextSerialNumber: {
      type: Number,
      default: 1,
      min: 0,
    },
    fields: [
      {
        name: { type: String, required: true },
        type: {
          type: String,
          enum: ["String", "Number", "Date", "Boolean"],
          default: "String",
        },
      },
    ],
  },
  { timestamps: true }
);

export const Register = mongoose.model("Register", registerSchema);
