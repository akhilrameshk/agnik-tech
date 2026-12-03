'use client';
import { Box, Container, Typography, Button, Grid, Card, Chip, Stack } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import Link from 'next/link';
import Image from 'next/image';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import FlagOutlinedIcon from '@mui/icons-material/FlagOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';
import CodeIcon from '@mui/icons-material/Code';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;
const pulseGlow = keyframes`
  0%, 100% { opacity: 0.55; transform: scale(1); }
  50% { opacity: 0.9; transform: scale(1.08); }
`;
const floatY = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

/* ---------- content ---------- */
const values = [
  {
    title: 'Innovation',
    desc: 'We stay curious, adopt proven modern tools and look for smarter ways to solve real problems.',
    icon: <LightbulbOutlinedIcon />,
    color: '#F77F00',
  },
  {
    title: 'Craftsmanship',
    desc: 'Clean architecture, readable code and attention to detail in everything we ship.',
    icon: <WorkspacePremiumOutlinedIcon />,
    color: '#00B4D8',
  },
  {
    title: 'Security',
    desc: 'Protecting your users and data is a built-in part of every project, never an afterthought.',
    icon: <ShieldOutlinedIcon />,
    color: '#F77F00',
  },
  {
    title: 'Transparency',
    desc: 'Honest communication, clear timelines and no surprises from the first call to launch.',
    icon: <HandshakeOutlinedIcon />,
    color: '#00B4D8',
  },
];

