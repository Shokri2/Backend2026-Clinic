import { Box, Button, Paper, Typography } from "@mui/material";
import { Add } from "@mui/icons-material";
import { mainButton, poppins } from "../../../styles";

export function DashboardItem({ title, text, textGap = 0, children }) {
  return (
    <Box sx={{ p: 2, borderRadius: 3, backgroundColor: "#f8f9fb" }}>
      <Typography sx={poppins}>{title}</Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mt: textGap }}>
        {text}
      </Typography>

      {children}
    </Box>
  );
}

export default function DashboardList({
  title,
  subtitle,
  action,
  onAction,
  mb = 3,
  children,
}) {
  return (
    <Paper elevation={0} sx={{ borderRadius: 4, p: 3, mb }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h6" sx={poppins}>
            {title}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={onAction}
          sx={{ ...mainButton, ...poppins, borderRadius: 3, textTransform: "none" }}
        >
          {action}
        </Button>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          },
          gap: 2,
        }}
      >
        {children}
      </Box>
    </Paper>
  );
}
