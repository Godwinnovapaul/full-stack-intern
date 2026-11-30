import express from "express";
import {
  getUsers,
  addUser,
  getUser,
  updateUser,
  deleteUser,
} from "../controller/userController.js";
import { validateUser } from "../middleware/validateSchema.js";

const router = express.Router();

router.get("/", getUsers);
router.post("/", validateUser, addUser);
router.get("/:id", getUser);
router.put("/:id", validateUser, updateUser);
router.delete("/:id", deleteUser);

export default router;
