import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import toast from "react-hot-toast";
import { mainButton } from "../../../../styles";
import { MAX_PRICE, MIN_PRICE, validateDoctor } from "../../../../utils/doctors";

const FIELDS = [
  { name: "name", label: "Doctor Name" },
  {
    name: "email",
    label: "Doctor Email",
    type: "email",
    helperText: "This email will be used for doctor login",
  },
  { name: "department", label: "Department" },
  {
    name: "experience",
    label: "Experience",
    type: "number",
    slotProps: { htmlInput: { min: 0 } },
  },
  {
    name: "price",
    label: "Appointment Price",
    type: "number",
    slotProps: { htmlInput: { min: MIN_PRICE, max: MAX_PRICE } },
    helperText: `Price must be between $${MIN_PRICE} and $${MAX_PRICE}`,
  },
  { name: "image", label: "Image URL" },
  { name: "about", label: "About", multiline: true, rows: 4 },
];

export default function DoctorDialog({ doctor, onSave, onClose }) {
  const isEdit = Boolean(doctor._id);
  const [form, setForm] = useState({
    name: doctor.name || "",
    email: doctor.user?.email || doctor.email || "",
    department: doctor.department || "",
    experience: doctor.experience ?? "",
    price: doctor.price ?? "",
    image: doctor.image || "",
    about: doctor.about || "",
  });

  const handleChange = ({ target }) =>
    setForm((current) => ({ ...current, [target.name]: target.value }));

  const handleSave = () => {
    const problem = validateDoctor(form);

    if (problem) {
      toast.error(problem);
      return;
    }

    onSave(
      {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        department: form.department.trim(),
        experience: Number(form.experience),
        price: Number(form.price),
        image: form.image.trim(),
        about: form.about.trim(),
      },
      doctor._id,
    );
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{isEdit ? "Edit Doctor" : "Add Doctor"}</DialogTitle>

      <DialogContent>
        {FIELDS.map((field) => (
          <TextField
            key={field.name}
            {...field}
            fullWidth
            margin="normal"
            value={form[field.name]}
            onChange={handleChange}
          />
        ))}
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave} sx={mainButton}>
          {isEdit ? "Update" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