const domains = ['Tourism & Booking', 'Hospitality & Events', 'EdTech & Training', 'Enterprise & Retail'];
const expertise = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Express',
  'NestJS',
  'MongoDB',
  'PostgreSQL',
  'Material-UI',
  'Vercel',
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
          color: (theme) =>
            light ? 'white' : theme.palette.mode === 'dark' ? '#F8FAFC' : 'primary.main',
          fontSize: { xs: '1.9rem', md: '2.6rem' },
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography sx={{ mt: 2, color: light ? 'grey.400' : 'text.secondary', fontSize: '1.05rem', lineHeight: 1.7 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

export default function AboutPage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      {/* ==========================================
          PAGE HERO
          ========================================== */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          bgcolor: 'primary.main',
          color: 'white',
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

        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2, animation: `${fadeUp} 0.8s ease both` }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              px: 2,
              py: 0.75,
              mb: 3,
              borderRadius: '50px',
              bgcolor: 'rgba(0, 180, 216, 0.12)',
              border: '1px solid rgba(0, 180, 216, 0.35)',
              color: '#38BDF8',
              fontSize: '0.875rem',
              fontWeight: 600,
            }}
          >
            <WhatshotIcon fontSize="small" sx={{ color: 'warning.main' }} />
            About Agnik Tech Solutions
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
            Engineering Driven by{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(90deg, #00B4D8 0%, #48CAE4 45%, #F77F00 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Passion and Purpose
            </Box>
          </Typography>

          <Typography sx={{ color: 'grey.300', maxWidth: 640, mx: 'auto', mb: 4.5, fontSize: '1.12rem', lineHeight: 1.75 }}>
            Agnik Tech Solutions, based in Alappuzha, Kerala, builds fast, maintainable web applications while sharing practical full-stack development training guides.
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
              Work With Us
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
                color: 'white',
                borderColor: 'rgba(255,255,255,0.35)',
                '&:hover': { borderColor: 'warning.main', bgcolor: 'rgba(247,127,0,0.08)' },
              }}
            >
              Read Training Blog
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* ==========================================
          OUR STORY
          ========================================== */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography
              variant="subtitle2"
              sx={{ color: 'warning.main', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, mb: 1.5 }}
            >
              Our Story
            </Typography>
            <Typography
              variant="h3"
              component="h2"
              sx={{
                fontWeight: 800,
                color: (theme) => (theme.palette.mode === 'dark' ? '#F8FAFC' : 'primary.main'),
                letterSpacing: '-0.02em',
                mb: 2.5,
                fontSize: { xs: '1.9rem', md: '2.5rem' },
              }}
            >
              Lighting the Way for Practical Software
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, mb: 2, fontSize: '1.05rem' }}>
              Our name draws inspiration from <strong>Agni</strong>—representing clarity, momentum, and purposeful creation. That mindset shapes how we approach both software builds and technical writing.
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, mb: 2, fontSize: '1.05rem' }}>
              At <strong>Agnik Tech Solutions</strong>, we develop web applications, booking platforms, and business portals with clean architecture and responsive interfaces. Alongside client work, we publish structured full-stack development lessons covering modern React, TypeScript, routing, forms, and APIs.
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, fontSize: '1.05rem' }}>
              Whether supporting a local business in Kerala or documenting step-by-step engineering patterns for learners, we focus on clarity, reliability, and long-term maintainability.
            </Typography>
          </Grid>

          {/* Logo showcase card */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ animation: `${floatY} 6s ease-in-out infinite` }}>
              <Box
                sx={{
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '28px',
                  p: { xs: 4, md: 5 },
                  color: 'white',
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #0A192F 0%, #0F3057 60%, #00B4D8 150%)',
                  boxShadow: '0 24px 55px rgba(10, 25, 47, 0.25)',
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: -90,
                    right: -70,
                    width: 280,
                    height: 280,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(247,127,0,0.4), transparent 65%)',
                  }}
                />
                <Box sx={{ position: 'relative' }}>
                  <Box sx={{ position: 'relative', width: '100%', height: 84, mb: 4 }}>
                    <Image
                      src="/agnik-logo-horizontal.svg"
                      alt="Agnik Tech Solutions"
                      fill
                      style={{ objectFit: 'contain' }}
                    />
                  </Box>
                  <Stack direction="row" spacing={1} useFlexGap sx={{ justifyContent: 'center', flexWrap: 'wrap' }}>
                    {['Innovate', 'Create', 'Secure'].map((w) => (
                      <Chip
                        key={w}
                        label={w}
                        sx={{
                          fontWeight: 700,
                          color: 'white',
                          bgcolor: 'rgba(255,255,255,0.12)',
                          border: '1px solid rgba(255,255,255,0.25)',
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* ==========================================
          MISSION & VISION
          ========================================== */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: { xs: 8, md: 12 }, position: 'relative', overflow: 'hidden' }}>
        <Box
          sx={{
            position: 'absolute',
            top: '-30%',
            left: '-10%',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,180,216,0.18), transparent 65%)',
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          <SectionHeading
            light
            eyebrow="Mission & Vision"
            title="Where We Are Going and Why"
            subtitle="Clear engineering standards guide every build and guide we share."
          />
          <Grid container spacing={3}>
            {[
              {
                title: 'Our Mission',
                desc: 'To build dependable, fast, and maintainable web applications while sharing clear, practical full-stack engineering guides that help developers and businesses grow.',
                icon: <FlagOutlinedIcon />,
                accent: '#00B4D8',
              },
              {
                title: 'Our Vision',
                desc: 'To be a trusted full-stack studio and learning resource known for clean code, transparent communication, and real-world software usefulness.',
                icon: <VisibilityOutlinedIcon />,
                accent: '#F77F00',
              },
            ].map((item) => (
              <Grid key={item.title} size={{ xs: 12, md: 6 }}>
                <Box
                  sx={{
                    height: '100%',
                    p: { xs: 3.5, md: 4.5 },
                    borderRadius: '24px',
                    bgcolor: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.08)', borderColor: item.accent, transform: 'translateY(-4px)' },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box
                      sx={{
                        width: 54,
                        height: 54,
                        flexShrink: 0,
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: item.accent,
                        bgcolor: `${item.accent}22`,
                        '& svg': { fontSize: 28 },
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: 'white' }}>
                      {item.title}
                    </Typography>
                  </Box>
                  <Typography sx={{ color: 'grey.300', lineHeight: 1.8, fontSize: '1.05rem' }}>{item.desc}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ==========================================
          VALUES
          ========================================== */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <SectionHeading
          eyebrow="Our Values"
          title="The Principles Behind Our Work"
          subtitle="These habits shape how we write code and collaborate."
        />
        <Grid container spacing={3}>
          {values.map((v) => (
            <Grid key={v.title} size={{ xs: 12, sm: 6, md: 3 }}>
              <Card
                sx={{
                  height: '100%',
                  p: 3.5,
                  borderRadius: '20px',
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  boxShadow: '0 14px 36px rgba(10, 25, 47, 0.06)',
                  transition: 'all 0.35s ease',
                  '&:hover': { transform: 'translateY(-6px)', borderColor: v.color },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75, mb: 2 }}>
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      flexShrink: 0,
                      borderRadius: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: v.color,
                      bgcolor: `${v.color}18`,
                      '& svg': { fontSize: 26 },
                    }}
                  >
                    {v.icon}
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                      color: (theme) => (theme.palette.mode === 'dark' ? '#F8FAFC' : 'primary.main'),
                    }}
                  >
                    {v.title}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                  {v.desc}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ==========================================
          EXPERTISE
          ========================================== */}
      <Box sx={{ bgcolor: 'rgba(0, 180, 216, 0.05)', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <SectionHeading
            eyebrow="Our Expertise"
            title="Modern Tools, Proven Practices"
            subtitle="Technologies and domains we work with across web applications and training guides."
          />
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Card
                sx={{
                  height: '100%',
                  p: { xs: 3.5, md: 4.5 },
                  borderRadius: '24px',
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  boxShadow: '0 16px 40px rgba(10, 25, 47, 0.07)',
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
                      color: (theme) => (theme.palette.mode === 'dark' ? '#38BDF8' : 'secondary.main'),
                      bgcolor: 'rgba(0, 180, 216, 0.12)',
                      '& svg': { fontSize: 28 },
                    }}
                  >
                    <CodeIcon />
                  </Box>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 800,
                      color: (theme) => (theme.palette.mode === 'dark' ? '#F8FAFC' : 'primary.main'),
                    }}
                  >
                    Technologies We Use
                  </Typography>
                </Box>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 3 }}>
                  A practical full-stack toolkit for modern frontends, backend APIs, databases, and cloud deployments.
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
                  {expertise.map((t) => (
                    <Chip
                      key={t}
                      label={t}
                      sx={{
                        fontWeight: 600,
                        color: (theme) => (theme.palette.mode === 'dark' ? '#E2E8F0' : 'primary.main'),
                        bgcolor: (theme) =>
                          theme.palette.mode === 'dark' ? 'rgba(56, 189, 248, 0.14)' : 'rgba(0, 180, 216, 0.1)',
                        border: '1px solid',
                        borderColor: (theme) =>
                          theme.palette.mode === 'dark' ? 'rgba(56, 189, 248, 0.32)' : 'rgba(0, 180, 216, 0.25)',
                        transition: 'all 0.25s ease',
                        '&:hover': {
                          bgcolor: (theme) => (theme.palette.mode === 'dark' ? '#38BDF8' : 'primary.main'),
                          color: (theme) => (theme.palette.mode === 'dark' ? '#0A192F' : 'white'),
                          transform: 'translateY(-2px)',
                        },
                      }}
                    />
                  ))}
                </Box>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
              <Card
                sx={{
                  height: '100%',
                  p: { xs: 3.5, md: 4.5 },
                  borderRadius: '24px',
                  color: 'white',
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #0A192F 0%, #0F3057 60%, #00B4D8 150%)',
                  boxShadow: '0 20px 50px rgba(10, 25, 47, 0.25)',
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: -90,
                    right: -70,
                    width: 260,
                    height: 260,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(247,127,0,0.4), transparent 65%)',
                  }}
                />
                <Box sx={{ position: 'relative' }}>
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
                        bgcolor: 'rgba(247, 127, 0, 0.15)',
                        '& svg': { fontSize: 28 },
                      }}
                    >
                      <BusinessCenterOutlinedIcon />
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: 'white' }}>
                      Domains &amp; Focus Areas
                    </Typography>
                  </Box>
                  <Typography sx={{ color: 'grey.300', lineHeight: 1.75, mb: 3 }}>
                    Practical experience across booking workflows, business websites, and technical learning content.
                  </Typography>
                  <Stack spacing={1.25}>
                    {domains.map((d) => (
                      <Box key={d} sx={{ display: 'flex', gap: 1.25, alignItems: 'center' }}>
                        <CheckCircleIcon sx={{ color: '#38BDF8', fontSize: 20, flexShrink: 0 }} />
                        <Typography sx={{ fontWeight: 600, color: 'white' }}>{d}</Typography>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ==========================================
          FINAL CTA
          ========================================== */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center',
            color: 'white',
            px: { xs: 3, md: 8 },
            py: { xs: 6, md: 9 },
            borderRadius: '28px',
            background: 'linear-gradient(135deg, #0A192F 0%, #0F3057 55%, #00B4D8 130%)',
            boxShadow: '0 24px 60px rgba(10, 25, 47, 0.3)',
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
              Let&apos;s Create Something Useful Together
            </Typography>
            <Typography sx={{ color: 'grey.300', maxWidth: 560, mx: 'auto', mb: 4, fontSize: '1.08rem', lineHeight: 1.7 }}>
              Connect with Agnik Tech Solutions to discuss a web project or explore our full-stack training resources.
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
                color: 'white',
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