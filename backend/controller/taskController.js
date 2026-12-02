import Task from "../model/Task.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

export const uploadTaskAttachment = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const result = await uploadToCloudinary(req.file.buffer);
    const task = await Task.create({
      title: req.body.title || req.file.originalname,
      category: req.body.category || "Attachment",
      description: req.body.description || "Uploaded task attachment",
      attachmentUrl: result.secure_url,
    });

    res.status(201).json({
      message: "File uploaded to Cloudinary and saved to MongoDB!",
      url: result.secure_url,
      task,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTasks = async (req, res) => {
  const tasks = await Task.find();
  res.status(200).json(tasks);
};

export const addTask = async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json(task);
};

export const getTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  res.status(200).json(task);
};

export const updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  res.status(200).json(task);
};

export const deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  res.status(200).json({
    message: "Deleted successfully",
  });
};
