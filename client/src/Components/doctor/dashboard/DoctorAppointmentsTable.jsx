import { Avatar, Box, Typography } from "@mui/material";
import { AccessTime, CalendarMonth, Email } from "@mui/icons-material";
import { colors } from "../../../styles";
import { formatDate, initial } from "../../../utils/format";
import DataTable, { Cell, Row } from "../../Shared/DataTable";
import StatusChip from "../../Shared/StatusChip";
import CompleteAction from "./CompleteAction";

const COLUMNS = ["Patient", "Email", "Date", "Time", "Status", "Action"];

function IconText({ icon: Icon, color, children }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Icon sx={{ fontSize: 18, color: colors.main }} />
      <Typography color={color}>{children}</Typography>
    </Box>
  );
}

export default function DoctorAppointmentsTable({
  appointments,
  completingId,
  onComplete,
}) {
  return (
    <DataTable columns={COLUMNS}>
      {appointments.map((appointment) => (
        <Row key={appointment._id}>
          <Cell>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Avatar sx={{ width: 40, height: 40, backgroundColor: colors.dark }}>
                {initial(appointment.user?.name) || "U"}
              </Avatar>
              <Typography>{appointment.user?.name || "Unknown"}</Typography>
            </Box>
          </Cell>

          <Cell>
            <IconText icon={Email} color="text.secondary">
              {appointment.user?.email || "N/A"}
            </IconText>
          </Cell>

          <Cell>
            <IconText icon={CalendarMonth}>
              {formatDate(appointment.date, { weekday: true })}
            </IconText>
          </Cell>

          <Cell>
            <IconText icon={AccessTime}>{appointment.time}</IconText>
          </Cell>

          <Cell>
            <StatusChip forDoctor status={appointment.status} />
          </Cell>

          <Cell>
            <CompleteAction
              appointment={appointment}
              busy={completingId === appointment._id}
              onComplete={onComplete}
            />
          </Cell>
        </Row>
      ))}
    </DataTable>
  );
}
