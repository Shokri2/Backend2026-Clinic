import { SERVER_URL } from "../config";

// The database can hold a full URL, "/uploads/x.png", "uploads/x.png" or "x.png"
export const getImageUrl = (image) => {
  if (!image) return "";
  if (/^https?:\/\//.test(image)) return image;
  if (image.startsWith("/uploads/")) return `${SERVER_URL}${image}`;
  if (image.startsWith("uploads/")) return `${SERVER_URL}/${image}`;

  return `${SERVER_URL}/uploads/${encodeURIComponent(image)}`;
};
