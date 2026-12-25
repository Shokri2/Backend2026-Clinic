import {
  Box,
  Button,
  Chip,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useShift } from "../../../../Hooks/useShift";
import AddShift from "./AddShift";

const statuses = ["not started", "in progress", "end"];

export default function ManageShifts() {
  const { shifts, fetchAllShifts, addShift, updateShift, deleteShift } = useShift();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchAllShifts();
  }, [fetchAllShifts]);

  const handleAdd = async (data) => {
    const saved = await addShift(data);

    if (saved) {
      setOpen(false);
      fetchAllShifts();
    }

    return saved;
  };

  const handleStatus = async (id, status) => {
    if (await updateShift(id, { status })) fetchAllShifts();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this shift?") && (await deleteShift(id))) {
      fetchAllShifts();
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", color: "#12372A", fontFamily: "Poppins" }}
        >
          Manage Shifts
        </Typography>

        <Button
          variant="contained"
          onClick={() => setOpen(!open)}
          sx={{ backgroundColor: "#16704f" }}
        >
          {open ? "Cancel" : "Add Shift"}
        </Button>
      </Box>

      {open && <AddShift onAdd={handleAdd} />}

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ borderRadius: 4, border: "1px solid #e5e7eb" }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Doctor</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Shift</TableCell>
              <TableCell>Time</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Status</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>

          <TableBody>
            {shifts.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No shifts yet
                </TableCell>
              </TableRow>
            )}

            {shifts.map((shift) => (
              <TableRow key={shift._id}>
                <TableCell>{shift.employee?.name || "Deleted account"}</TableCell>
                <TableCell>{shift.employee?.email || "-"}</TableCell>
                <TableCell>{shift.shiftNumber}</TableCell>
                <TableCell>
                  {shift.startTime} - {shift.endTime}
                </TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    label={shift.isOverTime ? "Overtime" : "Regular"}
                    color={shift.isOverTime ? "warning" : "default"}
                  />
                </TableCell>
                <TableCell>
                  <Select
                    size="small"
                    value={shift.status}
                    onChange={(e) => handleStatus(shift._id, e.target.value)}
                  >
                    {statuses.map((status) => (
                      <MenuItem key={status} value={status}>
                        {status}
                      </MenuItem>
                    ))}
                  </Select>
                </TableCell>
                <TableCell align="right">
                  <Button color="error" onClick={() => handleDelete(shift._id)}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
