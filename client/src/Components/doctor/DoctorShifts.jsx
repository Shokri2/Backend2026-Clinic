import {
  Box,
  Button,
  Chip,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../Context/UserContext";
import { useShift } from "../../Hooks/useShift";

const statuses = ["not started", "in progress", "end"];

export default function DoctorShifts() {
  const { currentUser } = useContext(UserContext);
  const { shifts, fetchEmployeeShifts, updateShift } = useShift();
  const navigate = useNavigate();
  const userId = currentUser.id;

  useEffect(() => {
    fetchEmployeeShifts(userId);
  }, [fetchEmployeeShifts, userId]);

  const handleStatus = async (id, status) => {
    if (await updateShift(id, { status })) fetchEmployeeShifts(userId);
  };

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f7fa", p: { xs: 2, md: 4 } }}>
      <Button onClick={() => navigate("/doctor/dashboard")} sx={{ mb: 2 }}>
        Back to dashboard
      </Button>

      <Typography
        variant="h4"
        sx={{ fontWeight: "bold", color: "#12372A", fontFamily: "Poppins", mb: 3 }}
      >
        My Shifts
      </Typography>

      {shifts.length === 0 && <Typography>You have no shifts yet.</Typography>}

      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" },
        }}
      >
        {shifts.map((shift) => (
          <Paper
            key={shift._id}
            elevation={0}
            sx={{ p: 3, borderRadius: 4, border: "1px solid #e5e7eb" }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
              <Typography sx={{ fontWeight: "bold" }}>Shift {shift.shiftNumber}</Typography>
              <Chip
                size="small"
                label={shift.isOverTime ? "Overtime" : "Regular"}
                color={shift.isOverTime ? "warning" : "default"}
              />
            </Box>

            <Typography sx={{ color: "text.secondary", mb: 2 }}>
              {shift.startTime} - {shift.endTime}
            </Typography>

            <TextField
              select
              fullWidth
              size="small"
              label="Status"
              value={shift.status}
              onChange={(e) => handleStatus(shift._id, e.target.value)}
            >
              {statuses.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </TextField>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}
