import Category from "../model/category.Model.js";
import { isText, pick } from "../utils/validation.js";

const fields = ["name", "description", "image"];

export const createCategory = async (req, res) => {
  if (!isText(req.body.name)) {
    return res.status(400).json({ message: "name is required" });
  }

  const category = await Category.create(pick(req.body, fields));

  return res.status(201).json({ message: "category created", category });
};

export const getAllCategories = async (req, res) => {
  const categories = await Category.find();

  return res.status(200).json({ message: "categories found", categories });
};

export const updateCategory = async (req, res) => {
  const category = await Category.findByIdAndUpdate(
    req.params.id,
    pick(req.body, fields),
    { returnDocument: "after", runValidators: true },
  );

  if (!category) {
    return res.status(404).json({ message: "category not found" });
  }

  return res.status(200).json({ message: "category updated", category });
};

export const deleteCategory = async (req, res) => {
  const category = await Category.findByIdAndDelete(req.params.id);

  if (!category) {
    return res.status(404).json({ message: "category not found" });
  }

  return res.status(200).json({ message: "category deleted" });
};
