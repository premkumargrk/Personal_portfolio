import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { portfolio } from "../content/portfolio";
import { SectionShell } from "../components/SectionShell";

export function WorkExperience() {
  return (
    <SectionShell id="work_experience" title="Work experience" eyebrow="Experience">
      <Grid container spacing={2.5}>
        {portfolio.experience.map((e) => (
          <Grid key={`${e.company}-${e.title}-${e.start}`} item xs={12} md={6}>
            <Card>
              <CardContent>
                <Stack spacing={1}>
                  <Stack direction="row" justifyContent="space-between" gap={2} flexWrap="wrap">
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>
                      {e.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      {e.start} — {e.end}
                    </Typography>
                  </Stack>
                  <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>
                    {e.company}
                  </Typography>

                  <Stack component="ul" sx={{ pl: 2, my: 1 }} spacing={0.75}>
                    {e.highlights.map((h) => (
                      <Typography key={h} component="li" variant="body2">
                        {h}
                      </Typography>
                    ))}
                  </Stack>

                  <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                    {e.tech.map((t) => (
                      <Chip key={t} label={t} size="small" variant="outlined" />
                    ))}
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </SectionShell>
  );
}

