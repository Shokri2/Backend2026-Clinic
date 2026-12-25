import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";
import toast from "react-hot-toast";
import { colors, darkButton, poppins } from "../../../../styles";
import { getImageUrl } from "../../../../utils/images";

function ImagePreview({ image }) {
  const [failed, setFailed] = useState(false);
  const url = getImageUrl(image);

  return (
    <>
      <Box
        sx={{
          mt: 2,
          borderRadius: 3,
          overflow: "hidden",
          border: `1px solid ${colors.border}`,
          backgroundColor: colors.soft,
        }}
      >
        {!failed && (
          <Box
            component="img"
            src={url}
            alt="Service Preview"
            onError={() => setFailed(true)}
            sx={{ width: "100%", height: 200, objectFit: "cover", display: "block" }}
          />
        )}
      </Box>

      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: "block", mt: 1, wordBreak: "break-all" }}
      >
        Image URL: {url}
      </Typography>
    </>
  );
}

export default function ServiceDialog({ service, onSave, onClose }) {
  const isEdit = Boolean(service._id);
  const action = isEdit ? "Update Service" : "Add Service";
  const [form, setForm] = useState({
    title: service.title || "",
    description: service.description || "",
    image: service.image || "",
    price: service.price ?? "",
  });

  const field = (name) => ({
    name,
    fullWidth: true,
    margin: "normal",
    value: form[name],
    onChange: (event) =>
      setForm((current) => ({ ...current, [name]: event.target.value })),
  });

  const handleSave = async () => {
    const title = form.title.trim();
    const description = form.description.trim();

    if (!title) return toast.error("Service title is required");
    if (!description) return toast.error("Service description is required");

    const details = {
      title,
      description,
      image: form.image.trim(),
      price: Number(form.price),
    };

    if (await onSave(details, service._id)) onClose();
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ ...poppins, fontWeight: "bold" }}>
        {isEdit ? "Edit Service" : "Add Service"}
      </DialogTitle>

      <DialogContent>
        <TextField {...field("title")} label="Service Title" />
        <TextField {...field("description")} label="Description" multiline rows={4} />
        <TextField
          {...field("image")}
          label="Image Path"
          placeholder="/uploads/Dental Care.png"
          helperText="Example: /uploads/Dental Care.png"
        />
        {form.image && <ImagePreview key={form.image} image={form.image} />}
        <TextField
          {...field("price")}
          label="Price"
          type="number"
          slotProps={{ htmlInput: { min: 0 } }}
        />
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: "none", color: "#666" }}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
          sx={{ ...darkButton, borderRadius: 2, textTransform: "none", px: 3 }}
        >
          {action}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
