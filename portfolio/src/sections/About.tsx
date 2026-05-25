import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { portfolio } from "../content/portfolio";
import { SectionShell } from "../components/SectionShell";

export function About() {
  return (
    <SectionShell id="about" title="About" eyebrow={portfolio.about.title}>
      <Card>
        <CardContent>
          <Stack spacing={1.5}>
            {portfolio.about.paragraphs.map((p) => (
              <Typography key={p} variant="body1">
                {p}
              </Typography>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </SectionShell>
  );
}

