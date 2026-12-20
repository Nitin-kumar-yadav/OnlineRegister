import { User } from "../model/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { cookieOptions, generateToken } from "../lib/utils.js";

const MAX_USER_ACCOUNTS = 2;

const formatUser = (user) => ({
  _id: user._id,
  username: user.username,
  role: user.role,
  favoriteQuestion: user.favoriteQuestion || "",
});

const normalizeAnswer = (answer) => answer.trim().toLowerCase();

// TODO: userRegister controller for registering a user account
export const userRegister = async (req, res) => {
  try {
    const { username, password, favoriteQuestion, favoriteAnswer } = req.body;
    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      typeof favoriteQuestion !== "string" ||
      typeof favoriteAnswer !== "string" ||
      !username.trim() ||
      !password ||
      !favoriteQuestion.trim() ||
      !favoriteAnswer.trim()
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const trimmedUsername = username.trim();
    const userExist = await User.findOne({ username: trimmedUsername });
    if (userExist) {
      return res.status(400).json({ message: "User already exists" });
    }

    const userCount = await User.countDocuments({ role: { $ne: "admin" } });
    if (userCount >= MAX_USER_ACCOUNTS) {
      return res.status(403).json({
        message: "Registration limit reached: Only 2 user accounts are allowed.",
      });
    }

    const hashPassword = await bcryptjs.hash(password, 10);
    const hashAnswer = await bcryptjs.hash(normalizeAnswer(favoriteAnswer), 10);
    const user = await User.create({
      username: trimmedUsername,
      password: hashPassword,
      role: "user",
      favoriteQuestion: favoriteQuestion.trim(),
      favoriteAnswer: hashAnswer,
    });
    generateToken(user._id, res);
    return res.status(201).json({
      message: "User registered successfully",
      user: formatUser(user),
    });
  } catch (error) {
    console.log(error);
    if (error.code === 11000) {
      return res.status(400).json({ message: "User already exists" });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

// TODO: userLogin controller for logging in a user account
export const userLogin = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      !username.trim() ||
      !password
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const user = await User.findOne({ username: username.trim() });
    if (!user) {
      return res.status(401).json({ message: "Invalid username or password" });
    }
    const isPasswordValid = await bcryptjs.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid username or password" });
    }
    generateToken(user._id, res);
    return res.status(200).json({
      message: "User logged in successfully",
      user: formatUser(user),
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// TODO: userLogout controller for logging out a user account
export const userLogout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: cookieOptions.httpOnly,
      sameSite: cookieOptions.sameSite,
    });
    return res.status(200).json({ message: "User logged out successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// TODO: Step 1 of Forgot Password: fetch user's favorite security question
export const getFavoriteQuestion = async (req, res) => {
  try {
    const { username } = req.body;
    if (typeof username !== "string" || !username.trim()) {
      return res.status(400).json({ message: "Username is required" });
    }

    const user = await User.findOne({ username: username.trim() }).select(
      "username favoriteQuestion favoriteAnswer"
    );
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.favoriteQuestion || !user.favoriteAnswer) {
      return res.status(400).json({
        message: "No favorite question is set for this account. Contact Admin.",
      });
    }

    return res.status(200).json({
      username: user.username,
      favoriteQuestion: user.favoriteQuestion,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// TODO: Step 2 of Forgot Password: verify answer and reset password
export const resetPasswordWithQuestion = async (req, res) => {
  try {
    const { username, favoriteAnswer, newPassword } = req.body;
    if (
      typeof username !== "string" ||
      typeof favoriteAnswer !== "string" ||
      typeof newPassword !== "string" ||
      !username.trim() ||
      !favoriteAnswer.trim() ||
      !newPassword
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ username: username.trim() });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.favoriteQuestion || !user.favoriteAnswer) {
      return res.status(400).json({
        message: "No favorite question is set for this account. Contact Admin.",
      });
    }

    const isAnswerValid = await bcryptjs.compare(
      normalizeAnswer(favoriteAnswer),
      user.favoriteAnswer
    );
    if (!isAnswerValid) {
      return res.status(401).json({ message: "Incorrect answer to favorite question" });
    }

    user.password = await bcryptjs.hash(newPassword, 10);
    await user.save();

    return res.status(200).json({
      message: "Password reset successfully. You can now log in.",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// TODO: Authenticated Change Password (verify via currentPassword OR favoriteAnswer)
export const changePassword = async (req, res) => {
  try {
    const {
      currentPassword,
      favoriteAnswer,
      newPassword,
      newFavoriteQuestion,
      newFavoriteAnswer,
    } = req.body;

    if (typeof newPassword !== "string" || !newPassword) {
      return res.status(400).json({ message: "New password is required" });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const hasCurrentPassword =
      typeof currentPassword === "string" && currentPassword.length > 0;
    const hasFavoriteAnswer =
      typeof favoriteAnswer === "string" && favoriteAnswer.trim().length > 0;

    if (!hasCurrentPassword && !hasFavoriteAnswer) {
      return res.status(400).json({
        message: "Provide either your current password or your favorite question answer",
      });
    }

    if (hasCurrentPassword) {
      const isPasswordValid = await bcryptjs.compare(currentPassword, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: "Current password is incorrect" });
      }
    } else if (hasFavoriteAnswer) {
      if (!user.favoriteAnswer) {
        return res.status(400).json({
          message: "No favorite question is set for this account",
        });
      }
      const isAnswerValid = await bcryptjs.compare(
        normalizeAnswer(favoriteAnswer),
        user.favoriteAnswer
      );
      if (!isAnswerValid) {
        return res.status(401).json({ message: "Incorrect answer to favorite question" });
      }
    }

    user.password = await bcryptjs.hash(newPassword, 10);

    const wantsNewQuestion =
      typeof newFavoriteQuestion === "string" && newFavoriteQuestion.trim().length > 0;
    const wantsNewAnswer =
      typeof newFavoriteAnswer === "string" && newFavoriteAnswer.trim().length > 0;

    if (wantsNewQuestion || wantsNewAnswer) {
      if (!wantsNewQuestion || !wantsNewAnswer) {
        return res.status(400).json({
          message: "Provide both a new favorite question and its answer to update it",
        });
      }
      user.favoriteQuestion = newFavoriteQuestion.trim();
      user.favoriteAnswer = await bcryptjs.hash(normalizeAnswer(newFavoriteAnswer), 10);
    }

    await user.save();

    return res.status(200).json({
      message: "Password changed successfully",
      user: formatUser(user),
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const checkAuth = async (req, res) => {
  try {
    res.status(200).json(req.user);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// TODO: getSession controller for checking current session
export const getSession = async (req, res) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      return res.status(200).json({ user: null });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password -favoriteAnswer");
    return res.status(200).json({ user: user || null });
  } catch {
    return res.status(200).json({ user: null });
  }
};

// TODO: getAllUsers controller for Admin
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password -favoriteAnswer")
      .sort({ createdAt: -1 });
    return res.status(200).json(users);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// TODO: deleteUser controller for Admin
export const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    if (req.user._id.toString() === userId) {
      return res.status(400).json({ message: "You cannot delete your own account" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await User.findByIdAndDelete(userId);
    return res.status(200).json({
      message: "User deleted successfully",
      userId,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
