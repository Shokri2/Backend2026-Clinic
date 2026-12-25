import { Box, Paper, Typography } from "@mui/material";
import { card, colors, poppins } from "../../styles";

// White card with a title and a "4 users found" line above the list
export default function ListPanel({ title, count, headerPadding = 2.5, countGap = 0, children }) {
  return (
    <Paper elevation={0} sx={{ ...card, overflow: "hidden" }}>
      <Box sx={{ p: headerPadding, borderBottom: `1px solid ${colors.border}` }}>
        <Typography variant="h6" sx={{ color: colors.dark, ...poppins }}>
          {title}
        </Typography>

        <Typography color="text.secondary" sx={{ mt: countGap }}>
          {count}
        </Typography>
      </Box>

      {children}
    </Paper>
  );
}
