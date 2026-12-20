import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    favoriteQuestion: {
      type: String,
      required: [true, "Favorite question is required"],
      trim: true,
    },
    favoriteAnswer: {
      type: String,
      required: [true, "Security answer is required"],
    },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
