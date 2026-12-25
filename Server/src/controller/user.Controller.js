import User from "../model/auth.Model.js";
import { hashPassword } from "../utils/password.js";
import { isEmail, isText, normalizeEmail } from "../utils/validation.js";

export const getALLUsers = async (req, res) => {
  const users = await User.find().select("-hash_password");

  return res.status(200).json({
    message: "Users found",
    users,
  });
};

export const getAllDoctors = async (req, res) => {
  const users = await User.find({
    role: "doctor",
  }).select("-hash_password");

  return res.status(200).json({
    message: "Doctors found",
    users,
  });
};

export const getUserById = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      message: "User ID is required",
    });
  }

  const user = await User.findById(id).select("-hash_password");

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  return res.status(200).json({
    message: "User found",
    user,
  });
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      message: "User ID is required",
    });
  }

  if (id === req.user.id) {
    return res.status(400).json({
      message: "You cannot delete your own account",
    });
  }

  const user = await User.findByIdAndDelete(id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  return res.status(200).json({
    message: "User deleted successfully",
  });
};

export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, password, role } = req.body;

  if (!id) {
    return res.status(400).json({
      message: "User ID is required",
    });
  }

  if (!isText(name)) {
    return res.status(400).json({
      message: "Name is required",
    });
  }

  if (!isText(email)) {
    return res.status(400).json({
      message: "Email is required",
    });
  }

  if (!isEmail(email)) {
    return res.status(400).json({
      message: "Please enter a valid email",
    });
  }

  const allowedRoles = ["user", "admin", "doctor"];

  if (role && !allowedRoles.includes(role)) {
    return res.status(400).json({
      message: "Invalid role",
    });
  }

  if (id === req.user.id && role && role !== req.user.role) {
    return res.status(400).json({
      message: "You cannot change your own role",
    });
  }

  const existingUser = await User.findOne({
    email: normalizeEmail(email),
    _id: { $ne: id },
  });

  if (existingUser) {
    return res.status(400).json({
      message: "Email is already used by another user",
    });
  }

  const updateData = {
    name: name.trim(),
    email: normalizeEmail(email),
  };

  if (role) {
    updateData.role = role;
  }

  if (password && password.trim() !== "") {
    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters",
      });
    }

    updateData.hash_password = await hashPassword(password);
  }

  const user = await User.findByIdAndUpdate(id, updateData, {
    returnDocument: "after",
    runValidators: true,
  }).select("-hash_password");

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  return res.status(200).json({
    message: "User updated successfully",
    user,
  });
};

export const updateUserRole = async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  if (!id) {
    return res.status(400).json({
      message: "User ID is required",
    });
  }

  if (!role) {
    return res.status(400).json({
      message: "Role is required",
    });
  }

  const allowedRoles = ["user", "admin", "doctor"];

  if (!allowedRoles.includes(role)) {
    return res.status(400).json({
      message: "Invalid role",
    });
  }

  if (id === req.user.id && role && role !== req.user.role) {
    return res.status(400).json({
      message: "You cannot change your own role",
    });
  }

  const user = await User.findByIdAndUpdate(
    id,
    {
      role,
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  ).select("-hash_password");

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  return res.status(200).json({
    message: "User role updated successfully",
    user,
  });
};
