import { useState } from "react";
import { Box } from "@mui/material";
import {
  AdminPanelSettings,
  MedicalServices,
  People,
  Person,
} from "@mui/icons-material";
import { useAdminUsers } from "../../../../Hooks/useAdminUsers";
import { adminPage } from "../../../../styles";
import { filterUsers } from "../../../../utils/users";
import EmptyState from "../../../Shared/EmptyState";
import ListPanel from "../../../Shared/ListPanel";
import Loading from "../../../Shared/Loading";
import PageHeader from "../../../Shared/PageHeader";
import SearchFilter from "../../../Shared/SearchFilter";
import StatCard from "../../../Shared/StatCard";
import EditUserDialog from "./EditUserDialog";
import UserCards from "./UserCards";
import UsersTable from "./UsersTable";

const ROLES = [
  { role: "user", plural: "Patients", icon: <Person /> },
  { role: "doctor", plural: "Doctors", icon: <MedicalServices /> },
  { role: "admin", plural: "Administrators", icon: <AdminPanelSettings /> },
];

const ROLE_OPTIONS = [
  ["all", "All Users"],
  ...ROLES.map(({ role, plural }) => [role, plural]),
];

export default function ManageUsers() {
  const { users, loading, update, remove } = useAdminUsers();
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [editing, setEditing] = useState(null);

  const visible = filterUsers(users, search, role);

  const handleDelete = (user) => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      remove(user._id);
    }
  };

  const listProps = { users: visible, onEdit: setEditing, onDelete: handleDelete };

  return (
    <Box sx={adminPage}>
      <PageHeader
        title="Manage Users"
        subtitle="Manage patients, doctors and administrators"
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 3,
          mb: 4,
        }}
      >
        <StatCard title="Total Users" value={users.length} icon={<People />} />

        {ROLES.map((item) => (
          <StatCard
            key={item.role}
            title={item.plural}
            value={users.filter((user) => user.role === item.role).length}
            icon={item.icon}
          />
        ))}
      </Box>

      <SearchFilter
        search={search}
        onSearch={setSearch}
        placeholder="Search by name or email..."
        label="Role"
        filter={role}
        onFilter={setRole}
        options={ROLE_OPTIONS}
      />

      <ListPanel title="Registered Users" count={`${visible.length} users found`}>
        {loading && <Loading />}

        {!loading && visible.length === 0 && (
          <EmptyState
            icon={People}
            title="No Users Found"
            text="Try changing your search or filter."
          />
        )}

        {!loading && visible.length > 0 && (
          <>
            <UsersTable {...listProps} />
            <UserCards {...listProps} />
          </>
        )}
      </ListPanel>

      {editing && (
        <EditUserDialog
          user={editing}
          onSave={update}
          onClose={() => setEditing(null)}
        />
      )}
    </Box>
  );
}
