import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { portfolio } from "../content/portfolio";
import { SectionShell } from "../components/SectionShell";

export function Projects() {
  return (
    <SectionShell id="projects" title="Projects" eyebrow="Selected work">
      <Grid container spacing={2.5}>
        {portfolio.projects.map((p) => (
          <Grid key={p.name} item xs={12} md={6}>
            <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
              <CardContent sx={{ flex: 1 }}>
                <Stack spacing={1}>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    {p.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {p.description}
                  </Typography>
                  <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ pt: 1 }}>
                    {p.tech.map((t) => (
                      <Chip key={t} label={t} size="small" variant="outlined" />
                    ))}
                  </Stack>
                </Stack>
              </CardContent>
              {p.links?.length ? (
                <CardActions sx={{ px: 2, pb: 2 }}>
                  <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap">
                    {p.links.map((l) => (
                      <Link key={l.label} href={l.href} target="_blank" rel="noreferrer">
                        {l.label}
                      </Link>
                    ))}
                  </Stack>
                </CardActions>
              ) : null}
            </Card>
          </Grid>
        ))}
      </Grid>
    </SectionShell>
  );
}

