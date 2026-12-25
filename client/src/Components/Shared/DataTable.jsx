import { Box } from "@mui/material";
import { colors } from "../../styles";

export function Cell({ children, nowrap }) {
  return (
    <Box
      component="td"
      sx={{
        p: 2,
        borderBottom: "1px solid #f0f0f0",
        whiteSpace: nowrap ? "nowrap" : undefined,
      }}
    >
      {children}
    </Box>
  );
}

export function Row({ children }) {
  return (
    <Box component="tr" sx={{ "&:hover": { backgroundColor: "#f8faf9" } }}>
      {children}
    </Box>
  );
}

// Shown from the "md" size up. Smaller screens get cards instead.
export default function DataTable({ columns, children }) {
  return (
    <Box sx={{ display: { xs: "none", md: "block" }, overflowX: "auto" }}>
      <Box component="table" sx={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {columns.map((title) => (
              <Box
                component="th"
                key={title}
                sx={{
                  textAlign: "left",
                  p: 2,
                  color: "text.secondary",
                  fontSize: 14,
                  fontWeight: 600,
                  borderBottom: `1px solid ${colors.border}`,
                  whiteSpace: "nowrap",
                }}
              >
                {title}
              </Box>
            ))}
          </tr>
        </thead>

        <tbody>{children}</tbody>
      </Box>
    </Box>
  );
}
