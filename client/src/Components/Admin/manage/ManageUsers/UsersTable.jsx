import { Avatar, Box, Typography } from "@mui/material";
import { colors } from "../../../../styles";
import { formatDate, initial } from "../../../../utils/format";
import DataTable, { Cell, Row } from "../../../Shared/DataTable";
import RowActions from "../../../Shared/RowActions";
import RoleChip from "./RoleChip";

const COLUMNS = ["User", "Email", "Role", "Joined", "Actions"];

export default function UsersTable({ users, onEdit, onDelete }) {
  return (
    <DataTable columns={COLUMNS}>
      {users.map((user) => (
        <Row key={user._id}>
          <Cell>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Avatar sx={{ backgroundColor: colors.dark }}>{initial(user.name)}</Avatar>
              <Typography>{user.name || "Unknown"}</Typography>
            </Box>
          </Cell>

          <Cell>
            <Typography color="text.secondary">{user.email}</Typography>
          </Cell>

          <Cell>
            <RoleChip role={user.role} />
          </Cell>

          <Cell>{formatDate(user.createdAt)}</Cell>

          <Cell>
            <RowActions
              filled
              name={user.name}
              onEdit={() => onEdit(user)}
              onDelete={() => onDelete(user)}
            />
          </Cell>
        </Row>
      ))}
    </DataTable>
  );
}
