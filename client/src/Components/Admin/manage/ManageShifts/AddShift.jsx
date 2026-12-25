import {
  Button,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Paper,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../../../../api";

const emptyShift = {
  employee: "",
  startTime: "",
  endTime: "",
  shiftNumber: 1,
  isOverTime: false,
};

export default function AddShift({ onAdd }) {
  const [doctors, setDoctors] = useState([]);
  const [shift, setShift] = useState(emptyShift);

  useEffect(() => {
    api
      .get("/all-doctors")
      .then((res) => setDoctors(res.data.users))
      .catch(() => toast.error("Failed to load doctors"));
  }, []);

  const change = (field) => (e) => setShift({ ...shift, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (await onAdd({ ...shift, shiftNumber: Number(shift.shiftNumber) })) {
      setShift(emptyShift);
    }
  };

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      elevation={0}
      sx={{
        mb: 3,
        p: 3,
        borderRadius: 4,
        border: "1px solid #e5e7eb",
        display: "grid",
        gap: 2,
        gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
      }}
    >
      <TextField
        select
        required
        label="Doctor"
        value={shift.employee}
        onChange={change("employee")}
      >
        {doctors.map((doctor) => (
          <MenuItem key={doctor._id} value={doctor._id}>
            {doctor.name}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        required
        type="number"
        label="Shift number"
        value={shift.shiftNumber}
        onChange={change("shiftNumber")}
        slotProps={{ htmlInput: { min: 1 } }}
      />

      <TextField
        required
        type="time"
        label="Start time"
        value={shift.startTime}
        onChange={change("startTime")}
        slotProps={{ inputLabel: { shrink: true } }}
      />

      <TextField
        required
        type="time"
        label="End time"
        value={shift.endTime}
        onChange={change("endTime")}
        slotProps={{ inputLabel: { shrink: true } }}
      />

      <FormControlLabel
        label="Overtime"
        control={
          <Checkbox
            checked={shift.isOverTime}
            onChange={(e) => setShift({ ...shift, isOverTime: e.target.checked })}
          />
        }
      />

      <Button type="submit" variant="contained" sx={{ backgroundColor: "#16704f" }}>
        Add shift
      </Button>
    </Paper>
  );
}
