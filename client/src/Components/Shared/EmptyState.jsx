import { Box, Typography } from "@mui/material";
import { colors } from "../../styles";

export default function EmptyState({ icon: Icon, title, text, color }) {
  return (
    <Box sx={{ py: 10, textAlign: "center" }}>
      <Icon sx={{ fontSize: 65, color: colors.icon, mb: 2 }} />

      <Typography variant="h6" sx={{ color }}>
        {title}
      </Typography>

      <Typography color="text.secondary" sx={{ mt: 1 }}>
        {text}
      </Typography>
    </Box>
  );
}
