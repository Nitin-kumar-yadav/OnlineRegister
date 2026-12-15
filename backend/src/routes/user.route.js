import express from "express";
import {
    userLogin,
    userLogout,
    userRegister,
    checkAuth,
    getSession,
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

export default router;
