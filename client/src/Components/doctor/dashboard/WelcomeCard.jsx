import { Avatar, Box, Paper, Typography } from "@mui/material";
import { MedicalServices } from "@mui/icons-material";
import { colors, poppins } from "../../../styles";
import { initial } from "../../../utils/format";

export default function WelcomeCard({ user }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 3 },
        mb: 4,
        borderRadius: 4,
        backgroundColor: colors.dark,
        color: "white",
        display: "flex",
        alignItems: "center",
        gap: 2,
        overflow: "hidden",
        position: "relative",
      }}
    >
      <Avatar
        sx={{
          width: 70,
          height: 70,
          backgroundColor: "white",
          color: colors.dark,
          fontSize: 28,
          fontWeight: "bold",
        }}
      >
        {initial(user?.name) || "D"}
      </Avatar>

      <Box>
        <Typography variant="h5" sx={poppins}>
          Welcome, {user?.name || "Doctor"}
        </Typography>

        <Typography sx={{ opacity: 0.85, mt: 0.5, ...poppins }}>
          {user?.email || "Doctor account"}
        </Typography>
      </Box>

      <MedicalServices
        sx={{ position: "absolute", right: 25, fontSize: 100, opacity: 0.08 }}
      />
    </Paper>
  );
}
