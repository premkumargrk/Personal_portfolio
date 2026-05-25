import Box from "@mui/material/Box";

import { Navbar } from "./components/Navbar";
import { Home } from "./sections/Home";
import { WorkExperience } from "./sections/WorkExperience";
import { Education } from "./sections/Education";
import { Projects } from "./sections/Projects";
import { Profiles } from "./sections/Profiles";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";

export default function App() {
  return (
    <Box sx={{ minHeight: "100dvh", bgcolor: "background.default", color: "text.primary" }}>
      <Navbar />
      <Home />
      <WorkExperience />
      <Education />
      <Projects />
      <Profiles />
      <About />
      <Contact />
      <Box sx={{ py: 6, textAlign: "center", color: "text.secondary" }}>
        © {new Date().getFullYear()} — Built with React + MUI
      </Box>
    </Box>
  );
}

