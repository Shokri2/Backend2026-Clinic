import { Avatar, Box, Paper, Typography } from "@mui/material";
import { colors, poppins } from "../../../styles";
import { initial } from "../../../utils/format";

export default function ProfileCard({ user }) {
  return (
    <Paper elevation={0} sx={{ borderRadius: 4, p: 3 }}>
      <Typography sx={{ mb: 2, ...poppins }}>My Profile</Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Avatar
          sx={{
            width: 55,
            height: 55,
            backgroundColor: colors.soft,
            color: colors.main,
            fontWeight: "bold",
          }}
        >
          {initial(user?.name) || "P"}
        </Avatar>

        <Box>
          <Typography sx={poppins}>{user?.name || "Patient"}</Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ wordBreak: "break-word" }}
          >
            {user?.email}
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
}
