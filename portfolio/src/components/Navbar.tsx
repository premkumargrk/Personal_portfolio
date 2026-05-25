import { useContext, useEffect, useMemo, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import MenuIcon from "@mui/icons-material/Menu";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import Drawer from "@mui/material/Drawer";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";

import { portfolio, SectionId } from "../content/portfolio";
import { ColorModeContext } from "../theme/ColorModeProvider";

function scrollToSection(id: SectionId) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navbar() {
  const { mode, toggleMode } = useContext(ColorModeContext);
  const isMobile = useMediaQuery("(max-width:900px)");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [active, setActive] = useState<SectionId>("home");

  const ids = useMemo(() => portfolio.sections.map((s) => s.id), []);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
        const id = visible?.target?.id as SectionId | undefined;
        if (id) setActive(id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0.05, 0.12, 0.2] }
    );

    for (const el of elements) obs.observe(el);
    return () => obs.disconnect();
  }, [ids]);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backdropFilter: "blur(10px)",
        backgroundColor: "rgba(0,0,0,0)",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, sm: 72 } }}>
          <Stack direction="row" alignItems="center" spacing={1.5} sx={{ flex: 1 }}>
            {isMobile ? (
              <IconButton
                aria-label="Open menu"
                onClick={() => setDrawerOpen(true)}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
            ) : null}
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: 999,
                bgcolor: "primary.main",
              }}
            />
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
              {portfolio.person.name}
            </Typography>
          </Stack>

          {!isMobile ? (
            <Stack direction="row" spacing={0.75} alignItems="center">
              {portfolio.sections.map((s) => (
                <Button
                  key={s.id}
                  color={active === s.id ? "primary" : "inherit"}
                  onClick={() => scrollToSection(s.id)}
                  sx={{ fontWeight: 700 }}
                >
                  {s.label}
                </Button>
              ))}
            </Stack>
          ) : null}

          <IconButton aria-label="Toggle color mode" onClick={toggleMode} color="inherit">
            {mode === "dark" ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 280 } }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            {portfolio.person.name}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {portfolio.person.role}
          </Typography>
        </Box>
        <Divider />
        <List>
          {portfolio.sections.map((s) => (
            <ListItem key={s.id} disablePadding>
              <ListItemButton
                selected={active === s.id}
                onClick={() => {
                  setDrawerOpen(false);
                  scrollToSection(s.id);
                }}
              >
                <ListItemText primary={s.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}

