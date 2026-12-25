import { useState } from "react";
import { Box, Button, IconButton, Paper, Typography } from "@mui/material";
import {
  CalendarMonth,
  MedicalServices,
  NotificationsNone,
  Settings,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { colors, mainButton, poppins } from "../../../styles";
import { BOOKING_FILTERS } from "../../../utils/appointments";
import Loading from "../../Shared/Loading";
import BookingItem from "./BookingItem";

function ListHeader() {
  return (
    <Box
      sx={{
        p: 3,
        borderBottom: "1px solid #eee",
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", md: "center" },
        flexDirection: { xs: "column", md: "row" },
        gap: 2,
      }}
    >
      <Box>
        <Typography variant="h6" sx={poppins}>
          My Bookings
        </Typography>

        <Typography
          variant="body2"
          sx={{
            mt: 1,
            p: 1.5,
            color: colors.danger,
            backgroundColor: "#fff5f5",
            border: "1px solid #f0caca",
            borderRadius: 2,
            ...poppins,
          }}
        >
          <strong>Note:</strong> To cancel or reschedule any appointment or
          medical service, please contact us via email at{" "}
          <strong>clinicjo@gmail.com</strong>. Users cannot cancel appointments
          directly from the dashboard.
        </Typography>
      </Box>

      <Box>
        <IconButton>
          <NotificationsNone />
        </IconButton>

        <IconButton>
          <Settings />
        </IconButton>
      </Box>
    </Box>
  );
}

function FilterButtons({ selected, onSelect }) {
  return (
    <Box sx={{ p: 3, pb: 1, display: "flex", gap: 1, flexWrap: "wrap" }}>
      {Object.keys(BOOKING_FILTERS).map((name) => (
        <Button
          key={name}
          variant={selected === name ? "contained" : "outlined"}
          size="small"
          onClick={() => onSelect(name)}
          sx={{
            ...poppins,
            borderRadius: 3,
            textTransform: "none",
            fontWeight: 600,
            ...(selected === name
              ? mainButton
              : { color: colors.main, borderColor: "#d0ddd7" }),
          }}
        >
          {name}
        </Button>
      ))}
    </Box>
  );
}

function NoBookings({ icon: Icon, iconSize, title, text, children }) {
  return (
    <Box sx={{ py: 8, textAlign: "center" }}>
      <Icon sx={{ fontSize: iconSize, color: colors.icon, mb: 2 }} />

      <Typography variant="h6" sx={poppins}>
        {title}
      </Typography>

      <Typography color="text.secondary" sx={{ mb: children ? 3 : 0, ...poppins }}>
        {text}
      </Typography>

      {children}
    </Box>
  );
}

export default function BookingList({ appointments, loading }) {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const visible = appointments.filter(BOOKING_FILTERS[filter]);

  const renderBookings = () => {
    if (loading) return <Loading py={8} color={colors.main} />;

    if (appointments.length === 0) {
      return (
        <NoBookings
          icon={MedicalServices}
          iconSize={60}
          title="No appointments yet"
          text="You don't have any booked appointments."
        >
          <Button
            variant="contained"
            onClick={() => navigate("/user/services")}
            sx={{ ...mainButton, ...poppins, borderRadius: 3, textTransform: "none" }}
          >
            Browse Services
          </Button>
        </NoBookings>
      );
    }

    if (visible.length === 0) {
      return (
        <NoBookings
          icon={CalendarMonth}
          iconSize={55}
          title={`No ${filter.toLowerCase()} appointments`}
          text="There are no appointments in this category."
        />
      );
    }

    return visible.map((appointment, index) => (
      <BookingItem
        key={appointment._id || index}
        appointment={appointment}
        highlighted={index === 0}
      />
    ));
  };

  return (
    <Paper
      id="my-bookings"
      elevation={0}
      sx={{ borderRadius: 4, overflow: "hidden" }}
    >
      <ListHeader />
      <FilterButtons selected={filter} onSelect={setFilter} />
      <Box sx={{ px: 3, pb: 3, pt: 2 }}>{renderBookings()}</Box>
    </Paper>
  );
}
