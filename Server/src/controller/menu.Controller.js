import Menu from "../model/menu.Model.js";
import { pick } from "../utils/validation.js";

const fields = ["name", "description", "price", "image", "catId", "is_publish"];

export const createMenuItem = async (req, res) => {
  const menu = await Menu.create(pick(req.body, fields));

  return res.status(201).json({ message: "menu item created", menu });
};

export const getAllMenu = async (req, res) => {
  return res.status(200).json({ message: "menu found", menu: await Menu.find() });
};

export const getMenuItemById = async (req, res) => {
  const menu = await Menu.findById(req.params.id);

  if (!menu) {
    return res.status(404).json({ message: "item not found" });
  }

  return res.status(200).json({ message: "item found", menu });
};

export const deleteMenuById = async (req, res) => {
  const menu = await Menu.findByIdAndDelete(req.params.id);

  if (!menu) {
    return res.status(404).json({ message: "item not found" });
  }

  return res.status(200).json({ message: "item deleted" });
};

export const updateMenuInfo = async (req, res) => {
  const menu = await Menu.findByIdAndUpdate(req.params.id, pick(req.body, fields), {
    returnDocument: "after",
    runValidators: true,
  });

  if (!menu) {
    return res.status(404).json({ message: "item not found" });
  }

  return res.status(200).json({ message: "item updated", menu });
};

export const updateMenuItemStatus = async (req, res) => {
  const menu = await Menu.findById(req.params.id);

  if (!menu) {
    return res.status(404).json({ message: "item not found" });
  }

  menu.is_publish = !menu.is_publish;
  await menu.save();

  return res.status(200).json({ message: "status updated", menu });
};
