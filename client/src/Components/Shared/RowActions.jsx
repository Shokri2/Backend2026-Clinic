import { IconButton } from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import { colors } from "../../styles";

export default function RowActions({ name, onEdit, onDelete, filled }) {
  return (
    <>
      <IconButton
        aria-label={`Edit ${name}`}
        onClick={onEdit}
        sx={{ color: colors.main, ...(filled && { backgroundColor: colors.soft, mr: 1 }) }}
      >
        <Edit />
      </IconButton>

      <IconButton
        aria-label={`Delete ${name}`}
        onClick={onDelete}
        sx={{ color: colors.danger, ...(filled && { backgroundColor: colors.dangerSoft }) }}
      >
        <Delete />
      </IconButton>
    </>
  );
}
