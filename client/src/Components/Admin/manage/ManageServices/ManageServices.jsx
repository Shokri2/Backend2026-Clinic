import { useState } from "react";
import { Box, Button, Paper, Typography } from "@mui/material";
import { Add, MedicalServices } from "@mui/icons-material";
import { useAdminServices } from "../../../../Hooks/useAdminServices";
import { adminPage, card, colors, darkButton, poppins } from "../../../../styles";
import Loading from "../../../Shared/Loading";
import PageHeader from "../../../Shared/PageHeader";
import ServiceCard from "./ServiceCard";
import ServiceDialog from "./ServiceDialog";

function EmptyServices({ children }) {
  return (
    <Paper elevation={0} sx={{ py: 10, textAlign: "center", borderRadius: 4 }}>
      <MedicalServices sx={{ fontSize: 65, color: colors.icon, mb: 2 }} />

      <Typography variant="h6" sx={poppins}>
        No Services Found
      </Typography>

      <Typography color="text.secondary" sx={{ mt: 1, mb: 3, ...poppins }}>
        Add your first medical service.
      </Typography>

      {children}
    </Paper>
  );
}

export default function ManageServices() {
  const { services, loading, save, remove } = useAdminServices();
  // null: closed, {}: new service, otherwise the service to edit
  const [editing, setEditing] = useState(null);

  const handleDelete = (service) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      remove(service._id);
    }
  };

  const addButton = (
    <Button
      variant="contained"
      startIcon={<Add />}
      onClick={() => setEditing({})}
      sx={{
        ...darkButton,
        ...poppins,
        borderRadius: 3,
        px: 3,
        py: 1.3,
        textTransform: "none",
        fontWeight: 600,
      }}
    >
      Add Service
    </Button>
  );

  return (
    <Box sx={adminPage}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "center" },
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
          mb: 4,
        }}
      >
        <PageHeader
          title="Manage Services"
          subtitle="Add, edit and delete medical services"
          mb={0}
        />
        {addButton}
      </Box>

      <Paper elevation={0} sx={{ ...card, borderRadius: 3, p: 2.5, mb: 3 }}>
        <Typography color="text.secondary" sx={poppins}>
          Total Services
        </Typography>

        <Typography variant="h4" sx={{ color: colors.dark, mt: 0.5, ...poppins }}>
          {services.length}
        </Typography>
      </Paper>

      {loading && <Loading />}

      {!loading && services.length === 0 && <EmptyServices>{addButton}</EmptyServices>}

      {!loading && services.length > 0 && (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, 1fr)",
              xl: "repeat(3, 1fr)",
            },
            gap: 3,
          }}
        >
          {services.map((service) => (
            <ServiceCard
              key={service._id}
              service={service}
              onEdit={() => setEditing(service)}
              onDelete={() => handleDelete(service)}
            />
          ))}
        </Box>
      )}

      {editing && (
        <ServiceDialog
          service={editing}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </Box>
  );
}
