import { Avatar, Box, Typography } from "@mui/material";
import { colors } from "../../../../styles";
import { formatDate, initial } from "../../../../utils/format";
import MobileCards, { MobileCard } from "../../../Shared/MobileCards";
import RowActions from "../../../Shared/RowActions";
import RoleChip from "./RoleChip";

export default function UserCards({ users, onEdit, onDelete }) {
  return (
    <MobileCards>
      {users.map((user) => (
        <MobileCard key={user._id}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <Box sx={{ display: "flex", gap: 1.5 }}>
              <Avatar sx={{ backgroundColor: colors.dark }}>{initial(user.name)}</Avatar>

              <Box>
                <Typography>{user.name || "Unknown"}</Typography>
                <Typography color="text.secondary">{user.email}</Typography>
                <RoleChip role={user.role} sx={{ mt: 1 }} />
              </Box>
            </Box>

            <Box>
              <RowActions
                name={user.name}
                onEdit={() => onEdit(user)}
                onDelete={() => onDelete(user)}
              />
            </Box>
          </Box>

          <Typography color="text.secondary" sx={{ mt: 2 }}>
            Joined: {formatDate(user.createdAt)}
          </Typography>
        </MobileCard>
      ))}
    </MobileCards>
  );
}
