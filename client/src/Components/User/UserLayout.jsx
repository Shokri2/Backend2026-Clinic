import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";

export default function UserLayout() {
  return (
    <>
      {/* User Pages */}
      <Box>
        <Outlet />
      </Box>
    </>
  );
}
