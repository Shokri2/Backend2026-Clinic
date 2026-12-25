import { Chip } from "@mui/material";
import {
  CalendarMonth,
  Cancel,
  CheckCircle,
  Event,
  EventAvailable,
  PendingActions,
} from "@mui/icons-material";

const ADMIN = {
  Booked: ["info", Event],
  Completed: ["success", CheckCircle],
  Cancelled: ["error", Cancel],
  Pending: ["warning", PendingActions],
};

const DOCTOR = {
  Booked: ["warning", EventAvailable],
  Completed: ["success", CheckCircle],
  Cancelled: ["error", Cancel],
};

export default function StatusChip({ status, forDoctor, sx }) {
  const [color, Icon] = (forDoctor ? DOCTOR : ADMIN)[status] || [
    "default",
    forDoctor ? CalendarMonth : Event,
  ];

  return (
    <Chip
      icon={<Icon fontSize="small" />}
      label={status || "Unknown"}
      color={color}
      size="small"
      sx={sx}
    />
  );
}
