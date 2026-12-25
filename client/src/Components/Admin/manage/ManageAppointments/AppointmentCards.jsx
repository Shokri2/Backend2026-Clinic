import { Avatar, Box, Divider, Typography } from "@mui/material";
import {
  AccessTime,
  CalendarMonth,
  MedicalServices,
  Person,
} from "@mui/icons-material";
import { colors } from "../../../../styles";
import { formatDate, initial } from "../../../../utils/format";
import MobileCards, { MobileCard } from "../../../Shared/MobileCards";
import RowActions from "../../../Shared/RowActions";
import StatusChip from "../../../Shared/StatusChip";

function Detail({ icon: Icon, children }) {
  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      <Icon fontSize="small" />
      <Typography>{children}</Typography>
    </Box>
  );
}

export default function AppointmentCards({ appointments, onEdit, onDelete }) {
  return (
    <MobileCards>
      {appointments.map((appointment) => (
        <MobileCard key={appointment._id}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <Box sx={{ display: "flex", gap: 1.5 }}>
              <Avatar sx={{ backgroundColor: colors.dark }}>
                {initial(appointment.user?.name)}
              </Avatar>

              <Box>
                <Typography>{appointment.user?.name || "Unknown"}</Typography>
                <Typography color="text.secondary">
                  {appointment.user?.email || "-"}
                </Typography>
                <StatusChip status={appointment.status} sx={{ mt: 1 }} />
              </Box>
            </Box>

            <Box>
              <RowActions
                name="appointment"
                onEdit={() => onEdit(appointment)}
                onDelete={() => onDelete(appointment)}
              />
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: "grid", gap: 1.5 }}>
            <Detail icon={Person}>
              Doctor: {appointment.doctor?.name || "Not assigned"}
            </Detail>
            <Detail icon={MedicalServices}>
              Service: {appointment.service?.title || "Not assigned"}
            </Detail>
            <Detail icon={CalendarMonth}>Date: {formatDate(appointment.date)}</Detail>
            <Detail icon={AccessTime}>Time: {appointment.time || "-"}</Detail>
          </Box>
        </MobileCard>
      ))}
    </MobileCards>
  );
}
