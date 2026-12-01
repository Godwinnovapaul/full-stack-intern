import express from "express";

import {
  addVendor,
  getVendors,
  updateVendor,
  deleteVendor,
} from "../controller/vendorController.js";

const router = express.Router();

router.post("/", addVendor);
router.post("/add", addVendor);

router.get("/", getVendors);

router.put("/:id", updateVendor);

router.delete("/:id", deleteVendor);

export default router;
