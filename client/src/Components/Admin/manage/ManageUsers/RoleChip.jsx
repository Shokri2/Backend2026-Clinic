import { Chip } from "@mui/material";
import { AdminPanelSettings, MedicalServices, Person } from "@mui/icons-material";
import { ROLE_LABELS } from "../../../../utils/users";

const STYLES = {
  admin: ["error", AdminPanelSettings],
  doctor: ["info", MedicalServices],
  user: ["success", Person],
};

export default function RoleChip({ role, sx }) {
  const [color, Icon] = STYLES[role] || ["default", Person];

  return (
    <Chip
      icon={<Icon fontSize="small" />}
      label={ROLE_LABELS[role] || role || "Unknown"}
      color={color}
      size="small"
      sx={sx}
    />
  );
}
