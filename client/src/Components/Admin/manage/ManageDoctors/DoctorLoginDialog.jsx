import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import toast from "react-hot-toast";

// Shows a new doctor's login once. The password can't be read again later.
export default function DoctorLoginDialog({ login, onClose }) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${login.email}\n${login.password}`);
      toast.success("Copied");
    } catch {
      toast.error("Couldn't copy. Select the text instead.");
    }
  };

  return (
    <Dialog open={Boolean(login)} fullWidth maxWidth="xs">
      <DialogTitle>Doctor login</DialogTitle>
      <DialogContent>
        <Alert severity="warning" sx={{ mb: 2 }}>
          Save this password now. It won't be shown again.
        </Alert>
        <TextField fullWidth margin="dense" label="Email" value={login?.email || ""} />
        <TextField
          fullWidth
          margin="dense"
          label="Temporary password"
          value={login?.password || ""}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCopy}>Copy</Button>
        <Button variant="contained" onClick={onClose}>
          Done
        </Button>
      </DialogActions>
    </Dialog>
  );
}
