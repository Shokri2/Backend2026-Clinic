import { useState } from "react";
import { Avatar, Box, Paper, Typography } from "@mui/material";
import { EventAvailable, MedicalServices, People } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useAdminDoctors } from "../../Hooks/useAdminDoctors";
import { useAdminServices } from "../../Hooks/useAdminServices";
import { useAdminUsers } from "../../Hooks/useAdminUsers";
import { colors, poppins } from "../../styles";
import Loading from "../Shared/Loading";
import PageHeader from "../Shared/PageHeader";
import DashboardList, { DashboardItem } from "./dashboard/DashboardList";
import ServiceDialog from "./manage/ManageServices/ServiceDialog";

function CountCard({ title, value, icon }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 4,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Box>
        <Typography color="text.secondary" sx={poppins}>
          {title}
        </Typography>

        <Typography variant="h3" sx={{ mt: 1, color: colors.main, ...poppins }}>
          {value}
        </Typography>
      </Box>

      <Avatar
        sx={{
          width: 60,
          height: 60,
          backgroundColor: colors.soft,
          color: colors.main,
        }}
      >
        {icon}
      </Avatar>
    </Paper>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { users, loading: loadingUsers } = useAdminUsers();
  const { doctors, loading: loadingDoctors } = useAdminDoctors();
  const { services, loading: loadingServices, save } = useAdminServices();
  const [addingService, setAddingService] = useState(false);

  if (loadingUsers || loadingDoctors || loadingServices) {
    return <Loading py="45vh" color={colors.main} />;
  }

  return (
    <Box
      sx={{ minHeight: "100vh", backgroundColor: "#eef2f7", p: { xs: 2, md: 4 } }}
    >
      <Box sx={{ maxWidth: 1400, mx: "auto" }}>
        <PageHeader
          title="Admin Dashboard"
          subtitle="Manage your clinic from one place 👋"
          color={colors.main}
        />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: 2,
            mb: 4,
          }}
        >
          <CountCard title="Registered Users" value={users.length} icon={<People />} />
          <CountCard
            title="Total Doctors"
            value={doctors.length}
            icon={<MedicalServices />}
          />
          <CountCard
            title="Total Services"
            value={services.length}
            icon={<EventAvailable />}
          />
        </Box>

        <DashboardList
          title="Doctors"
          subtitle="Manage clinic doctors"
          action="Add Doctor"
          onAction={() => navigate("/admin/manage-doctors")}
        >
          {doctors.map((doctor) => (
            <DashboardItem
              key={doctor._id}
              title={doctor.name}
              text={doctor.department}
            >
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {doctor.experience} years experience
              </Typography>
            </DashboardItem>
          ))}
        </DashboardList>

        <DashboardList
          title="Services"
          subtitle="Manage clinic services"
          action="Add Service"
          onAction={() => setAddingService(true)}
          mb={0}
        >
          {services.map((service) => (
            <DashboardItem
              key={service._id}
              title={service.title}
              text={service.description}
              textGap={0.5}
            >
              <Typography sx={{ mt: 1, color: colors.main }}>
                ${service.price || 0}
              </Typography>
            </DashboardItem>
          ))}
        </DashboardList>
      </Box>

      {addingService && (
        <ServiceDialog
          service={{}}
          onSave={save}
          onClose={() => setAddingService(false)}
        />
      )}
    </Box>
  );
}
