'use client';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Chip,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import { keyframes } from '@mui/material/styles';
import Link from 'next/link';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import WebIcon from '@mui/icons-material/Web';
import CodeIcon from '@mui/icons-material/Code';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import SpeedIcon from '@mui/icons-material/Speed';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;
const pulseGlow = keyframes`
  0%, 100% { opacity: 0.55; transform: scale(1); }
  50% { opacity: 0.9; transform: scale(1.08); }
`;

/* ---------- content ---------- */
const services = [
  {
    no: '01',
    title: 'Custom Web Application Development',
    desc: 'Modern, high-speed web apps that load quickly, structure content cleanly for search engines, and adapt smoothly across mobile and desktop screens.',
    points: [
      'Next.js & React applications with clean semantic structure and SEO metadata',
      'Mobile-first responsive layouts with Material-UI',
      'Custom admin panels, business portals, and live dashboards',
    ],
    tags: ['Next.js', 'React', 'Mobile Responsive', 'SEO Ready'],
    icon: <WebIcon />,
  },
  {
    no: '02',
    title: 'Full-Stack & Backend Engineering',
    desc: 'Dependable server-side systems that power your product: clean APIs, structured databases, and predictable application logic.',
    points: [
      'Node.js, Express, and TypeScript backend architectures',
      'PostgreSQL and MongoDB data modeling',
      'Authentication, role permissions, and protected endpoints',
    ],
    tags: ['Node.js', 'Databases', 'Security', 'APIs'],
    icon: <CodeIcon />,
  },
  {
    no: '03',
    title: 'APIs & System Integrations',
    desc: 'Well-structured APIs and integrations that connect your web applications with payment gateways, messaging, and external services.',
    points: [
      'RESTful API endpoints with clear request/response contracts',
      'Webhook handling and third-party service integrations',
      'Payment gateway and notification workflows',
    ],
    tags: ['REST APIs', 'Integrations', 'Webhooks', 'Payments'],
    icon: <HubOutlinedIcon />,
  },
  {
    no: '04',
    title: 'Cloud & DevOps Deployment',
    desc: 'Streamlined deployments on Vercel and cloud infrastructure so updates roll out reliably with custom domains and SSL.',
    points: [
      'Vercel and cloud hosting setup with custom domain DNS',
      'Environment configuration and automated build pipelines',
      'Uptime visibility and routine backup practices',
    ],
    tags: ['Vercel CDN', 'Cloud Hosting', 'DNS & SSL', 'CI/CD'],
    icon: <CloudQueueIcon />,
  },
  {
    no: '05',
    title: 'Performance & Speed Optimization',
    desc: 'We audit and refine existing applications to improve page responsiveness, asset delivery, and overall user experience.',
    points: [
      'Image optimization and caching strategies',
      'Database query and rendering refinements',
      'Core Web Vitals improvements for smoother browsing',
    ],
    tags: ['Fast Loading', 'Caching', 'Core Web Vitals', 'Performance'],
    icon: <SpeedIcon />,
  },
  {
    no: '06',
    title: 'Ongoing Maintenance & Support',
    desc: 'After launch, we help keep your web application maintained, updated, and ready for new features as your needs grow.',
    points: [
      'Bug fixes, dependency updates, and routine maintenance',
      'Security patches and health checks',
      'Iterative feature improvements over time',
    ],
    tags: ['Support', 'Security Updates', 'Maintenance', 'Enhancements'],
    icon: <SupportAgentOutlinedIcon />,
  },
];

const included = [
  { title: 'Clean, Reviewed Code', desc: 'Readable, maintainable code structured for long-term updates.', icon: <TaskAltOutlinedIcon /> },
  { title: 'Testing & QA', desc: 'Cross-device checks to catch issues before users do.', icon: <BugReportOutlinedIcon /> },
  { title: 'Clear Handoff Notes', desc: 'Practical documentation so you can manage your project smoothly.', icon: <MenuBookOutlinedIcon /> },
  { title: 'Security by Default', desc: 'Input handling, safe auth flows, and protected routes.', icon: <ShieldOutlinedIcon /> },
];

