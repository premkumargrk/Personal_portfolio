import { useMemo, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import { portfolio } from "../content/portfolio";
import { SectionShell } from "../components/SectionShell";
import { supabase } from "../lib/supabaseClient";

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; message: string };

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const canSubmit = useMemo(() => {
    if (submitting) return false;
    if (!name.trim()) return false;
    if (!isValidEmail(email)) return false;
    if (!message.trim()) return false;
    return true;
  }, [name, email, message, submitting]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus({ kind: "idle" });

    if (website.trim()) {
      setStatus({ kind: "success" });
      return;
    }

    if (!supabase) {
      setStatus({
        kind: "error",
        message:
          "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env and restart.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from("contact_messages").insert({
        name: name.trim(),
        email: email.trim(),
        company: company.trim() || null,
        message: message.trim(),
        source: "portfolio",
      });
      if (error) throw error;

      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
      setStatus({ kind: "success" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      setStatus({ kind: "error", message: msg });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SectionShell id="contact" title="Contact me" eyebrow="Let’s build something">
      <Grid container spacing={2.5}>
        <Grid item xs={12} md={5}>
          <Card>
            <CardContent>
              <Stack spacing={1}>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  Available for work
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Hiring me means clean code, premium UI, and fast delivery. Use this form for
                  jobs, freelance, or advertising collaborations.
                </Typography>
                <Box sx={{ pt: 1 }}>
                  <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>
                    Email
                  </Typography>
                  <Typography variant="body1">{portfolio.person.email}</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={7}>
          <Card>
            <CardContent>
              <Stack spacing={2}>
                {status.kind === "success" ? (
                  <Alert severity="success">Message sent! I’ll get back to you soon.</Alert>
                ) : null}
                {status.kind === "error" ? (
                  <Alert severity="error">{status.message}</Alert>
                ) : null}

                <Box component="form" onSubmit={onSubmit}>
                  <Stack spacing={2}>
                    <TextField
                      label="Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      fullWidth
                    />
                    <TextField
                      label="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      fullWidth
                      error={Boolean(email) && !isValidEmail(email)}
                      helperText={
                        Boolean(email) && !isValidEmail(email) ? "Enter a valid email." : " "
                      }
                    />
                    <TextField
                      label="Company / Brand (optional)"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      fullWidth
                    />

                    {/* Honeypot for spam bots */}
                    <TextField
                      label="Website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      autoComplete="off"
                      tabIndex={-1}
                      sx={{
                        position: "absolute",
                        left: -10000,
                        width: 1,
                        height: 1,
                        overflow: "hidden",
                        opacity: 0,
                      }}
                    />

                    <TextField
                      label="Message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      fullWidth
                      multiline
                      minRows={4}
                    />

                    <Button type="submit" variant="contained" disabled={!canSubmit}>
                      {submitting ? (
                        <Stack direction="row" spacing={1} alignItems="center">
                          <CircularProgress size={18} color="inherit" />
                          <span>Sending…</span>
                        </Stack>
                      ) : (
                        "Send message"
                      )}
                    </Button>
                  </Stack>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </SectionShell>
  );
}

