import { useContext } from "react";
import { Alert, Box, Button, CircularProgress, Typography } from "@mui/material";
import {
  CalendarMonth,
  Cancel,
  CheckCircle,
  EventAvailable,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../Context/UserContext";
import { useAuth } from "../../Hooks/useAuth";
import { useDoctorAppointments } from "../../Hooks/useDoctorAppointments";
import { adminPage, colors, poppins } from "../../styles";
import { countByStatus } from "../../utils/appointments";
import EmptyState from "../Shared/EmptyState";
import ListPanel from "../Shared/ListPanel";
import PageHeader from "../Shared/PageHeader";
import StatCard from "../Shared/StatCard";
import DoctorAppointmentCards from "./dashboard/DoctorAppointmentCards";
import DoctorAppointmentsTable from "./dashboard/DoctorAppointmentsTable";
import WelcomeCard from "./dashboard/WelcomeCard";

const STATUS_CARDS = [
  ["Booked", EventAvailable],
  ["Completed", CheckCircle],
  ["Cancelled", Cancel],
];

function LoadingPage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: colors.page,
        display: "grid",
        placeContent: "center",
        justifyItems: "center",
      }}
    >
      <CircularProgress sx={{ color: colors.dark }} />
      <Typography sx={{ mt: 2, color: "text.secondary", ...poppins }}>
        Loading doctor dashboard...
      </Typography>
    </Box>
  );
}

export default function DoctorDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { currentUser } = useContext(UserContext);
  const { appointments, loading, error, completingId, complete } =
    useDoctorAppointments();

  if (loading) return <LoadingPage />;

  const alert = error && (
    <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
      {error}
    </Alert>
  );

  if (error && appointments.length === 0) {
    return <Box sx={adminPage}>{alert}</Box>;
  }

  const count = appointments.length;
  const listProps = { appointments, completingId, onComplete: complete };

  return (
    <Box sx={adminPage}>
      <PageHeader
        title="Doctor Dashboard"
        subtitle="Manage your appointments and patient information"
      >
        <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
          <Button variant="outlined" onClick={() => navigate("/doctor/shifts")}>
            My shifts
          </Button>
          <Button color="error" onClick={logout}>
            Logout
          </Button>
        </Box>
      </PageHeader>

      <WelcomeCard user={currentUser} />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 3,
          mb: 4,
        }}
      >
        <StatCard
          hover
          size={55}
          title="Total Appointments"
          value={count}
          icon={<CalendarMonth />}
        />

        {STATUS_CARDS.map(([status, Icon]) => (
          <StatCard
            key={status}
            hover
            size={55}
            title={status}
            value={countByStatus(appointments, status)}
            icon={<Icon />}
          />
        ))}
      </Box>

      {alert}

      <ListPanel
        title="My Appointments"
        count={`${count} appointment${count === 1 ? "" : "s"} found`}
        headerPadding={3}
        countGap={0.5}
      >
        {count === 0 ? (
          <EmptyState
            icon={CalendarMonth}
            title="No Appointments Found"
            text="You don't have any appointments yet."
            color={colors.dark}
          />
        ) : (
          <>
            <DoctorAppointmentsTable {...listProps} />
            <DoctorAppointmentCards {...listProps} />
          </>
        )}
      </ListPanel>
    </Box>
  );
}
