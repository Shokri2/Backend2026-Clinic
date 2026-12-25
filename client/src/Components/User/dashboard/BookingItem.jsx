import { Box, Chip, Typography } from "@mui/material";
import { AccessTime } from "@mui/icons-material";
import { colors, poppins } from "../../../styles";
import {
  getDoctorName,
  getPrice,
  getServiceName,
  getStatus,
  isCancelled,
  isCompleted,
} from "../../../utils/appointments";
import { formatDate, formatTime } from "../../../utils/format";

const chipColors = (appointment) => {
  if (isCancelled(appointment)) {
    return { backgroundColor: colors.dangerSoft, color: colors.danger };
  }

  return {
    backgroundColor: isCompleted(appointment) ? "#d9f0e3" : colors.soft,
    color: colors.main,
  };
};

export default function BookingItem({ appointment, highlighted }) {
  const serviceName = getServiceName(appointment);
  const doctorName = getDoctorName(appointment);
  const price = getPrice(appointment);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
        mb: 2,
        p: 2.5,
        borderRadius: 3,
        borderLeft: `5px solid ${colors.main}`,
        backgroundColor: highlighted ? colors.soft : "#f8f9fb",
        transition: "0.2s",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
        },
      }}
    >
      <Box sx={{ minWidth: 130 }}>
        <Typography sx={poppins}>
          {formatDate(appointment.date, { empty: "No date" })}
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.5 }}
        >
          <AccessTime sx={{ fontSize: 15 }} />
          {formatTime(appointment.time)}
        </Typography>
      </Box>

      <Box sx={{ flexGrow: 1 }}>
        {serviceName && (
          <Box sx={{ mb: 0.8 }}>
            <Typography sx={{ color: colors.dark, ...poppins }}>
              {serviceName}
            </Typography>

            <Typography variant="caption" color="text.secondary" sx={poppins}>
              Medical Service
            </Typography>
          </Box>
        )}

        {doctorName && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: serviceName ? 0.5 : 0, fontWeight: 500, ...poppins }}
          >
            👨‍⚕️ Doctor: {doctorName}
          </Typography>
        )}

        {!serviceName && !doctorName && (
          <Typography sx={poppins}>Medical Appointment</Typography>
        )}

        {price !== null && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.5, ...poppins }}
          >
            Price: ${price}
          </Typography>
        )}

        <Typography
          variant="caption"
          sx={{ display: "block", mt: 1, color: "#8a9992", ...poppins }}
        >
          Booking ID: {appointment._id || "N/A"}
        </Typography>
      </Box>

      <Chip
        label={getStatus(appointment)}
        size="small"
        sx={{
          alignSelf: { xs: "flex-start", sm: "center" },
          fontWeight: 600,
          ...poppins,
          ...chipColors(appointment),
        }}
      />
    </Box>
  );
}
