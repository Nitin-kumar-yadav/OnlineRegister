import express from "express";
import {
  userLogin,
  userLogout,
  userRegister,
  getFavoriteQuestion,
  resetPasswordWithQuestion,
  changePassword,
  checkAuth,
  getSession,
  getAllUsers,
  deleteUser,
} from "../controller/user.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", userRegister);
router.post("/signup", userRegister);
router.post("/login", userLogin);
router.post("/logout", userLogout);
router.get("/session", getSession);
router.get("/checkAuth", protectRoute, checkAuth);
router.get("/me", protectRoute, checkAuth);

// Password reset & change routes
router.post("/forgot-password/question", getFavoriteQuestion);
router.post("/forgot-password/reset", resetPasswordWithQuestion);
router.put("/change-password", protectRoute, changePassword);

// User management routes (logged-in users)
router.get("/", protectRoute, getAllUsers);
router.get("/all", protectRoute, getAllUsers);
router.delete("/:userId", protectRoute, deleteUser);

export default router;
