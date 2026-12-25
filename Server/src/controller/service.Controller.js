import Service from "../model/Service.Model.js";
import { pick } from "../utils/validation.js";

const fields = ["title", "description", "image", "price"];

export const createService = async (req, res) => {
  res.status(201).json(await Service.create(pick(req.body, fields)));
};

export const getServices = async (req, res) => {
  res.json(await Service.find());
};

export const getServiceById = async (req, res) => {
  const service = await Service.findById(req.params.id);

  if (!service) {
    return res.status(404).json({ message: "Service not found" });
  }

  res.json(service);
};

export const updateService = async (req, res) => {
  const service = await Service.findByIdAndUpdate(
    req.params.id,
    pick(req.body, fields),
    { returnDocument: "after", runValidators: true },
  );

  if (!service) {
    return res.status(404).json({ message: "Service not found" });
  }

  res.json(service);
};

export const deleteService = async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);

  if (!service) {
    return res.status(404).json({ message: "Service not found" });
  }

  res.json({ message: "Service deleted successfully" });
};
