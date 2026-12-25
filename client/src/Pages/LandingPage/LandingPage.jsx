import { Box } from "@mui/material";
import Footer from "../../Components/Layout/Footer";

import Home from "../Home/Home";

export default function LandingPage() {
  return (
    <>
      <Box sx={{ alignContent: "center" }}>
        <Home />
      </Box>

      <Footer />
    </>
  );
}
