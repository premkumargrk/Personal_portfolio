import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { portfolio } from "../content/portfolio";
import { SectionShell } from "../components/SectionShell";

export function Education() {
  return (
    <SectionShell id="education" title="Education" eyebrow="Background">
      <Grid container spacing={2.5}>
        {portfolio.education.map((e) => (
          <Grid key={`${e.school}-${e.start}`} item xs={12} md={6}>
            <Card>
              <CardContent>
                <Stack spacing={1}>
                  <Stack direction="row" justifyContent="space-between" gap={2} flexWrap="wrap">
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>
                      {e.degree}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      {e.start} — {e.end}
                    </Typography>
                  </Stack>
                  <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>
                    {e.school}
                  </Typography>
                  {e.details?.length ? (
                    <Stack component="ul" sx={{ pl: 2, my: 1 }} spacing={0.75}>
                      {e.details.map((d) => (
                        <Typography key={d} component="li" variant="body2">
                          {d}
                        </Typography>
                      ))}
                    </Stack>
                  ) : null}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </SectionShell>
  );
}

