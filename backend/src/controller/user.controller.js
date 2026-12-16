import { User } from "../model/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { cookieOptions, generateToken } from "../lib/utils.js";

const MAX_USER_ACCOUNTS = 2;

// TODO: userRegister controller for register user account 
export const userRegister = async (req, res) => {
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
    const user = await User.create({
      username: trimmedUsername,
      password: hashPassword,
      role: "user",
    });
    generateToken(user._id, res);
    return res.status(201).json({
      message: "User registered successfully",
      user: {
        _id: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(error);
    if (error.code === 11000) {
      return res.status(400).json({ message: "User already exists" });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

// TODO: userLogin controller for login user account 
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
      user: {
        _id: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// TODO: userLogout controller for logout user account 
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

export const checkAuth = async (req, res) => {
  try {
    res.status(200).json(req.user);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// TODO: getSession controller for get session user account 
export const getSession = async (req, res) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      return res.status(200).json({ user: null });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    return res.status(200).json({ user: user || null });
  } catch {
    return res.status(200).json({ user: null });
  }
};

// TODO: getAllUsers controller for get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });
    return res.status(200).json(users);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// * deleteUser controller for delete user account 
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
