'use client';
import { useState, type ReactNode } from 'react';
import { Box, Container, Typography, Button, Grid, Card, Chip, Stack } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import Link from 'next/link';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import DirectionsBoatOutlinedIcon from '@mui/icons-material/DirectionsBoatOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import AddCircleOutlinedIcon from '@mui/icons-material/AddCircleOutlined';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;
const pulseGlow = keyframes`
  0%, 100% { opacity: 0.55; transform: scale(1); }
  50% { opacity: 0.9; transform: scale(1.08); }
`;

/* ---------- projects ---------- */
type Project = {
  title: string;
  category: string;
  desc: string;
  buildNote: string;
  points: string[];
  tags: string[];
  icon: ReactNode;
  gradient: string;
  liveUrl?: string;
};

const projects: Project[] = [
  {
    title: 'Alleppey Mermaid Houseboats',
    category: 'Travel & Booking',
    desc: 'A live booking platform for Alappuzha backwater houseboat cruises, presenting itinerary options, accommodation details, and inquiry flows clearly.',
    buildNote: 'Built with responsive layouts, clear package sections, and mobile-first inquiry access.',
    points: [
      'Structured cruise package & itinerary presentation',
      'Direct booking and inquiry workflow for guests',
      'Fast, mobile-friendly navigation for travellers',
    ],
    tags: ['Tourism', 'Booking', 'Next.js'],
    icon: <DirectionsBoatOutlinedIcon />,
    gradient: 'linear-gradient(135deg, #0A192F 0%, #0B4F6C 60%, #00B4D8 150%)',
    liveUrl: 'https://alleppeymermaidhouseboats.com/',
  },
  {
    title: 'Daffodils Inn',
    category: 'Hospitality',
    desc: 'A hospitality and homestay website highlighting room features, amenities, local surroundings, and direct guest contact details.',
    buildNote: 'Focused on clear room information, location guidance, and readable mobile layout.',
    points: [
      'Room showcase and stay amenity highlights',
      'Visitor contact and local area information',
      'Responsive layout across phones and desktops',
    ],
    tags: ['Hospitality', 'Homestay', 'Web App'],
    icon: <HomeOutlinedIcon />,
    gradient: 'linear-gradient(135deg, #0A192F 0%, #7A1F4B 60%, #F472B6 160%)',
    liveUrl: 'https://daffodils-inn.onrender.com/',
  },
  {
    title: 'Elegant Events',
    category: 'Event Management',
    desc: 'An event planning and management web application presenting celebration packages, event galleries, and consultation request options.',
    buildNote: 'Structured around service categories, visual presentation, and inquiry handling.',
    points: [
      'Event categories and service overview',
      'Consultation and event inquiry flow',
      'Clean component structure and transitions',
    ],
    tags: ['Events', 'Management', 'Web App'],
    icon: <EventAvailableOutlinedIcon />,
    gradient: 'linear-gradient(135deg, #0A192F 0%, #3B2A80 60%, #818CF8 160%)',
    liveUrl: 'https://event-management-lac-iota.vercel.app/',
  },
  {
    title: 'Personal Portfolio',
    category: 'Portfolio',
    desc: 'A full-stack developer portfolio documenting engineering background, technical stack, and deployed web projects.',
    buildNote: 'Organized for clear project walkthroughs, skills overview, and direct contact.',
    points: [
      'Technical background, stack, and project highlights',
      'Clean UI structure and fast page loading',
      'Direct links to live builds and contact options',
    ],
    tags: ['Portfolio', 'Developer', 'Full-Stack'],
    icon: <PersonOutlinedIcon />,
    gradient: 'linear-gradient(135deg, #0A192F 0%, #0F3057 55%, #F77F00 170%)',
    liveUrl: 'https://portfolio.akhilrameshk.vercel.app/',
  },
];

const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 6 }, maxWidth: 720, mx: 'auto' }}>
      <Typography
        variant="subtitle2"
        sx={{ color: 'warning.main', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, mb: 1.5 }}
      >
        {eyebrow}
      </Typography>
      <Typography
        variant="h3"
        component="h2"
        sx={{ fontWeight: 800, letterSpacing: '-0.02em', color: 'text.primary', fontSize: { xs: '1.9rem', md: '2.6rem' } }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography sx={{ mt: 2, color: 'text.secondary', fontSize: '1.05rem', lineHeight: 1.7 }}>{subtitle}</Typography>
      )}
    </Box>
  );
}

