import { Box, Button, Paper, Typography } from "@mui/material";
import { AccessTime, ArrowForward, CalendarMonth } from "@mui/icons-material";
import { colors, poppins } from "../../../styles";
import { getDoctorName, getServiceName } from "../../../utils/appointments";
import { formatDate, formatTime } from "../../../utils/format";

function Detail({ icon: Icon, children }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.7 }}>
      <Icon fontSize="small" />
      <Typography sx={poppins}>{children}</Typography>
    </Box>
  );
}

const scrollToBookings = () =>
  document.getElementById("my-bookings")?.scrollIntoView({ behavior: "smooth" });

export default function NextAppointment({ appointment }) {
  const doctorName = getDoctorName(appointment);

  return (
    <Paper
      elevation={0}
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", md: "center" },
        flexDirection: { xs: "column", md: "row" },
        gap: 2,
        p: { xs: 2.5, md: 3 },
        mb: 3,
        borderRadius: 4,
        color: "white",
        background: `linear-gradient(135deg, ${colors.main} 0%, ${colors.hover} 100%)`,
      }}
    >
      <Box>
        <Typography variant="body2" sx={{ opacity: 0.8, ...poppins }}>
          Next Appointment
        </Typography>

        <Typography variant="h5" sx={{ mt: 0.5, ...poppins }}>
          {getServiceName(appointment) || "Medical Appointment"}
        </Typography>

        {doctorName && (
          <Typography sx={{ mt: 1, opacity: 0.95, ...poppins }}>
            👨‍⚕️ {doctorName}
          </Typography>
        )}

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mt: 2 }}>
          <Detail icon={CalendarMonth}>
            {formatDate(appointment.date, { empty: "No date" })}
          </Detail>
          <Detail icon={AccessTime}>{formatTime(appointment.time)}</Detail>
        </Box>
      </Box>

      <Button
        variant="contained"
        endIcon={<ArrowForward />}
        onClick={scrollToBookings}
        sx={{
          ...poppins,
          backgroundColor: "white",
          color: colors.main,
          borderRadius: 3,
          px: 3,
          py: 1.3,
          textTransform: "none",
          fontWeight: 600,
          "&:hover": { backgroundColor: "#f2f2f2" },
        }}
      >
        View Details
      </Button>
    </Paper>
  );
}
