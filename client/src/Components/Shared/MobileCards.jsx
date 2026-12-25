import { Box, Paper } from "@mui/material";
import { colors } from "../../styles";

export function MobileCard({ p = 2, children }) {
  return (
    <Paper
      elevation={0}
      sx={{ p, mb: 2, borderRadius: 3, border: `1px solid ${colors.border}` }}
    >
      {children}
    </Paper>
  );
}

export default function MobileCards({ children }) {
  return <Box sx={{ display: { xs: "block", md: "none" }, p: 2 }}>{children}</Box>;
}
