import { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { Lock, Visibility, VisibilityOff } from "@mui/icons-material";
import toast from "react-hot-toast";
import { colors, darkButton, poppins } from "../../../../styles";
import { initial } from "../../../../utils/format";
import { ROLE_LABELS, validateUser } from "../../../../utils/users";

function PasswordField(props) {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      {...props}
      type={visible ? "text" : "password"}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <Lock sx={{ color: "text.secondary" }} />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                edge="end"
                aria-label={visible ? "Hide password" : "Show password"}
                onClick={() => setVisible(!visible)}
              >
                {visible ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  );
}

export default function EditUserDialog({ user, onSave, onClose }) {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: user.name || "",
    email: user.email || "",
    password: "",
    role: user.role || "user",
  });

  const field = (name) => ({
    name,
    value: form[name],
    onChange: (event) =>
      setForm((current) => ({ ...current, [name]: event.target.value })),
  });

  const handleSave = async () => {
    const problem = validateUser(form);

    if (problem) {
      toast.error(problem);
      return;
    }

    setSaving(true);
    const saved = await onSave(user, form);
    setSaving(false);

    if (saved) onClose();
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ ...poppins, fontWeight: "bold" }}>Edit User</DialogTitle>

      <DialogContent>
        <Box sx={{ pt: 1 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              mb: 3,
              p: 2,
              backgroundColor: colors.page,
              borderRadius: 3,
            }}
          >
            <Avatar sx={{ width: 52, height: 52, backgroundColor: colors.dark }}>
              {initial(form.name)}
            </Avatar>

            <Box>
              <Typography>Edit Account</Typography>
              <Typography color="text.secondary">ID: {user._id}</Typography>
            </Box>
          </Box>

          <TextField {...field("name")} fullWidth label="Full Name" margin="normal" />

          <TextField
            {...field("email")}
            fullWidth
            label="Email Address"
            type="email"
            margin="normal"
          />

          <PasswordField
            {...field("password")}
            fullWidth
            label="New Password"
            margin="normal"
            placeholder="Leave empty to keep current password"
            helperText="Leave empty if you don't want to change the password"
          />

          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>Role</InputLabel>

            <Select {...field("role")} label="Role">
              {Object.entries(ROLE_LABELS).map(([value, label]) => (
                <MenuItem key={value} value={value}>
                  {label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button
          onClick={onClose}
          disabled={saving}
          sx={{ textTransform: "none", color: "#666" }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
          disabled={saving}
          sx={{ ...darkButton, textTransform: "none", px: 3 }}
        >
          {saving ? <CircularProgress size={22} sx={{ color: "white" }} /> : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
