import { Box, Button, Typography } from "@mui/material";
import { Add, Logout, MedicalServices } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { colors, mainButton, poppins } from "../../../styles";

const buttonBase = {
  ...poppins,
  borderRadius: 3,
  px: 2.5,
  py: 1.4,
  textTransform: "none",
  fontWeight: 600,
  whiteSpace: "nowrap",
};

const outlined = (color, borderColor, hover) => ({
  ...buttonBase,
  color,
  borderColor,
  backgroundColor: "white",
  "&:hover": hover,
});

export default function DashboardHeader({ name, onLogout }) {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", md: "center" },
        flexDirection: { xs: "column", md: "row" },
        gap: 2,
        mb: 3,
      }}
    >
      <Box>
        <Typography variant="h4" sx={{ color: colors.main, ...poppins }}>
          My Appointments
        </Typography>

        <Typography color="text.secondary" sx={{ ...poppins, mt: 0.5 }}>
          Welcome back, {name || "Patient"} 👋
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: 1.2,
          flexWrap: "wrap",
          justifyContent: { xs: "flex-start", md: "flex-end" },
        }}
      >
        <Button
          variant="contained"
          startIcon={<MedicalServices />}
          onClick={() => navigate("/user/doctors")}
          sx={{ ...buttonBase, ...mainButton }}
        >
          Book Doctor Appointment
        </Button>

        <Button
          variant="outlined"
          startIcon={<Add />}
          onClick={() => navigate("/user/services")}
          sx={outlined(colors.main, colors.main, {
            borderColor: colors.hover,
            backgroundColor: colors.soft,
          })}
        >
          Book a Service
        </Button>

        <Button
          variant="outlined"
          startIcon={<Logout />}
          onClick={onLogout}
          sx={outlined(colors.danger, "#e0b4b4", {
            borderColor: colors.danger,
            backgroundColor: "#fff5f5",
          })}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );
}
