import { useState } from "react";
import { Box, IconButton, Paper, Typography } from "@mui/material";
import { Delete, Edit, MedicalServices } from "@mui/icons-material";
import { card, colors, poppins } from "../../../../styles";
import { getImageUrl } from "../../../../utils/images";

// Shows an icon when there is no image or it can't be loaded
function ServiceImage({ image, title }) {
  const [failed, setFailed] = useState(false);

  return (
    <Box
      sx={{
        height: 210,
        backgroundColor: colors.soft,
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {image && !failed ? (
        <Box
          component="img"
          src={getImageUrl(image)}
          alt={title}
          onError={() => setFailed(true)}
          sx={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <MedicalServices sx={{ fontSize: 70, color: colors.dark }} />
      )}
    </Box>
  );
}

export default function ServiceCard({ service, onEdit, onDelete }) {
  return (
    <Paper
      elevation={0}
      sx={{
        ...card,
        overflow: "hidden",
        transition: "0.2s",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
        },
      }}
    >
      <ServiceImage key={service.image} image={service.image} title={service.title} />

      <Box sx={{ p: 2.5 }}>
        <Typography variant="h6" sx={{ color: colors.dark, ...poppins }}>
          {service.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1, minHeight: 60, lineHeight: 1.7, ...poppins }}
        >
          {service.description}
        </Typography>

        <Typography
          sx={{
            mt: 2,
            fontSize: 18,
            fontWeight: "bold",
            color: colors.main,
            ...poppins,
          }}
        >
          ${service.price ?? 0}
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1, mt: 2 }}>
          <IconButton
            aria-label={`Edit ${service.title}`}
            onClick={onEdit}
            sx={{
              color: colors.main,
              backgroundColor: colors.soft,
              "&:hover": { backgroundColor: "#d4ecdf" },
            }}
          >
            <Edit />
          </IconButton>

          <IconButton
            aria-label={`Delete ${service.title}`}
            onClick={onDelete}
            sx={{
              color: colors.danger,
              backgroundColor: colors.dangerSoft,
              "&:hover": { backgroundColor: "#f8d0d0" },
            }}
          >
            <Delete />
          </IconButton>
        </Box>
      </Box>
    </Paper>
  );
}
