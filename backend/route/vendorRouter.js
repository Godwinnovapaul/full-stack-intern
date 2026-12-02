import express from "express";

import {
  addVendor,
  getVendors,
  updateVendor,
  deleteVendor,
  uploadVendorAttachment,
} from "../controller/vendorController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/", addVendor);
router.post("/add", addVendor);

router.get("/", getVendors);

router.put("/:id", updateVendor);

router.delete("/:id", deleteVendor);
router.post("/upload", upload.single("file"), uploadVendorAttachment);

export default router;
