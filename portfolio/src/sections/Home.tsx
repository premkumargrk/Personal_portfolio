import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { portfolio } from "../content/portfolio";

export function Home() {
  return (
    <Box
      id="home"
      component="section"
      sx={{
        scrollMarginTop: { xs: 80, sm: 96 },
        pt: { xs: 7, sm: 10 },
        pb: { xs: 7, sm: 10 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 4,
            px: { xs: 3, sm: 5 },
            py: { xs: 4, sm: 6 },
            position: "relative",
            overflow: "hidden",
            background:
              "radial-gradient(900px circle at 10% 20%, rgba(255,106,0,0.22), transparent 40%), radial-gradient(900px circle at 90% 30%, rgba(111,78,55,0.22), transparent 45%)",
          }}
        >
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              inset: -2,
              opacity: 0.35,
              backgroundImage:
                "linear-gradient(rgba(255,106,0,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(255,106,0,0.10) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              maskImage:
                "radial-gradient(circle at 30% 30%, black 0%, transparent 60%)",
              pointerEvents: "none",
            }}
          />

          <Stack spacing={2.5} sx={{ position: "relative" }}>
            <Typography variant="overline" sx={{ color: "text.secondary" }}>
              {portfolio.person.location}
            </Typography>
            <Typography variant="h2" sx={{ lineHeight: 1.05 }}>
              {portfolio.person.name}
            </Typography>
            <Typography variant="h5" sx={{ color: "text.secondary" }}>
              {portfolio.person.role}
            </Typography>
            <Typography variant="body1" sx={{ maxWidth: 720 }}>
              {portfolio.person.tagline}
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
              <Button
                variant="contained"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Contact me
              </Button>
              <Button variant="outlined" href={portfolio.person.resumeUrl}>
                Download CV
              </Button>
            </Stack>

            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ pt: 1 }}>
              {portfolio.skills.map((s) => (
                <Chip key={s} label={s} variant="outlined" />
              ))}
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