export default function PortfolioPage() {
  const [active, setActive] = useState('All');
  const visible = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      {/* --- PAGE HERO --- */}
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
              bgcolor: 'rgba(0, 180, 216, 0.15)',
              border: '1px solid rgba(0, 180, 216, 0.4)',
              color: '#38BDF8',
              fontSize: '0.875rem',
              fontWeight: 600,
            }}
          >
            <WhatshotIcon fontSize="small" sx={{ color: 'warning.main' }} />
            Agnik Tech Solutions Portfolio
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
            Web Builds We Have{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(90deg, #00B4D8 0%, #48CAE4 45%, #F77F00 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Brought to Life
            </Box>
          </Typography>

          <Typography sx={{ color: 'grey.200', maxWidth: 640, mx: 'auto', fontSize: '1.12rem', lineHeight: 1.75 }}>
            Explore live web applications across tourism, hospitality, events, and developer portfolios built by Agnik Tech Solutions.
          </Typography>
        </Container>
      </Box>

      {/* --- PROJECTS SECTION --- */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <SectionHeading
          eyebrow="Featured Builds"
          title="Live Web Applications &amp; Case Overviews"
          subtitle="Filter by category or open any live deployment to inspect how each project is structured."
        />

        {/* Filter chips */}
        <Stack direction="row" spacing={1.25} useFlexGap sx={{ flexWrap: 'wrap', justifyContent: 'center', mb: 6 }}>
          {categories.map((c) => {
            const selected = c === active;
            return (
              <Chip
                key={c}
                label={c}
                clickable
                onClick={() => setActive(c)}
                sx={{
                  px: 1,
                  py: 2.25,
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  color: selected ? '#0A192F' : '#F8FAFC',
                  bgcolor: selected ? '#38BDF8' : 'rgba(56, 189, 248, 0.18)',
                  border: '1px solid',
                  borderColor: selected ? '#38BDF8' : 'rgba(125, 211, 252, 0.45)',
                  '& .MuiChip-label': {
                    color: selected ? '#0A192F' : '#F8FAFC',
                  },
                  '&:hover': {
                    bgcolor: selected ? '#38BDF8' : 'rgba(56, 189, 248, 0.28)',
                  },
                }}
              />
            );
          })}
        </Stack>

        <Grid container spacing={3}>
          {visible.map((p) => (
            <Grid key={p.title} size={{ xs: 12, md: 6, lg: 4 }}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '22px',
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  overflow: 'hidden',
                  transition: 'all 0.35s ease',
                  '&:hover': { transform: 'translateY(-6px)', boxShadow: 6 },
                  '&:hover .proj-icon': { transform: 'scale(1.08) rotate(-3deg)' },
                }}
              >
                {/* Cover */}
                <Box
                  sx={{
                    position: 'relative',
                    height: 185,
                    background: p.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'common.white',
                    overflow: 'hidden',
                  }}
                >
                  <Chip
                    label={p.category}
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: 14,
                      left: 14,
                      fontWeight: 700,
                      color: '#FFFFFF',
                      bgcolor: 'rgba(10, 25, 47, 0.65)',
                      backdropFilter: 'blur(6px)',
                      border: '1px solid rgba(255,255,255,0.25)',
                      '& .MuiChip-label': { color: '#FFFFFF' },
                    }}
                  />
                  <Box
                    className="proj-icon"
                    sx={{
                      position: 'relative',
                      width: 86,
                      height: 86,
                      borderRadius: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'rgba(255,255,255,0.12)',
                      border: '1px solid rgba(255,255,255,0.25)',
                      backdropFilter: 'blur(8px)',
                      transition: 'transform 0.4s ease',
                      '& svg': { fontSize: 44 },
                    }}
                  >
                    {p.icon}
                  </Box>
                </Box>

                {/* Body */}
                <Box sx={{ p: 3.5, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', mb: 1 }}>
                    {p.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 1.5 }}>
                    {p.desc}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#F77F00', fontWeight: 700, display: 'block', mb: 2, lineHeight: 1.5 }}>
                    {p.buildNote}
                  </Typography>

                  <Stack spacing={1} sx={{ mb: 2.5 }}>
                    {p.points.map((pt) => (
                      <Box key={pt} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                        <CheckCircleIcon sx={{ fontSize: 18, color: '#38BDF8', mt: '3px', flexShrink: 0 }} />
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          {pt}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 3 }}>
                    {p.tags.map((t) => (
                      <Chip
                        key={t}
                        label={t}
                        size="small"
                        sx={{
                          fontWeight: 700,
                          color: '#7DD3FC',
                          bgcolor: 'rgba(56, 189, 248, 0.2)',
                          border: '1px solid rgba(125, 211, 252, 0.45)',
                          '& .MuiChip-label': {
                            color: '#7DD3FC',
                          },
                        }}
                      />
                    ))}
                  </Box>

                  {p.liveUrl && (
                    <Button
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      endIcon={<OpenInNewIcon />}
                      sx={{
                        mt: 'auto',
                        alignSelf: 'flex-start',
                        p: 0,
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        textTransform: 'none',
                        color: '#38BDF8',
                        '&:hover': {
                          color: '#7DD3FC',
                          bgcolor: 'transparent',
                        },
                      }}
                    >
                      View live site
                    </Button>
                  )}
                </Box>
              </Card>
            </Grid>
          ))}

          {/* "Your project next" card */}
          <Grid size={{ xs: 12, md: 6, lg: 4 }}>
            <Card
              sx={{
                height: '100%',
                minHeight: 380,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                p: 4,
                borderRadius: '22px',
                bgcolor: 'transparent',
                border: '2px dashed',
                borderColor: '#38BDF8',
                boxShadow: 'none',
                transition: 'all 0.35s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  borderColor: '#F77F00',
                  bgcolor: 'rgba(56, 189, 248, 0.06)',
                },
              }}
            >
              <AddCircleOutlinedIcon sx={{ fontSize: 54, color: '#F77F00', mb: 2 }} />
              <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', mb: 1 }}>
                Planning a New Build?
              </Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 3, maxWidth: 270 }}>
                Share your project requirements with Agnik Tech Solutions to discuss scope and timelines.
              </Typography>
              <Button
                component={Link}
                href="/contact"
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  px: 3.5,
                  py: 1.2,
                  fontWeight: 700,
                  borderRadius: '999px',
                  textTransform: 'none',
                  bgcolor: '#38BDF8',
                  color: '#0A192F',
                  boxShadow: 'none',
                  '&:hover': {
                    bgcolor: '#7DD3FC',
                  },
                }}
              >
                Start a Conversation
              </Button>
            </Card>
          </Grid>
        </Grid>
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
              Want to Build Something Similar?
            </Typography>
            <Typography sx={{ color: 'grey.200', maxWidth: 560, mx: 'auto', mb: 4, fontSize: '1.08rem', lineHeight: 1.7 }}>
              Reach out to Agnik Tech Solutions to talk through your web application or business website idea.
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