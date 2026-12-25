import { Avatar, Box, Divider, Typography } from "@mui/material";
import { AccessTime, CalendarMonth } from "@mui/icons-material";
import { colors } from "../../../styles";
import { formatDate, initial } from "../../../utils/format";
import MobileCards, { MobileCard } from "../../Shared/MobileCards";
import StatusChip from "../../Shared/StatusChip";
import CompleteAction from "./CompleteAction";

function Detail({ icon: Icon, label, value }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mt: 2 }}>
      <Icon sx={{ color: colors.main }} />

      <Box>
        <Typography color="text.secondary">{label}</Typography>
        <Typography>{value}</Typography>
      </Box>
    </Box>
  );
}

export default function DoctorAppointmentCards({
  appointments,
  completingId,
  onComplete,
}) {
  return (
    <MobileCards>
      {appointments.map((appointment) => (
        <MobileCard key={appointment._id} p={2.5}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
            <Avatar sx={{ backgroundColor: colors.dark }}>
              {initial(appointment.user?.name) || "U"}
            </Avatar>

            <Box>
              <Typography>{appointment.user?.name || "Unknown"}</Typography>
              <Typography color="text.secondary">
                {appointment.user?.email || "N/A"}
              </Typography>
            </Box>
          </Box>

          <Divider />

          <Detail
            icon={CalendarMonth}
            label="Date"
            value={formatDate(appointment.date, { weekday: true })}
          />
          <Detail icon={AccessTime} label="Time" value={appointment.time} />

          <Box sx={{ mt: 2 }}>
            <StatusChip forDoctor status={appointment.status} />
          </Box>

          <CompleteAction
            wide
            appointment={appointment}
            busy={completingId === appointment._id}
            onComplete={onComplete}
          />
        </MobileCard>
      ))}
    </MobileCards>
  );
}
