import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
} from "@mui/material";
import { Search } from "@mui/icons-material";
import { card } from "../../styles";

// `options` is a list of [value, label]
export default function SearchFilter({
  search,
  onSearch,
  placeholder,
  label,
  filter,
  onFilter,
  options,
}) {
  return (
    <Paper elevation={0} sx={{ ...card, p: 2, mb: 3 }}>
      <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" } }}>
        <TextField
          fullWidth
          placeholder={placeholder}
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          slotProps={{
            input: {
              startAdornment: <Search sx={{ mr: 1, color: "text.secondary" }} />,
            },
          }}
        />

        <FormControl sx={{ minWidth: { xs: "100%", md: 220 } }}>
          <InputLabel>{label}</InputLabel>

          <Select
            value={filter}
            label={label}
            onChange={(event) => onFilter(event.target.value)}
          >
            {options.map(([value, text]) => (
              <MenuItem key={value} value={value}>
                {text}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </Paper>
  );
}
