import { Box, Paper, Typography } from "@mui/material";
import { card, colors, poppins } from "../../../../styles";
import RowActions from "../../../Shared/RowActions";

export default function DoctorCard({ doctor, onEdit, onDelete }) {
  return (
    <Paper elevation={0} sx={{ ...card, p: 2 }}>
      <Box
        component="img"
        src={doctor.image || "https://via.placeholder.com/300"}
        alt={doctor.name}
        sx={{ width: "100%", height: 220, objectFit: "cover", borderRadius: 3 }}
      />

      <Typography variant="h6" sx={{ mt: 2, ...poppins }}>
        {doctor.name}
      </Typography>

      <Typography color="text.secondary" sx={{ mt: 0.5 }}>
        {doctor.department}
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Experience: {doctor.experience} years
      </Typography>

      {doctor.user?.email && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1, wordBreak: "break-word" }}
        >
          {doctor.user.email}
        </Typography>
      )}

      <Typography
        sx={{
          mt: 1,
          color: colors.main,
          fontWeight: 700,
          fontSize: 17,
          ...poppins,
        }}
      >
        ${doctor.price} / Appointment
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1, mt: 2 }}>
        <RowActions name={doctor.name} onEdit={onEdit} onDelete={onDelete} />
      </Box>
    </Paper>
  );
}
