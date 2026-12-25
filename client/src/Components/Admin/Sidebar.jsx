import {
  Box,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
} from "@mui/material";
import { ChevronLeft, Logout, Menu } from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../Hooks/useAuth";
import { colors, poppins } from "../../styles";
import { ADMIN_MENU } from "./menu";

const HOVER = "#1b4d3a";
const LOGOUT = "#ffb4b4";

function SidebarItem({ icon, text, open, onClick, current, color = "white", mb, hover }) {
  return (
    <Tooltip title={open ? "" : text} placement="right" arrow>
      <ListItemButton
        aria-label={text}
        aria-current={current ? "page" : undefined}
        onClick={onClick}
        sx={{
          color,
          mb,
          borderRadius: 2,
          justifyContent: open ? "flex-start" : "center",
          px: open ? 2 : 1.5,
          "&:hover": hover,
        }}
      >
        <ListItemIcon
          sx={{
            color,
            minWidth: open ? 40 : 0,
            mr: open ? 1 : 0,
            justifyContent: "center",
          }}
        >
          {icon}
        </ListItemIcon>

        {open && (
          <ListItemText
            primary={text}
            sx={{ "& .MuiListItemText-primary": poppins }}
          />
        )}
      </ListItemButton>
    </Tooltip>
  );
}

// `open` shows the labels, `onToggle` runs on the arrow or menu button,
// `onNavigate` runs after a page is chosen
export default function Sidebar({ open, onToggle, onNavigate }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { logout } = useAuth();
  const width = open ? 260 : 70;

  const goTo = (path) => {
    navigate(path);
    onNavigate?.();
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Box
      component="nav"
      aria-label="Admin"
      sx={{
        width,
        minWidth: width,
        height: "100dvh",
        backgroundColor: colors.dark,
        color: "white",
        p: open ? 2 : 1,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        overflow: "hidden",
        transition: "width 0.3s ease, min-width 0.3s ease, padding 0.3s ease",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: open ? "flex-end" : "center",
          alignItems: "center",
          mb: 2,
        }}
      >
        <IconButton
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={onToggle}
          sx={{ color: "white", "&:hover": { backgroundColor: HOVER } }}
        >
          {open ? <ChevronLeft /> : <Menu />}
        </IconButton>
      </Box>

      <List sx={{ flex: 1, overflowX: "hidden", overflowY: "auto" }}>
        {ADMIN_MENU.map(({ text, path, icon }) => (
          <SidebarItem
            key={path}
            icon={icon}
            text={text}
            open={open}
            current={pathname === path}
            onClick={() => goTo(path)}
            mb={1}
            hover={{ backgroundColor: HOVER }}
          />
        ))}
      </List>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.2)", mb: 1 }} />

      <List>
        <SidebarItem
          icon={<Logout />}
          text="Logout"
          open={open}
          onClick={handleLogout}
          color={LOGOUT}
          hover={{ backgroundColor: "#4a1f1f", color: "#ffdddd" }}
        />
      </List>
    </Box>
  );
}
