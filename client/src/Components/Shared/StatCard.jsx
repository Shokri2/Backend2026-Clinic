import { Box, Paper, Typography } from "@mui/material";
import { card, colors, poppins } from "../../styles";

const compactCard = { p: 1.5, borderRadius: 2.5, gap: 1.5, minHeight: 75 };

const lift = {
  transition: "0.2s",
  "&:hover": {
    transform: "translateY(-3px)",
    boxShadow: "0 8px 25px rgba(0,0,0,0.06)",
  },
};

export default function StatCard({ title, value, icon, size = 52, compact, hover }) {
  const iconSize = compact ? 40 : size;

  return (
    <Paper
      elevation={0}
      sx={{
        ...card,
        p: 3,
        gap: 2,
        display: "flex",
        alignItems: "center",
        backgroundColor: "white",
        ...(compact && compactCard),
        ...(hover && lift),
      }}
    >
      <Box
        sx={{
          width: iconSize,
          height: iconSize,
          flexShrink: compact ? 0 : 1,
          borderRadius: compact ? 2 : 3,
          backgroundColor: colors.soft,
          color: colors.dark,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </Box>

      <Box>
        <Typography
          color="text.secondary"
          sx={{ ...poppins, ...(compact && { fontSize: 12, lineHeight: 1.2 }) }}
        >
          {title}
        </Typography>

        <Typography
          variant={compact ? "body1" : "h4"}
          sx={{
            color: colors.dark,
            ...poppins,
            ...(compact && { fontSize: 22, fontWeight: 700, lineHeight: 1.2 }),
          }}
        >
          {value}
        </Typography>
      </Box>
    </Paper>
  );
}
