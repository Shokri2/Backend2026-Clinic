import { Box, IconButton, Paper, Typography } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { useState } from "react";

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function AppointmentCalendar({ appointments }) {
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const move = (step) =>
    setMonth(new Date(month.getFullYear(), month.getMonth() + step, 1));

  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  // getDay() starts on Sunday, the grid starts on Monday
  const emptyCells = (month.getDay() + 6) % 7;

  const prefix = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}-`;
  const bookedDays = new Set(
    appointments
      .filter((item) => item.status !== "Cancelled" && item.date?.startsWith(prefix))
      .map((item) => Number(item.date.slice(8, 10))),
  );

  return (
    <Paper elevation={0} sx={{ borderRadius: 4, p: 3 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <IconButton size="small" aria-label="Previous month" onClick={() => move(-1)}>
          <ChevronLeft />
        </IconButton>

        <Typography sx={{ fontFamily: "Poppins", fontWeight: "bold" }}>
          {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </Typography>

        <IconButton size="small" aria-label="Next month" onClick={() => move(1)}>
          <ChevronRight />
        </IconButton>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 1,
          textAlign: "center",
        }}
      >
        {weekDays.map((day, index) => (
          <Typography
            key={day}
            variant="caption"
            sx={{ color: "text.secondary", fontWeight: "bold", gridColumn: index + 1 }}
          >
            {day}
          </Typography>
        ))}

        {Array.from({ length: daysInMonth }, (_, index) => {
          const day = index + 1;
          const booked = bookedDays.has(day);

          return (
            <Box
              key={day}
              sx={{
                gridColumnStart: day === 1 ? emptyCells + 1 : "auto",
                height: 32,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                fontSize: 13,
                backgroundColor: booked ? "#16704f" : "transparent",
                color: booked ? "white" : "inherit",
              }}
            >
              {day}
            </Box>
          );
        })}
      </Box>
    </Paper>
  );
}
