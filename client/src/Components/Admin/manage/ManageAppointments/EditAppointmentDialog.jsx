import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { colors, darkButton, poppins } from "../../../../styles";

const FIELDS = [
  { name: "date", label: "Date", type: "date" },
  { name: "time", label: "Time", type: "time" },
  { name: "doctor", label: "Doctor ID", helperText: "Enter the Doctor ID" },
  { name: "service", label: "Service ID", helperText: "Enter the Service ID" },
];

const STATUSES = ["Pending", "Booked", "Completed", "Cancelled"];

export default function EditAppointmentDialog({ appointment, onSave, onClose }) {
  const [form, setForm] = useState({
    date: appointment.date || "",
    time: appointment.time || "",
    service: appointment.service?._id || "",
    doctor: appointment.doctor?._id || "",
    status: appointment.status || "Booked",
  });

  const handleChange = ({ target }) =>
    setForm((current) => ({ ...current, [target.name]: target.value }));

  const handleSave = async () => {
    const saved = await onSave(appointment._id, {
      ...form,
      service: form.service || undefined,
      doctor: form.doctor || undefined,
    });

    if (saved) onClose();
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ ...poppins, fontWeight: "bold", color: colors.dark }}>
        Edit Appointment
      </DialogTitle>

      <DialogContent>
        <Box sx={{ pt: 1 }}>
          <Paper
            elevation={0}
            sx={{ p: 2, mb: 3, backgroundColor: colors.page, borderRadius: 3 }}
          >
            <Typography>Patient</Typography>
            <Typography color="text.secondary">
              {appointment.user?.name || "Unknown"}
            </Typography>
            <Typography color="text.secondary">
              {appointment.user?.email || "-"}
            </Typography>
          </Paper>

          {FIELDS.map((field) => (
            <TextField
              key={field.name}
              {...field}
              fullWidth
              value={form[field.name]}
              onChange={handleChange}
              slotProps={{ inputLabel: field.type ? { shrink: true } : undefined }}
              sx={{ mb: 2 }}
            />
          ))}

          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>

            <Select
              name="status"
              label="Status"
              value={form.status}
              onChange={handleChange}
            >
              {STATUSES.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: "none", color: "#666" }}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
          sx={{ ...darkButton, textTransform: "none" }}
        >
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
}
