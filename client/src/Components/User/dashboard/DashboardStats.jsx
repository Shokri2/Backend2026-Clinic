import { Avatar, Box, Paper, Typography } from "@mui/material";
import {
  CalendarMonth,
  Cancel,
  CheckCircle,
  EventAvailable,
} from "@mui/icons-material";
import { colors, poppins } from "../../../styles";
import { isCancelled, isCompleted, isUpcoming } from "../../../utils/appointments";

const STATS = [
  { title: "Total Appointments", icon: CalendarMonth, matches: () => true },
  { title: "Upcoming", icon: EventAvailable, matches: isUpcoming },
  { title: "Completed", icon: CheckCircle, matches: isCompleted },
  { title: "Cancelled", icon: Cancel, matches: isCancelled, danger: true },
];

export default function DashboardStats({ appointments }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          lg: "repeat(4, 1fr)",
        },
        gap: 2,
        mb: 3,
      }}
    >
      {STATS.map(({ title, icon: Icon, matches, danger }) => (
        <Paper
          key={title}
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 4,
            border: "1px solid #edf0f2",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <Typography color="text.secondary" sx={poppins}>
              {title}
            </Typography>

            <Typography
              variant="h4"
              sx={{ mt: 1, color: danger ? colors.danger : colors.main, ...poppins }}
            >
              {appointments.filter(matches).length}
            </Typography>
          </Box>

          <Avatar
            sx={{
              backgroundColor: danger ? colors.dangerSoft : colors.soft,
              color: danger ? colors.danger : colors.main,
            }}
          >
            <Icon />
          </Avatar>
        </Paper>
      ))}
    </Box>
  );
}
