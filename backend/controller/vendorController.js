import Vendor from "../model/Vendor.js";
import bcrypt from "bcryptjs";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

export const uploadVendorAttachment = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const result = await uploadToCloudinary(req.file.buffer);
    const vendor = await Vendor.create({
      vendorName: req.body.vendorName || req.file.originalname,
      email: req.body.email || "attachment@vendor.com",
      category: req.body.category || "Attachment",
      phone: req.body.phone || "9876543210",
      location: req.body.location || "Chennai",
      price: req.body.price ? Number(req.body.price) : 0,
      attachmentUrl: result.secure_url,
    });

    res.status(201).json({
      message: "Image uploaded to Cloudinary and saved to MongoDB!",
      url: result.secure_url,
      vendor,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 1. Add a new vendor
export const addVendor = async (req, res) => {
  try {
    const vendorData = { ...req.body };
    if (vendorData.password) {
      vendorData.password = await bcrypt.hash(vendorData.password, 10);
    }
    const vendor = await Vendor.create(vendorData);

    res.status(201).json({
      message: "Vendor added successfully!",
      vendor,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Get all vendors
export const getVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find();

    res.status(200).json(vendors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Update vendor details
export const updateVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!vendor) {
      return res.status(404).json({
        message: "Vendor not found",
      });
    }

    res.status(200).json({
      message: "Vendor updated successfully!",
      vendor,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. Delete a vendor
export const deleteVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndDelete(req.params.id);

    if (!vendor) {
      return res.status(404).json({
        message: "Vendor not found",
      });
    }

    res.status(200).json({
      message: "Vendor deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
