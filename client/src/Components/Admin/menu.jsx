import {
  Category,
  Dashboard,
  Event,
  MedicalServices,
  People,
  Schedule,
} from "@mui/icons-material";

export const ADMIN_MENU = [
  { text: "Dashboard", path: "/admin/dashboard", icon: <Dashboard /> },
  { text: "Manage Users", path: "/admin/manage-users", icon: <People /> },
  { text: "Manage Doctors", path: "/admin/manage-doctors", icon: <MedicalServices /> },
  { text: "Manage Services", path: "/admin/manage-services", icon: <MedicalServices /> },
  { text: "Manage Appointments", path: "/admin/manage-appointments", icon: <Event /> },
  { text: "Manage Shifts", path: "/admin/manage-shifts", icon: <Schedule /> },
  { text: "Manage Categories", path: "/admin/manage-categories", icon: <Category /> },
];
