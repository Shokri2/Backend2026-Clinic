import { Box, Typography } from "@mui/material";
import { colors, poppins } from "../../styles";

export default function PageHeader({ title, subtitle, color = colors.dark, mb = 4, children }) {
  return (
    <Box sx={{ mb }}>
      <Typography variant="h4" sx={{ color, ...poppins }}>
        {title}
      </Typography>

      <Typography color="text.secondary" sx={{ mt: 0.5, ...poppins }}>
        {subtitle}
      </Typography>

      {children}
    </Box>
  );
}
