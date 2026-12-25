import { useState } from "react";
import { Box, Drawer, IconButton, Typography, useMediaQuery } from "@mui/material";
import { Menu } from "@mui/icons-material";
import { Outlet, useLocation } from "react-router-dom";
import { colors, poppins } from "../../styles";
import { ADMIN_MENU } from "./menu";
import Sidebar from "./Sidebar";

// Phones and small tablets: a bar on top, and the menu slides over the page
function MobileMenu() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const page = ADMIN_MENU.find(({ path }) => path === pathname);

  return (
    <>
      <Box
        component="header"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          px: 1,
          height: 56,
          flexShrink: 0,
          color: "white",
          backgroundColor: colors.dark,
        }}
      >
        <IconButton
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          sx={{ color: "white" }}
        >
          <Menu />
        </IconButton>

        <Typography sx={poppins}>{page?.text || "Admin"}</Typography>
      </Box>

      <Drawer open={open} onClose={close}>
        <Sidebar open onToggle={close} onNavigate={close} />
      </Drawer>
    </>
  );
}

export default function AdminLayout() {
  const isSmall = useMediaQuery("(max-width: 899.95px)", { noSsr: true });
  const [expanded, setExpanded] = useState(true);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: isSmall ? "column" : "row",
        width: "100%",
        height: "100dvh",
        overflow: "hidden",
      }}
    >
      {isSmall ? (
        <MobileMenu />
      ) : (
        <Sidebar open={expanded} onToggle={() => setExpanded(!expanded)} />
      )}

      <Box component="main" sx={{ flex: 1, minWidth: 0, minHeight: 0, overflow: "auto" }}>
        <Outlet />
      </Box>
    </Box>
  );
}
