import { useContext } from "react";
import { Box } from "@mui/material";
import { clearSession } from "../../api";
import { UserContext } from "../../Context/UserContext";
import { useUserAppointments } from "../../Hooks/useUserAppointments";
import { getNextAppointment } from "../../utils/appointments";
import AppointmentCalendar from "./AppointmentCalendar";
import BookingList from "./dashboard/BookingList";
import DashboardHeader from "./dashboard/DashboardHeader";
import DashboardStats from "./dashboard/DashboardStats";
import NextAppointment from "./dashboard/NextAppointment";
import ProfileCard from "./dashboard/ProfileCard";

export default function UserDashboard() {
  const { currentUser, setCurrentUser } = useContext(UserContext);
  const { appointments, loading } = useUserAppointments(currentUser);
  const nextAppointment = getNextAppointment(appointments);

  const handleLogout = () => {
    clearSession();
    setCurrentUser(null);
    // A full reload, so the home page loads its data again
    window.location.replace("/home");
  };

  return (
    <Box
      sx={{ minHeight: "100vh", backgroundColor: "#eef2f7", p: { xs: 2, md: 4 } }}
    >
      <Box sx={{ maxWidth: 1400, mx: "auto" }}>
        <DashboardHeader name={currentUser?.name} onLogout={handleLogout} />
        <DashboardStats appointments={appointments} />
        {nextAppointment && <NextAppointment appointment={nextAppointment} />}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "300px 1fr" },
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <AppointmentCalendar appointments={appointments} />
            <ProfileCard user={currentUser} />
          </Box>

          <BookingList appointments={appointments} loading={loading} />
        </Box>
      </Box>
    </Box>
  );
}
