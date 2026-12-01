import express from "express";
import helmet from "helmet";
import cors from "cors";
import ErrorHandler from "./middleware/errorHandler.js";

import userRouter from "./route/userRouter.js";
import taskRouter from "./route/taskRouter.js";
import vendorRouter from "./route/vendorRouter.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(helmet());

// Vendor API
app.use("/api/vendors", vendorRouter);

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Event Vendor Booking System Backend API",
  });
});

// User API
app.use("/api/users", userRouter);

// Task API
app.use("/api/tasks", taskRouter);

// Error handling
app.use(ErrorHandler);

export default app;
