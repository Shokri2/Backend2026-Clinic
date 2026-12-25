// Colors and sx objects shared by the dashboards

export const colors = {
  dark: "#12372A",
  main: "#16704f",
  hover: "#10583e",
  soft: "#e5f4ed",
  danger: "#c62828",
  dangerSoft: "#fde2e2",
  border: "#e5e7eb",
  page: "#f5f7fa",
  icon: "#b8c9c1",
};

export const poppins = { fontFamily: "Poppins" };

export const mainButton = {
  backgroundColor: colors.main,
  "&:hover": { backgroundColor: colors.hover },
};

export const darkButton = {
  backgroundColor: colors.dark,
  "&:hover": { backgroundColor: "#0d2b21" },
};

export const card = {
  borderRadius: 4,
  border: `1px solid ${colors.border}`,
};

export const adminPage = {
  minHeight: "100vh",
  backgroundColor: colors.page,
  p: { xs: 2, md: 4 },
};
