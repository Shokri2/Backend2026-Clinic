import { useState } from "react";
import { Box } from "@mui/material";
import {
  CalendarMonth,
  Cancel,
  CheckCircle,
  Event,
  PendingActions,
} from "@mui/icons-material";
import { useAdminAppointments } from "../../../../Hooks/useAdminAppointments";
import { adminPage } from "../../../../styles";
import { countByStatus, filterAppointments } from "../../../../utils/appointments";
import EmptyState from "../../../Shared/EmptyState";
import ListPanel from "../../../Shared/ListPanel";
import Loading from "../../../Shared/Loading";
import PageHeader from "../../../Shared/PageHeader";
import SearchFilter from "../../../Shared/SearchFilter";
import StatCard from "../../../Shared/StatCard";
import AppointmentCards from "./AppointmentCards";
import AppointmentsTable from "./AppointmentsTable";
import EditAppointmentDialog from "./EditAppointmentDialog";

const STATUS_CARDS = [
  ["Pending", PendingActions],
  ["Booked", CalendarMonth],
  ["Completed", CheckCircle],
  ["Cancelled", Cancel],
];

const STATUS_OPTIONS = [
  ["all", "All Appointments"],
  ...STATUS_CARDS.map(([status]) => [status, status]),
];

export default function ManageAppointments() {
  const { appointments, loading, update, remove } = useAdminAppointments();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [editing, setEditing] = useState(null);

  const visible = filterAppointments(appointments, search, status);

  const handleDelete = (appointment) => {
    const patient = appointment.user?.name || "this patient";

    if (window.confirm(`Are you sure you want to delete the appointment for ${patient}?`)) {
      remove(appointment._id);
    }
  };

  const listProps = {
    appointments: visible,
    onEdit: setEditing,
    onDelete: handleDelete,
  };

  return (
    <Box sx={adminPage}>
      <PageHeader
        title="Manage Appointments"
        subtitle="Manage patient appointments, schedules and statuses"
        mb={3}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
            lg: "repeat(5, 1fr)",
          },
          gap: 1.5,
          mb: 3,
        }}
      >
        <StatCard compact title="Total" value={appointments.length} icon={<Event />} />

        {STATUS_CARDS.map(([name, Icon]) => (
          <StatCard
            key={name}
            compact
            title={name}
            value={countByStatus(appointments, name)}
            icon={<Icon />}
          />
        ))}
      </Box>

      <SearchFilter
        search={search}
        onSearch={setSearch}
        placeholder="Search patient, doctor or service..."
        label="Status"
        filter={status}
        onFilter={setStatus}
        options={STATUS_OPTIONS}
      />

      <ListPanel title="All Appointments" count={`${visible.length} appointments found`}>
        {loading && <Loading />}

        {!loading && visible.length === 0 && (
          <EmptyState
            icon={Event}
            title="No Appointments Found"
            text="Try changing your search or filter."
          />
        )}

        {!loading && visible.length > 0 && (
          <>
            <AppointmentsTable {...listProps} />
            <AppointmentCards {...listProps} />
          </>
        )}
      </ListPanel>

      {editing && (
        <EditAppointmentDialog
          appointment={editing}
          onSave={update}
          onClose={() => setEditing(null)}
        />
      )}
    </Box>
  );
}
