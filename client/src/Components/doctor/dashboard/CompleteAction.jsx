import { Button, Typography } from "@mui/material";
import { CheckCircle } from "@mui/icons-material";
import { colors, poppins } from "../../../styles";

const DONE_COLORS = { Completed: "#2e7d32", Cancelled: "#d32f2f" };

// A button for booked appointments, a short label for finished ones.
// `wide` is the version used on the mobile cards.
export default function CompleteAction({ appointment, busy, onComplete, wide }) {
  const { _id, status } = appointment;

  if (status === "Booked") {
    return (
      <Button
        fullWidth={wide}
        variant="contained"
        size={wide ? "medium" : "small"}
        startIcon={<CheckCircle />}
        disabled={busy}
        onClick={() => onComplete(_id)}
        sx={{
          ...poppins,
          mt: wide ? 2 : 0,
          backgroundColor: colors.dark,
          textTransform: "none",
          borderRadius: 2,
          "&:hover": { backgroundColor: "#0d281e" },
        }}
      >
        {busy ? "Completing..." : `Complete${wide ? " Appointment" : ""}`}
      </Button>
    );
  }

  if (!DONE_COLORS[status]) return null;

  return (
    <Typography
      sx={{
        mt: wide ? 2 : 0,
        color: DONE_COLORS[status],
        fontSize: 14,
        fontWeight: 600,
      }}
    >
      {wide ? `Appointment ${status}` : status}
    </Typography>
  );
}
