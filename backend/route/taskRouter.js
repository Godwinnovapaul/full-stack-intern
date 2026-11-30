import express from "express";
import {
  getTasks,
  addTask,
  getTask,
  updateTask,
  deleteTask,
} from "../controller/taskController.js";
import { validateTask } from "../middleware/validateSchema.js";

const router = express.Router();

router.get("/", getTasks);
router.post("/", validateTask, addTask);
router.get("/:id", getTask);
router.put("/:id", validateTask, updateTask);
router.delete("/:id", deleteTask);

export default router;
