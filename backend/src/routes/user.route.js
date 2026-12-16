import express from "express";
import {
  userLogin,
  userLogout,
  userRegister,
  checkAuth,
  getSession,
  getAllUsers,
  deleteUser,
} from "../controller/user.controller.js";
import { protectRoute, adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", userRegister);
router.post("/signup", userRegister);
router.post("/login", userLogin);
router.post("/logout", userLogout);
router.get("/session", getSession);
router.get("/checkAuth", protectRoute, checkAuth);
router.get("/me", protectRoute, checkAuth);

// TODO: Admin user management routes
router.get("/", protectRoute, adminOnly, getAllUsers);
router.get("/all", protectRoute, adminOnly, getAllUsers);
router.delete("/:userId", protectRoute, adminOnly, deleteUser);

export default router;
