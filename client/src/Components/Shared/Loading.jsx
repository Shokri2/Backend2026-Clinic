import { Box, CircularProgress } from "@mui/material";
import { colors } from "../../styles";

export default function Loading({ py = 10, color = colors.dark }) {
  return (
    <Box sx={{ py, display: "flex", justifyContent: "center" }}>
      <CircularProgress sx={{ color }} />
    </Box>
  );
}
