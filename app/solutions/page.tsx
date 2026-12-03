'use client';
import { Box, Container, Typography, Button, Grid, Card, Chip, Stack } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import Link from 'next/link';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import QueryStatsOutlinedIcon from '@mui/icons-material/QueryStatsOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import AutorenewOutlinedIcon from '@mui/icons-material/AutorenewOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import SportsEsportsOutlinedIcon from '@mui/icons-material/SportsEsportsOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';
import AssignmentTurnedInOutlinedIcon from '@mui/icons-material/AssignmentTurnedInOutlined';
import DashboardCustomizeOutlinedIcon from '@mui/icons-material/DashboardCustomizeOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;
const pulseGlow = keyframes`
  0%, 100% { opacity: 0.55; transform: scale(1); }
  50% { opacity: 0.9; transform: scale(1.08); }
`;

/* ---------- content ---------- */
const solutions = [
  {
    title: 'Custom Business Software',
    desc: 'Portals, internal tools, and workflow systems built around how your team actually operates.',
    useCase: 'Example: Booking & operations portals for houseboats, clinics, and service teams.',
    points: ['Role-based access & approvals', 'Workflow automation', 'Integrations with existing tools'],
    icon: <DashboardCustomizeOutlinedIcon />,
  },
  {
    title: 'Enterprise Analytics & Dashboards',
    desc: 'Turn scattered operational data into clear dashboards and reports that teams can review quickly.',
    useCase: 'Example: Live sales, inventory, and activity summaries for multi-branch teams.',
    points: ['Interactive charts & KPIs', 'Data aggregation & filtering', 'Exportable reports'],
    icon: <QueryStatsOutlinedIcon />,
  },
  {
    title: 'E-commerce & Marketplaces',
    desc: 'Fast, structured storefronts and catalog platforms designed for smooth browsing and checkout.',
    useCase: 'Example: Product catalogs, WhatsApp inquiry flows, and online order management.',
    points: ['Catalogue, cart & checkout', 'Payment gateway integration', 'Admin & order dashboards'],
    icon: <StorefrontOutlinedIcon />,
  },
  {
    title: 'SaaS Product Development',
    desc: 'From early MVP to multi-tenant web applications, built for steady iteration and growth.',
    useCase: 'Example: Subscription portals, member directories, and cloud-hosted web apps.',
    points: ['Multi-tenant architecture', 'Subscription & billing flows', 'Scalable cloud setup'],
    icon: <RocketLaunchOutlinedIcon />,
  },
  {
    title: 'Legacy Modernization',
    desc: 'Move older web codebases or manual spreadsheets to modern React, Next.js, and structured databases.',
    useCase: 'Example: Refactoring legacy pages into faster, mobile-friendly components.',
    points: ['Gradual, low-risk migration', 'Performance & UI improvements', 'Cleaner, documented code'],
    icon: <AutorenewOutlinedIcon />,
  },
  {
    title: 'Security & Access Management',
    desc: 'Protect user accounts and endpoints with structured authentication, authorization, and safe deployments.',
    useCase: 'Example: Protected admin panels and validated API routes.',
    points: ['Secure auth & session handling', 'API protection & validation', 'Safe CI/CD workflows'],
    icon: <AdminPanelSettingsOutlinedIcon />,
  },
];

const industries = [
  { title: 'EdTech & Learning', desc: 'Course portals, assessments, and training resources.', icon: <SchoolOutlinedIcon /> },
  { title: 'Fintech & Billing', desc: 'Payment integrations, expense tracking, and billing flows.', icon: <AccountBalanceWalletOutlinedIcon /> },
  { title: 'Tourism & Events', desc: 'Booking portals, event galleries, and interactive web apps.', icon: <SportsEsportsOutlinedIcon /> },
  { title: 'Enterprise & Teams', desc: 'Dashboards, portals, and internal business tools.', icon: <QueryStatsOutlinedIcon /> },
];

