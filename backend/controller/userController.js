import User from "../model/User.js";
import Vendor from "../model/Vendor.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const getUsers = async (req, res) => {
  const users = await User.find();
  res.status(200).json(users);
};

export const addUser = async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
};

export const getUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.status(200).json(user);
};

export const updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.status(200).json(user);
};

export const deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.status(200).json({
    message: "Deleted successfully",
  });
};

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, phone } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "client",
      phone,
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Registration failed" });
  }
};

export const loginUser = async (req, res) => {
  try {
    let account = await User.findOne({
      email: req.body.email,
    }).select("+password");

    let accountName = account?.name;
    let accountRole = account?.role || "client";

    if (!account) {
      account = await Vendor.findOne({
        email: req.body.email,
      }).select("+password");
      accountName = account?.vendorName;
      accountRole = "vendor";
    }

    if (!account || !account.password) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(req.body.password, account.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      { id: account._id, name: accountName, role: accountRole },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.log("Login error:", error.message);
    res.status(500).json({ message: error.message || "Login failed" });
  }
};

export const getProfile = async (req, res) => {
  try {
    let user = await User.findById(req.user.id).select("-password");
    if (!user) {
      user = await Vendor.findById(req.user.id).select("-password");
    }
    res.json({
      success: true,
      user: user || req.user,
      token: req.cookies?.token,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
