import { Box, Typography } from "@mui/material";
import { colors, poppins } from "../../../styles";
import Section from "./Section";

const strong = { ...poppins, color: colors.main, fontWeight: 700 };

function Note({ children }) {
  return (
    <Typography variant="body2" color="text.secondary" sx={{ ...poppins, mt: 0.5 }}>
      {children}
    </Typography>
  );
}

export default function BookingTarget({ service, doctor }) {
  if (service) {
    return (
      <Section title="Selected Service">
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Box>
            <Typography sx={{ ...strong, fontSize: "1.15rem" }}>
              {service.title}
            </Typography>
            <Note>Medical Service</Note>
          </Box>

          <Typography sx={{ ...strong, fontSize: "1.1rem" }}>
            ${service.price}
          </Typography>
        </Box>
      </Section>
    );
  }

  return (
    <Section title="Selected Doctor">
      <Typography sx={{ ...strong, fontSize: "1.15rem" }}>{doctor.name}</Typography>
      <Note>Department: {doctor.department}</Note>
      <Note>{doctor.experience} Years Experience</Note>
    </Section>
  );
}
