import express from "express";
import {
  getUsers,
  addUser,
  getUser,
  updateUser,
  deleteUser,
  registerUser,
  loginUser,
  getProfile,
} from "../controller/userController.js";
import { validateUser } from "../middleware/validateSchema.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", authMiddleware, getProfile);

router.get("/", getUsers);
router.post("/", validateUser, addUser);
router.get("/:id", getUser);
router.put("/:id", validateUser, updateUser);
router.delete("/:id", deleteUser);

export default router;
