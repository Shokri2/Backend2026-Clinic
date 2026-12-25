import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useCategories } from "../../../../Hooks/useCategory.js";

const emptyForm = { name: "", description: "" };

export default function ManageCategories() {
  const { categories, addCategory, editCategory, deleteCategory } = useCategories();
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  const reset = () => {
    setForm(emptyForm);
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const saved = editId ? await editCategory(editId, form) : await addCategory(form);

    if (saved) reset();
  };

  const handleEdit = (category) => {
    setEditId(category._id);
    setForm({ name: category.name, description: category.description || "" });
  };

  const handleDelete = (category) => {
    if (window.confirm(`Delete "${category.name}"?`)) {
      deleteCategory(category._id);
      if (editId === category._id) reset();
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Typography
        variant="h4"
        sx={{ fontWeight: "bold", color: "#12372A", fontFamily: "Poppins", mb: 3 }}
      >
        Manage Categories
      </Typography>

      <Paper
        component="form"
        onSubmit={handleSubmit}
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 4,
          border: "1px solid #e5e7eb",
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <TextField
          required
          size="small"
          label="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <TextField
          size="small"
          label="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          sx={{ flex: 1, minWidth: 200 }}
        />
        <Button type="submit" variant="contained" sx={{ backgroundColor: "#16704f" }}>
          {editId ? "Save" : "Add"}
        </Button>
        {editId && <Button onClick={reset}>Cancel</Button>}
      </Paper>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ borderRadius: 4, border: "1px solid #e5e7eb" }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>

          <TableBody>
            {categories.map((category) => (
              <TableRow key={category._id}>
                <TableCell>{category.name}</TableCell>
                <TableCell>{category.description || "-"}</TableCell>
                <TableCell align="right">
                  <Button onClick={() => handleEdit(category)}>Edit</Button>
                  <Button color="error" onClick={() => handleDelete(category)}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
