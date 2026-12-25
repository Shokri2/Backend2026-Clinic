import { Paper, Typography } from "@mui/material";
import { colors, poppins } from "../../../styles";

export default function Section({ title, hint, titleGap = 2, mb = 3, tinted, children }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 3,
        mb,
        borderRadius: 3,
        borderColor: "#dce8e2",
        ...(tinted && { backgroundColor: "#f8fbf9" }),
      }}
    >
      <Typography
        variant="h6"
        sx={{
          ...poppins,
          fontWeight: 700,
          color: colors.dark,
          mb: hint ? 0.5 : titleGap,
        }}
      >
        {title}
      </Typography>

      {hint && (
        <Typography variant="body2" sx={{ ...poppins, color: "text.secondary", mb: 2 }}>
          {hint}
        </Typography>
      )}

      {children}
    </Paper>
  );
}
