import express from "express";
import helmet from "helmet";
import ErrorHandler from "./middleware/errorHandler.js";
import userRouter from "./route/userRouter.js";
import taskRouter from "./route/taskRouter.js";

const app = express();

// read json data from request body
app.use(express.json());

// add security headers
app.use(helmet());

app.get("/", (req, res) => {
  res.json({ message: "Event Vendor Booking System Backend API" });
});

app.get("/api/user", (req, res) => {
  res.json({ message: "User api routes" });
});

app.get("/api/task", (req, res) => {
  res.json({ message: "Task api routes" });
});

app.get("/api/test", (req, res, next) => {
  next(new Error("demo error"));
});

app.use("/api/users", userRouter);
app.use("/api/tasks", taskRouter);

app.use(ErrorHandler);

export default app;
