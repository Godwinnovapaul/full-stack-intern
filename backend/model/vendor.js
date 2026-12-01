import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema({
  vendorName: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    required: true,
  },

  phone: {
    type: String,
    required: true,
  },

  location: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },
});

const Vendor = mongoose.model("Vendor", vendorSchema);

export default Vendor;
