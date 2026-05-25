import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LanguageIcon from "@mui/icons-material/Language";
import CodeIcon from "@mui/icons-material/Code";

import { portfolio, ProfileLink } from "../content/portfolio";
import { SectionShell } from "../components/SectionShell";

function iconFor(p: ProfileLink) {
  switch (p.icon) {
    case "github":
      return <GitHubIcon />;
    case "linkedin":
      return <LinkedInIcon />;
    case "leetcode":
      return <CodeIcon />;
    default:
      return <LanguageIcon />;
  }
}

export function Profiles() {
  return (
    <SectionShell id="profiles" title="Profiles" eyebrow="Links">
      <Grid container spacing={2.5}>
        {portfolio.profiles.map((p) => (
          <Grid key={p.label} item xs={12} sm={6} md={4}>
            <Card>
              <CardActionArea href={p.href} target="_blank" rel="noreferrer">
                <CardContent>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    {iconFor(p)}
                    <Stack>
                      <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                        {p.label}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        {p.href}
                      </Typography>
                    </Stack>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </SectionShell>
  );
}

