import Vendor from "../model/Vendor.js";

// 1. Add a new vendor
export const addVendor = async (req, res) => {
  try {
    const vendor = await Vendor.create(req.body);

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
