import mongoose from "mongoose";

const registerSchema = new mongoose.Schema(
  {
    registerName: {
      type: String,
      required: [true, "Register Name is required"],
      unique: true,
      trim: true,
    },
    startLetterNumber: {
      type: Number,
      default: 1,
      min: 0,
    },
    nextLetterNumber: {
      type: Number,
      default: 1,
      min: 0,
    },
    // TODO: Legacy fields kept without defaults for backward compatibility with older documents
    startSerialNumber: {
      type: Number,
      min: 0,
    },
    nextSerialNumber: {
      type: Number,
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
