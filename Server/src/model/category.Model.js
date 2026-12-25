/*
category:
name,id,created at,descirpion,image


*/
import mongoose from "mongoose";
const categorySchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    image: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);
const Category = mongoose.model("Category", categorySchema);
export default Category;
