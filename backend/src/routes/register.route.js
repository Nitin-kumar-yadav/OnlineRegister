import express from "express";
import {
  createRegister,
  getRegisters,
  setFields,
  getFields,
  updateLetterNumber,
  addEntry,
  getEntries,
  getAllEntries,
  updateEntry,
  deleteEntry,
  deleteRegister,
} from "../controller/register.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

// TODO: Register routes
router.post("/create", createRegister);
router.get("/", getRegisters);
router.delete("/:registerId", protectRoute, deleteRegister);

router.post("/:registerId/fields", setFields);
router.get("/:registerId/fields", getFields);
router.patch("/:registerId/letter-number", updateLetterNumber);
router.patch("/:registerId/serial", updateLetterNumber);

router.post("/:registerId/entries", addEntry);
router.get("/:registerId/entries", getEntries);
router.get("/:registerId/entries/all", getAllEntries);
router.put("/entries/:id", updateEntry);
router.delete("/entries/:id", deleteEntry);

export default router;
