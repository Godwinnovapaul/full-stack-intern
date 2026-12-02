import express from "express";
import {
  getTasks,
  addTask,
  getTask,
  updateTask,
  deleteTask,
  uploadTaskAttachment,
} from "../controller/taskController.js";
import { validateTask } from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/", getTasks);
router.post("/", validateTask, addTask);
router.get("/:id", getTask);
router.put("/:id", validateTask, updateTask);
router.delete("/:id", deleteTask);
router.post("/upload", upload.single("file"), uploadTaskAttachment);

export default router;
