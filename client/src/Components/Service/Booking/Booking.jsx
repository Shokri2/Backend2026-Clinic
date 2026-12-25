import { useContext, useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Container,
  Divider,
  Paper,
  Typography,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "../../../api";
import bookingBg from "../../../assets/bookingBg.png";
import { UserContext } from "../../../Context/UserContext";
import { useBookingTarget } from "../../../Hooks/useBookingTarget";
import { colors, mainButton, poppins } from "../../../styles";
import { showError } from "../../../utils/errors";
import BookingSummary from "./BookingSummary";
import BookingTarget from "./BookingTarget";
import DateTimeFields from "./DateTimeFields";
import Section from "./Section";

const page = (opacity) => {
  const veil = `rgba(255,255,255,${opacity})`;

  return {
    minHeight: "calc(100vh - 64px)",
    backgroundImage: `linear-gradient(${veil}, ${veil}), url(${bookingBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };
};

const centered = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 2,
};

const title = { ...poppins, color: colors.dark, fontWeight: 700 };

function LoadingPage() {
  return (
    <Box sx={{ ...page(0.75), ...centered }}>
      <CircularProgress sx={{ color: colors.main }} />
      <Typography sx={{ ...title, fontWeight: 600 }}>
        Loading booking information...
      </Typography>
    </Box>
  );
}

function NotFoundPage({ onBack }) {
  return (
    <Box sx={{ ...centered, minHeight: "calc(100vh - 64px)" }}>
      <Typography variant="h5" sx={title}>
        Booking information not found
      </Typography>

      <Button variant="contained" onClick={onBack} sx={mainButton}>
        Back
      </Button>
    </Box>
  );
}

export default function Booking() {
  const { serviceId, doctorId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useContext(UserContext);
  const { service, doctor, loading } = useBookingTarget({
    serviceId,
    doctorId,
    enabled: Boolean(currentUser),
  });
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      toast.error("Please login first");
      navigate("/login");
    }
  }, [currentUser, navigate]);

  const handleBooking = async () => {
    setSaving(true);

    try {
      await api.post("/appointments", {
        user: currentUser._id || currentUser.id,
        date,
        time,
        status: "Booked",
        service: service?._id,
        doctor: doctor?._id,
      });

      toast.success("Appointment booked successfully!");
      navigate("/user/dashboard");
    } catch (error) {
      showError(error, "Failed to book appointment");
      setSaving(false);
    }
  };

  if (loading) return <LoadingPage />;

  if (!service && !doctor) {
    return <NotFoundPage onBack={() => navigate("/user/services")} />;
  }

  return (
    <Box
      sx={{ ...page(0.72), py: { xs: 4, md: 8 }, backgroundAttachment: "fixed" }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={6}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            backgroundColor: "rgba(255,255,255,0.96)",
            backdropFilter: "blur(5px)",
          }}
        >
          <Box sx={{ textAlign: "center", mb: 5 }}>
            <Typography variant="h4" sx={{ ...title, mb: 1 }}>
              Book Your Appointment
            </Typography>

            <Typography sx={{ color: "text.secondary", ...poppins }}>
              Choose your preferred date and time for your appointment
            </Typography>
          </Box>

          <BookingTarget service={service} doctor={doctor} />

          <Section title="Patient Information" titleGap={1} tinted>
            {["name", "email"].map((key) => (
              <Typography key={key} sx={{ color: "text.secondary", ...poppins }}>
                {key === "name" ? "Name" : "Email"}: <strong>{currentUser[key]}</strong>
              </Typography>
            ))}
          </Section>

          <DateTimeFields
            date={date}
            time={time}
            onDateChange={setDate}
            onTimeChange={setTime}
          />

          <Divider sx={{ my: 4 }} />

          <BookingSummary service={service} doctor={doctor} date={date} time={time} />

          <Button
            fullWidth
            variant="contained"
            disabled={!date || !time || saving}
            onClick={handleBooking}
            sx={{
              ...mainButton,
              ...poppins,
              py: 1.6,
              borderRadius: 2,
              fontWeight: 600,
              fontSize: "1rem",
              "&.Mui-disabled": { backgroundColor: colors.icon, color: "#ffffff" },
            }}
          >
            {saving && <CircularProgress size={22} sx={{ color: "white", mr: 1 }} />}
            {saving ? "Booking..." : "Confirm Appointment"}
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