const models = [
  {
    title: 'Fixed-Scope Project',
    desc: 'A clearly defined build with agreed features, milestones, and delivery plan.',
    best: 'Best for well-defined builds',
    icon: <AssignmentTurnedInOutlinedIcon />,
  },
  {
    title: 'Dedicated Engineering',
    desc: 'Ongoing development support that adapts to evolving product requirements.',
    best: 'Best for evolving roadmaps',
    icon: <GroupsOutlinedIcon />,
  },
  {
    title: 'Product Partnership',
    desc: 'Collaborating from initial concept and MVP through launch and iteration.',
    best: 'Best for startups & new products',
    icon: <HandshakeOutlinedIcon />,
  },
];

const stackFor = ['React', 'Next.js', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'TypeScript', 'Material-UI', 'Vercel'];

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 }, maxWidth: 720, mx: 'auto' }}>
      <Typography
        variant="subtitle2"
        sx={{ color: light ? 'warning.light' : 'warning.main', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, mb: 1.5 }}
      >
        {eyebrow}
      </Typography>
      <Typography
        variant="h3"
        component="h2"
        sx={{
          fontWeight: 800,
          letterSpacing: '-0.02em',
          color: light ? 'common.white' : 'text.primary',
          fontSize: { xs: '1.9rem', md: '2.6rem' },
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography sx={{ mt: 2, color: light ? 'grey.300' : 'text.secondary', fontSize: '1.05rem', lineHeight: 1.7 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

export default function SolutionsPage() {
  return (
    <Box component="main" sx={{ display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      {/* PAGE HERO */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          bgcolor: 'primary.main',
          color: 'common.white',
          pt: { xs: 10, md: 14 },
          pb: { xs: 11, md: 15 },
          textAlign: 'center',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: -140,
            left: -100,
            width: 460,
            height: 460,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,180,216,0.35), transparent 65%)',
            animation: `${pulseGlow} 7s ease-in-out infinite`,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: -170,
            right: -90,
            width: 480,
            height: 480,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(247,127,0,0.28), transparent 65%)',
            animation: `${pulseGlow} 9s ease-in-out infinite`,
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, animation: `${fadeUp} 0.8s ease both` }}>
          <Box sx={{ maxWidth: 760, mx: 'auto' }}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                py: 0.75,
                mb: 3,
                borderRadius: '50px',
                bgcolor: 'rgba(0, 180, 216, 0.15)',
                border: '1px solid rgba(0, 180, 216, 0.4)',
                color: 'secondary.light',
                fontSize: '0.875rem',
                fontWeight: 600,
              }}
            >
              <WhatshotIcon fontSize="small" sx={{ color: 'warning.main' }} />
              Agnik Tech Solutions
            </Box>

            <Typography
              component="h1"
              sx={{
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.12,
                mb: 2.5,
                fontSize: { xs: '2.3rem', sm: '3rem', md: '3.6rem' },
              }}
            >
              Solutions Engineered for{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(90deg, #00B4D8 0%, #48CAE4 45%, #F77F00 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Real Business Goals
              </Box>
            </Typography>

            <Typography sx={{ color: 'grey.200', maxWidth: 640, mx: 'auto', mb: 4.5, fontSize: '1.12rem', lineHeight: 1.75 }}>
              Agnik Tech Solutions pairs practical full-stack software engineering with hands-on technical guides to help teams build reliable web products.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center' }}>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                component={Link}
                href="/contact"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  px: 4,
                  py: 1.6,
                  fontWeight: 700,
                  borderRadius: '999px',
                  textTransform: 'none',
                  color: 'primary.main',
                  boxShadow: '0 10px 30px rgba(0, 180, 216, 0.35)',
                  transition: 'all 0.3s ease',
                  '&:hover': { transform: 'translateY(-3px)' },
                }}
              >
                Discuss Your Idea
              </Button>
              <Button
                variant="outlined"
                size="large"
                component={Link}
                href="/blog"
                startIcon={<MenuBookOutlinedIcon />}
                sx={{
                  px: 3.5,
                  py: 1.6,
                  fontWeight: 600,
                  borderRadius: '999px',
                  textTransform: 'none',
                  color: 'common.white',
                  borderColor: 'rgba(255,255,255,0.4)',
                  '&:hover': { borderColor: 'warning.main', bgcolor: 'rgba(247,127,0,0.1)' },
                }}
              >
                Read Training Guides
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* SOLUTIONS GRID */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <SectionHeading
            eyebrow="What We Build"
            title="End-to-End Solutions for Every Stage"
            subtitle="Pick the approach that fits your workflow, or combine capabilities across frontend, backend, and cloud."
          />

          <Grid container spacing={3}>
            {solutions.map((s) => (
              <Grid key={s.title} size={{ xs: 12, md: 6, lg: 4 }}>
                <Card
                  sx={{
                    position: 'relative',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    p: 3.5,
                    borderRadius: '20px',
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                    overflow: 'hidden',
                    transition: 'all 0.35s ease',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: 4,
                      background: 'linear-gradient(90deg, #00B4D8, #F77F00)',
                      transform: 'scaleX(0)',
                      transformOrigin: 'left',
                      transition: 'transform 0.4s ease',
                    },
                    '&:hover': { transform: 'translateY(-6px)', boxShadow: 6 },
                    '&:hover::before': { transform: 'scaleX(1)' },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        flexShrink: 0,
                        borderRadius: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'secondary.main',
                        bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'rgba(0, 180, 216, 0.2)' : 'rgba(0, 180, 216, 0.1)'),
                        '& svg': { fontSize: 30 },
                      }}
                    >
                      {s.icon}
                    </Box>
                    <Typography variant="h6" component="h3" sx={{ fontWeight: 700, color: 'text.primary' }}>
                      {s.title}
                    </Typography>
                  </Box>

                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 1.5 }}>
                    {s.desc}
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'warning.main', fontWeight: 600, display: 'block', mb: 2, lineHeight: 1.5 }}>
                    {s.useCase}
                  </Typography>

                  <Stack spacing={1} sx={{ mb: 3 }}>
                    {s.points.map((p) => (
                      <Box key={p} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                        <CheckCircleIcon sx={{ fontSize: 18, color: 'secondary.main', mt: '3px', flexShrink: 0 }} />
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          {p}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>

                  <Button
                    component={Link}
                    href="/contact"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      mt: 'auto',
                      alignSelf: 'flex-start',
                      p: 0,
                      fontWeight: 700,
                      textTransform: 'none',
                      color: (theme) => (theme.palette.mode === 'dark' ? 'secondary.light' : 'primary.main'),
                    }}
                  >
                    Discuss this solution
                  </Button>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* INDUSTRIES */}
      <Box component="section" sx={{ bgcolor: 'primary.main', color: 'common.white', py: { xs: 8, md: 12 }, position: 'relative', overflow: 'hidden' }}>
        <Box
          sx={{
            position: 'absolute',
            top: '-30%',
            right: '-10%',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,180,216,0.18), transparent 65%)',
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          <SectionHeading
            light
            eyebrow="Industries"
            title="Built for Practical Domains"
            subtitle="Tailored around real workflows across education, commerce, tourism, and business teams."
          />
          <Grid container spacing={3}>
            {industries.map((i) => (
              <Grid key={i.title} size={{ xs: 12, sm: 6, md: 3 }}>
                <Box
                  sx={{
                    height: '100%',
                    p: 3.5,
                    borderRadius: '18px',
                    bgcolor: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.08)', borderColor: 'rgba(247,127,0,0.6)', transform: 'translateY(-4px)' },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                    <Box sx={{ color: 'warning.main', display: 'flex', alignItems: 'center', '& svg': { fontSize: 32 } }}>
                      {i.icon}
                    </Box>
                    <Typography variant="h6" component="h3" sx={{ fontWeight: 700, color: 'common.white' }}>
                      {i.title}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ color: 'grey.300', lineHeight: 1.7 }}>
                    {i.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ENGAGEMENT MODELS */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <SectionHeading
            eyebrow="Ways to Work Together"
            title="Flexible Engagement Models"
            subtitle="Choose the setup that matches your project scope, timeline, and collaboration style."
          />
          <Grid container spacing={3}>
            {models.map((m) => (
              <Grid key={m.title} size={{ xs: 12, md: 4 }}>
                <Card
                  sx={{
                    height: '100%',
                    p: 4,
                    borderRadius: '20px',
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                    boxShadow: 2,
                    transition: 'all 0.35s ease',
                    '&:hover': { transform: 'translateY(-6px)', borderColor: 'warning.main' },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        flexShrink: 0,
                        borderRadius: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'warning.main',
                        bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'rgba(247, 127, 0, 0.2)' : 'rgba(247, 127, 0, 0.1)'),
                        '& svg': { fontSize: 28 },
                      }}
                    >
                      {m.icon}
                    </Box>
                    <Typography variant="h6" component="h3" sx={{ fontWeight: 800, color: 'text.primary' }}>
                      {m.title}
                    </Typography>
                  </Box>
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 2 }}>{m.desc}</Typography>
                  <Chip
                    label={m.best}
                    size="small"
                    sx={{
                      fontWeight: 600,
                      color: (theme) => (theme.palette.mode === 'dark' ? 'secondary.light' : 'primary.main'),
                      bgcolor: 'rgba(0, 180, 216, 0.14)',
                    }}
                  />
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Tech stack strip */}
          <Box sx={{ mt: 7, textAlign: 'center' }}>
            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', mb: 2 }}>
              Powered by modern technology
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25, justifyContent: 'center' }}>
              {stackFor.map((t) => (
                <Chip
                  key={t}
                  label={t}
                  sx={{
                    fontWeight: 600,
                    color: 'text.primary',
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                />
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* FINAL CTA */}
      <Box component="section" sx={{ pb: { xs: 9, md: 12 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              position: 'relative',
              overflow: 'hidden',
              textAlign: 'center',
              color: 'common.white',
              px: { xs: 3, md: 8 },
              py: { xs: 6, md: 9 },
              borderRadius: '28px',
              background: 'linear-gradient(135deg, #0A192F 0%, #0F3057 55%, #00B4D8 130%)',
              boxShadow: 6,
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                bottom: -140,
                right: -80,
                width: 420,
                height: 420,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(247,127,0,0.4), transparent 65%)',
              }}
            />
            <Box sx={{ position: 'relative' }}>
              <Typography
                variant="h3"
                component="h2"
                sx={{ fontWeight: 800, mb: 2, letterSpacing: '-0.02em', fontSize: { xs: '1.8rem', md: '2.5rem' } }}
              >
                Not Sure Which Solution Fits?
              </Typography>
              <Typography sx={{ color: 'grey.200', maxWidth: 560, mx: 'auto', mb: 4, fontSize: '1.08rem', lineHeight: 1.7 }}>
                Share what you are building with Agnik Tech Solutions and explore a clear, practical approach.
              </Typography>
              <Button
                variant="contained"
                color="warning"
                size="large"
                component={Link}
                href="/contact"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  px: 5,
                  py: 1.6,
                  fontWeight: 700,
                  borderRadius: '999px',
                  textTransform: 'none',
                  color: 'common.white',
                  boxShadow: '0 12px 30px rgba(247, 127, 0, 0.45)',
                  transition: 'all 0.3s ease',
                  '&:hover': { bgcolor: '#d96c00', transform: 'translateY(-3px)' },
                }}
              >
                Let&apos;s Talk
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}