const faqs = [
  {
    q: 'How do we get started with a project at Agnik Tech Solutions?',
    a: 'Reach out through our contact page with what you want to build or improve. We review your requirements, clarify scope and timeline, and share a clear next step.',
  },
  {
    q: 'What technologies does Agnik Tech Solutions work with?',
    a: 'We primarily build with Next.js, React, TypeScript, Node.js, Express, MongoDB, PostgreSQL, and Material-UI, deployed on platforms like Vercel.',
  },
  {
    q: 'Can you update or improve an existing website?',
    a: 'Yes. We can review an existing codebase, fix layout or performance issues, add new features, or refine search and mobile usability.',
  },
  {
    q: 'Will I have ownership of my project assets?',
    a: 'Yes. You retain ownership of your business content, domain, and agreed project deliverables upon completion.',
  },
  {
    q: 'Do you also share technical learning resources?',
    a: 'Yes. Alongside client work, we publish our Full-Stack Development Training series on the blog covering React, TypeScript, routing, forms, and full-stack integration.',
  },
];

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
        sx={{ color: 'warning.main', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, mb: 1.5 }}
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

export default function ServicesPage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', bgcolor: 'background.default', color: 'text.primary' }}>
      {/* --- HERO SECTION --- */}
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
            right: -100,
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
            left: -90,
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
              Agnik Tech Solutions Services
            </Box>

            <Typography
              component="h1"
              sx={{
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.12,
                mb: 2.5,
                fontSize: { xs: '2.3rem', sm: '3rem', md: '3.6rem' },
                color: 'common.white',
              }}
            >
              Full-Stack Engineering,{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(90deg, #00B4D8 0%, #48CAE4 45%, #F77F00 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Idea to Launch
              </Box>
            </Typography>

            <Typography sx={{ color: 'grey.200', maxWidth: 640, mx: 'auto', mb: 4.5, fontSize: '1.12rem', lineHeight: 1.75 }}>
              Web applications, backend APIs, cloud deployments, and ongoing maintenance built by Agnik Tech Solutions.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center' }}>
              <Button
                variant="contained"
                color="warning"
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
                  color: 'common.white',
                  boxShadow: '0 10px 30px rgba(247, 127, 0, 0.35)',
                  transition: 'all 0.3s ease',
                  '&:hover': { transform: 'translateY(-3px)' },
                }}
              >
                Get in Touch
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
                  fontWeight: 700,
                  borderRadius: '999px',
                  textTransform: 'none',
                  color: 'common.white',
                  borderColor: 'rgba(255,255,255,0.4)',
                  '&:hover': { borderColor: 'secondary.main', bgcolor: 'rgba(0, 180, 216, 0.12)' },
                }}
              >
                Explore Training Blog
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* --- SERVICES LIST --- */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <SectionHeading
          eyebrow="What We Offer"
          title="Services Built for Practical Growth"
          subtitle="Structured engineering across frontend interfaces, backend systems, and deployment."
        />

        <Stack spacing={{ xs: 6, md: 8 }}>
          {services.map((s) => (
            <Grid
              key={s.title}
              container
              spacing={{ xs: 3, md: 6 }}
              sx={{ alignItems: 'center' }}
            >
              <Grid size={{ xs: 12, md: 5 }}>
                <Box
                  sx={{
                    position: 'relative',
                    height: { xs: 200, md: 260 },
                    borderRadius: '24px',
                    overflow: 'hidden',
                    color: 'common.white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(135deg, #0A192F 0%, #172a45 60%, #00B4D8 150%)',
                    boxShadow: '0 18px 40px rgba(10, 25, 47, 0.18)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <Typography
                    sx={{
                      position: 'absolute',
                      top: 16,
                      left: 22,
                      fontSize: '3.5rem',
                      fontWeight: 800,
                      lineHeight: 1,
                      color: 'rgba(255,255,255,0.12)',
                    }}
                  >
                    {s.no}
                  </Typography>
                  <Box
                    sx={{
                      position: 'relative',
                      width: 100,
                      height: 100,
                      borderRadius: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      backdropFilter: 'blur(8px)',
                      color: 'secondary.light',
                      '& svg': { fontSize: 50 },
                    }}
                  >
                    {s.icon}
                  </Box>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, md: 7 }}>
                <Typography
                  variant="h4"
                  component="h3"
                  sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '-0.01em', mb: 1.5, fontSize: { xs: '1.55rem', md: '1.95rem' } }}
                >
                  {s.title}
                </Typography>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 2.5, fontSize: '1.02rem' }}>
                  {s.desc}
                </Typography>
                <Stack spacing={1.25} sx={{ mb: 2.5 }}>
                  {s.points.map((p) => (
                    <Box key={p} sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
                      <CheckCircleIcon sx={{ color: 'secondary.main', fontSize: 20, mt: '3px', flexShrink: 0 }} />
                      <Typography sx={{ color: 'text.primary', fontSize: '0.98rem' }}>{p}</Typography>
                    </Box>
                  ))}
                </Stack>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {s.tags.map((t) => (
                    <Chip
                      key={t}
                      label={t}
                      size="small"
                      sx={{
                        fontWeight: 600,
                        color: (theme) => (theme.palette.mode === 'dark' ? 'secondary.light' : '#01579B'),
                        bgcolor: (theme) =>
                          theme.palette.mode === 'dark' ? 'rgba(0, 180, 216, 0.14)' : 'rgba(0, 180, 216, 0.12)',
                        border: '1px solid',
                        borderColor: (theme) =>
                          theme.palette.mode === 'dark' ? 'rgba(0, 180, 216, 0.35)' : 'rgba(2, 119, 189, 0.25)',
                      }}
                    />
                  ))}
                </Box>
              </Grid>
            </Grid>
          ))}
        </Stack>
      </Container>

      {/* --- WHAT'S INCLUDED --- */}
      <Box
        sx={{
          bgcolor: 'background.paper',
          color: 'text.primary',
          py: { xs: 8, md: 11 },
          borderTop: '1px solid',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <SectionHeading
            eyebrow="Included in Every Project"
            title="Quality Standards Built In"
            subtitle="Practical engineering habits applied across builds."
          />
          <Grid container spacing={3}>
            {included.map((item) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.title}>
                <Box
                  sx={{
                    height: '100%',
                    p: 3.5,
                    borderRadius: '18px',
                    bgcolor: 'background.default',
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'all 0.3s ease',
                    '&:hover': { borderColor: 'warning.main', transform: 'translateY(-4px)' },
                  }}
                >
                  <Box sx={{ color: 'warning.main', mb: 2, '& svg': { fontSize: 38 } }}>{item.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                    {item.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* --- FAQ --- */}
      <Container maxWidth="md" sx={{ py: { xs: 8, md: 12 } }}>
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
        <Stack spacing={2}>
          {faqs.map((f) => (
            <Accordion
              key={f.q}
              disableGutters
              elevation={0}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '16px !important',
                bgcolor: 'background.paper',
                overflow: 'hidden',
                '&::before': { display: 'none' },
                '&.Mui-expanded': { borderColor: 'secondary.main', boxShadow: '0 10px 24px rgba(10, 25, 47, 0.08)' },
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'secondary.main' }} />} sx={{ px: 3, py: 0.5 }}>
                <Typography sx={{ fontWeight: 700, color: 'text.primary' }}>{f.q}</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 3, pb: 3 }}>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>{f.a}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Stack>
      </Container>

      {/* --- FINAL CTA --- */}
      <Container maxWidth="lg" sx={{ pb: { xs: 9, md: 12 } }}>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center',
            color: 'common.white',
            px: { xs: 3, md: 8 },
            py: { xs: 6, md: 9 },
            borderRadius: '28px',
            background: 'linear-gradient(135deg, #0A192F 0%, #172a45 55%, #00B4D8 130%)',
            boxShadow: '0 24px 60px rgba(10, 25, 47, 0.25)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <Box sx={{ position: 'relative' }}>
            <Typography
              variant="h3"
              component="h2"
              sx={{ fontWeight: 800, mb: 2, letterSpacing: '-0.02em', fontSize: { xs: '1.8rem', md: '2.5rem' }, color: 'common.white' }}
            >
              Ready to Discuss Your Next Project?
            </Typography>
            <Typography sx={{ color: 'grey.200', maxWidth: 560, mx: 'auto', mb: 4, fontSize: '1.08rem', lineHeight: 1.7 }}>
              Share what you are building with Agnik Tech Solutions and explore practical next steps.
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
  );
}