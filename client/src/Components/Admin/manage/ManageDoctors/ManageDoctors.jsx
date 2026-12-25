import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { Add } from "@mui/icons-material";
import { useAdminDoctors } from "../../../../Hooks/useAdminDoctors";
import { colors, mainButton, poppins } from "../../../../styles";
import Loading from "../../../Shared/Loading";
import DoctorCard from "./DoctorCard";
import DoctorDialog from "./DoctorDialog";
import DoctorLoginDialog from "./DoctorLoginDialog";

export default function ManageDoctors() {
  const { doctors, loading, save, remove } = useAdminDoctors();
  const [newLogin, setNewLogin] = useState(null);
  // null: closed, {}: new doctor, otherwise the doctor to edit
  const [editing, setEditing] = useState(null);

  const handleSave = async (doctor, id) => {
    const answer = await save(doctor, id);

    if (!answer) return;

    if (!id) setNewLogin(answer.login);
    setEditing(null);
  };

  const handleDelete = (doctor) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      remove(doctor._id);
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ color: colors.main, ...poppins }}>
            Manage Doctors
          </Typography>

          <Typography color="text.secondary">Add, edit and delete doctors</Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setEditing({})}
          sx={{ ...mainButton, borderRadius: 3, textTransform: "none" }}
        >
          Add Doctor
        </Button>
      </Box>

      {loading ? (
        <Loading py={8} color={colors.main} />
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, 1fr)",
              xl: "repeat(3, 1fr)",
            },
            gap: 2,
          }}
        >
          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor._id}
              doctor={doctor}
              onEdit={() => setEditing(doctor)}
              onDelete={() => handleDelete(doctor)}
            />
          ))}
        </Box>
      )}

      {editing && (
        <DoctorDialog
          doctor={editing}
          onSave={handleSave}
          onClose={() => setEditing(null)}
        />
      )}

      <DoctorLoginDialog login={newLogin} onClose={() => setNewLogin(null)} />
    </Box>
  );
}
