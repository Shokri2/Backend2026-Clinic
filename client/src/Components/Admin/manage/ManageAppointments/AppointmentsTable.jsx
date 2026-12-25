import { Avatar, Box, Typography } from "@mui/material";
import { colors } from "../../../../styles";
import { formatDate, initial } from "../../../../utils/format";
import DataTable, { Cell, Row } from "../../../Shared/DataTable";
import RowActions from "../../../Shared/RowActions";
import StatusChip from "../../../Shared/StatusChip";

const COLUMNS = ["Patient", "Doctor", "Service", "Date", "Time", "Status", "Actions"];

export default function AppointmentsTable({ appointments, onEdit, onDelete }) {
  return (
    <DataTable columns={COLUMNS}>
      {appointments.map((appointment) => (
        <Row key={appointment._id}>
          <Cell>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Avatar sx={{ backgroundColor: colors.dark }}>
                {initial(appointment.user?.name)}
              </Avatar>

              <Box>
                <Typography>{appointment.user?.name || "Unknown"}</Typography>
                <Typography color="text.secondary">
                  {appointment.user?.email || "-"}
                </Typography>
              </Box>
            </Box>
          </Cell>

          <Cell>
            <Typography>{appointment.doctor?.name || "Not assigned"}</Typography>
          </Cell>

          <Cell>
            <Typography>{appointment.service?.title || "Not assigned"}</Typography>
          </Cell>

          <Cell nowrap>{formatDate(appointment.date)}</Cell>
          <Cell nowrap>{appointment.time || "-"}</Cell>

          <Cell>
            <StatusChip status={appointment.status} />
          </Cell>

          <Cell nowrap>
            <RowActions
              filled
              name="appointment"
              onEdit={() => onEdit(appointment)}
              onDelete={() => onDelete(appointment)}
            />
          </Cell>
        </Row>
      ))}
    </DataTable>
  );
}
