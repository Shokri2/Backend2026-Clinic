import { Box, Typography } from "@mui/material";
import { colors, poppins } from "../../../styles";
import Section from "./Section";

export default function BookingSummary({ service, doctor, date, time }) {
  const target = service
    ? [
        ["Service", service.title],
        ["Appointment Fee", `$${service.price}`, { fontWeight: 700, fontSize: "1.2rem" }],
      ]
    : [
        ["Doctor", doctor.name],
        ["Department", doctor.department],
        ["Appointment Type", "Doctor Appointment"],
      ];

  const rows = [
    ...target,
    ["Date", date || "Not selected"],
    ["Time", time || "Not selected"],
  ];

  return (
    <Section title="Appointment Summary" mb={4} tinted>
      {rows.map(([label, value, valueStyle], index) => (
        <Box
          key={label}
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 2,
            mt: index === 0 ? 0 : 2,
          }}
        >
          <Typography sx={poppins}>{label}</Typography>
          <Typography sx={{ ...poppins, color: colors.main, ...valueStyle }}>
            {value}
          </Typography>
        </Box>
      ))}
    </Section>
  );
}
