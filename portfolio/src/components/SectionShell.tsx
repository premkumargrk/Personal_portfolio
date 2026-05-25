import { PropsWithChildren } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export function SectionShell({
  id,
  title,
  eyebrow,
  children,
}: PropsWithChildren<{ id: string; title: string; eyebrow?: string }>) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        scrollMarginTop: { xs: 80, sm: 96 },
        py: { xs: 7, sm: 10 },
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          {eyebrow ? (
            <Typography variant="overline" sx={{ color: "text.secondary" }}>
              {eyebrow}
            </Typography>
          ) : null}
          <Typography variant="h3" sx={{ mt: 0.5 }}>
            {title}
          </Typography>
        </Box>
        {children}
      </Container>
    </Box>
  );
}

