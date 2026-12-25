import { TextField } from "@mui/material";
import { BOOKING_TIMES } from "../../../utils/bookingTimes";
import Section from "./Section";

const rounded = { "& .MuiOutlinedInput-root": { borderRadius: 2 } };
const today = () => new Date().toISOString().split("T")[0];

export default function DateTimeFields({ date, time, onDateChange, onTimeChange }) {
  return (
    <>
      <Section
        title="Appointment Date"
        hint="Select the day you would like to visit the clinic."
      >
        <TextField
          fullWidth
          type="date"
          value={date}
          onChange={(event) => onDateChange(event.target.value)}
          slotProps={{ htmlInput: { min: today(), "aria-label": "Appointment date" } }}
          sx={rounded}
        />
      </Section>

      <Section title="Appointment Time" hint="Choose your appointment time.">
        <TextField
          fullWidth
          select
          label="Select Time"
          value={time}
          onChange={(event) => onTimeChange(event.target.value)}
          slotProps={{ select: { native: true } }}
          sx={rounded}
        >
          <option value="" disabled />
          {BOOKING_TIMES.map((slot) => (
            <option key={slot.value} value={slot.value}>
              {slot.label}
            </option>
          ))}
        </TextField>
      </Section>
    </>
  );
}
