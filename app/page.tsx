'use client';
import { Box, Container, Typography, Button, Grid, Card, Stack, Chip } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import Link from 'next/link';
import HeroShowcase from './components/HeroShowcase';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LanguageIcon from '@mui/icons-material/Language';
import DesignServicesOutlinedIcon from '@mui/icons-material/DesignServicesOutlined';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import BusinessIcon from '@mui/icons-material/Business';
import StorefrontIcon from '@mui/icons-material/Storefront';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import SearchIcon from '@mui/icons-material/Search';
import SpeedIcon from '@mui/icons-material/Speed';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DirectionsBoatIcon from '@mui/icons-material/DirectionsBoat';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';

/* ---------- Animations ---------- */
const pulseGlow = keyframes`
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 0.85; transform: scale(1.06); }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

/* ---------- Data Constants ---------- */
const PILLARS = [
  {
    title: 'Custom Website Design',
    desc: 'Modern, mobile-first websites tailored for shops, companies, and service brands to turn visitors into customers.',
    icon: <DesignServicesOutlinedIcon sx={{ fontSize: 32 }} />,
    color: '#00B4D8',
  },
  {
    title: 'Built-In Google SEO',
    desc: 'Clean code structure, fast page speeds, meta tags, and schema setup so customers find your business on Google.',
    icon: <TrendingUpIcon sx={{ fontSize: 32 }} />,
    color: '#F77F00',
  },
  {
    title: 'Local & Global Reach',
    desc: 'Supporting businesses in Alappuzha, across Kerala & India, and international clients with reliable cloud hosting.',
    icon: <LanguageIcon sx={{ fontSize: 32 }} />,
    color: '#38BDF8',
  },
];

const SERVICES = [
  {
    title: 'Company & Corporate Websites',
    desc: 'Professional multi-page websites that showcase your company profile, services, portfolio, and direct inquiry forms.',
    icon: <BusinessIcon />,
  },
  {
    title: 'Shop & Showroom Websites',
    desc: 'Digital storefronts for local shops and retail outlets with product catalogs, offers, location maps, and WhatsApp ordering.',
    icon: <StorefrontIcon />,
  },
  {
    title: 'E-Commerce & Online Stores',
    desc: 'Complete online stores with cart, checkout, payment gateway integration, and easy admin product management.',
    icon: <ShoppingCartOutlinedIcon />,
  },
  {
    title: 'Booking & Service Portals',
    desc: 'Direct booking websites for houseboats, hotels, clinics, and event brands with instant WhatsApp and email alerts.',
    icon: <EventAvailableIcon />,
  },
  {
    title: 'SEO & Google Search Ranking',
    desc: 'On-page SEO, technical optimization, Google Search Console indexing, and Google Business Profile setup for steady traffic.',
    icon: <SearchIcon />,
  },
  {
    title: 'Redesign, Speed & Maintenance',
    desc: 'Upgrade outdated sites into fast, mobile-friendly Next.js websites with SSL security, domain setup, and ongoing support.',
    icon: <SpeedIcon />,
  },
];

const INDUSTRIES = [
  {
    title: 'Shops & Retail Stores',
    desc: 'Websites and product catalogs for textiles, electronics, opticals, bakeries, and local retail businesses.',
    icon: <StorefrontIcon sx={{ fontSize: 28, color: '#F77F00' }} />,
  },
  {
    title: 'Companies & Agencies',
    desc: 'High-trust corporate and service websites for businesses across Kerala, India, and international markets.',
    icon: <RocketLaunchIcon sx={{ fontSize: 28, color: '#00B4D8' }} />,
  },
  {
    title: 'Tourism, Hotels & Houseboats',
    desc: 'Direct inquiry and booking websites for Alappuzha houseboats, resorts, homestays, and travel operators.',
    icon: <DirectionsBoatIcon sx={{ fontSize: 28, color: '#00B4D8' }} />,
  },
  {
    title: 'Clinics, Schools & Institutions',
    desc: 'Informative websites, appointment flows, and community portals designed for effortless mobile browsing.',
    icon: <LocalHospitalIcon sx={{ fontSize: 28, color: '#F77F00' }} />,
  },
];

const STEPS = [
  { no: '01', title: 'Understand Your Business', desc: 'We discuss your shop or company goals, target customers, and required pages.' },
  { no: '02', title: 'Design & Content Structure', desc: 'Clean, mobile-responsive layout crafted around your brand identity and SEO keywords.' },
  { no: '03', title: 'Build & Optimize', desc: 'Fast Next.js development with WhatsApp integration, inquiry forms, and speed tuning.' },
  { no: '04', title: 'Launch & Google Indexing', desc: 'Domain & SSL connection, live deployment, and Google Search Console setup.' },
];

const REASONS = [
  'Complete website development with SEO foundations included from day one',
  'Serving local businesses in Alappuzha & Kerala as well as clients across India and worldwide',
  'Fast-loading, mobile-first designs that look sharp on every phone and desktop',
  'Full ownership of your domain, website code, and hosting with reliable post-launch support',
];

/* ---------- Reusable Components ---------- */

function SectionHeader({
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
    <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 }, maxWidth: 760, mx: 'auto', px: 1 }}>
      <Typography
        variant="subtitle2"
        sx={{
          color: 'warning.main',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: { xs: 2, md: 3 },
          mb: 1.5,
          fontSize: { xs: '0.75rem', md: '0.85rem' },
        }}
      >
        {eyebrow}
      </Typography>
      <Typography
        variant="h3"
        component="h2"
        sx={{
          fontWeight: 800,
          letterSpacing: '-0.02em',
          color: light ? 'white' : 'text.primary',
          fontSize: { xs: '1.75rem', sm: '2.2rem', md: '2.6rem' },
          lineHeight: 1.2,
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography
          sx={{
            mt: 2,
            color: light ? 'grey.400' : 'text.secondary',
            fontSize: { xs: '0.95rem', md: '1.05rem' },
            lineHeight: 1.7,
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
  color,
  isService = false,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  color?: string;
  isService?: boolean;
}) {
  return (
    <Card
      sx={{
        position: 'relative',
        height: '100%',
        p: { xs: 2.8, md: 3.5 },
        borderRadius: '20px',
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        overflow: 'hidden',
        boxShadow: '0 12px 32px rgba(10, 25, 47, 0.06)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        ...(isService && {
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
            transition: 'transform 0.35s ease',
          },
          '&:hover::before': { transform: 'scaleX(1)' },
          '&:hover .svc-icon': { bgcolor: 'primary.main', color: 'secondary.main', transform: 'scale(1.05)' },
        }),
        '&:hover': {
          transform: 'translateY(-6px)',
          borderColor: color || 'secondary.main',
          boxShadow: '0 20px 44px rgba(10, 25, 47, 0.12)',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
        <Box
          className={isService ? 'svc-icon' : ''}
          sx={{
            width: { xs: 48, md: 54 },
            height: { xs: 48, md: 54 },
            flexShrink: 0,
            borderRadius: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: color || 'secondary.main',
            bgcolor: color ? `${color}18` : 'rgba(0, 180, 216, 0.1)',
            transition: 'all 0.3s ease',
            '& svg': { fontSize: { xs: 24, md: 28 } },
          }}
        >
          {icon}
        </Box>
        <Typography
          variant={isService ? 'h6' : 'h5'}
          sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1.3, fontSize: { xs: '1.1rem', md: '1.25rem' } }}
        >
          {title}
        </Typography>
      </Box>
      <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, fontSize: '0.95rem' }}>
        {desc}
      </Typography>
    </Card>
  );
}

function StepCard({ no, title, desc }: { no: string; title: string; desc: string }) {
  return (
    <Box
      sx={{
        height: '100%',
        p: { xs: 3, md: 3.5 },
        borderRadius: '20px',
        bgcolor: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.1)',
        transition: 'all 0.3s ease',
        '&:hover': {
          bgcolor: 'rgba(255,255,255,0.08)',
          borderColor: 'rgba(247,127,0,0.65)',
          transform: 'translateY(-4px)',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
        <Typography
          sx={{
            fontSize: { xs: '1.9rem', md: '2.2rem' },
            fontWeight: 800,
            lineHeight: 1,
            flexShrink: 0,
            background: 'linear-gradient(90deg, #00B4D8, #F77F00)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {no}
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.3, color: 'white', fontSize: '1.1rem' }}>
          {title}
        </Typography>
      </Box>
      <Typography variant="body2" sx={{ color: 'grey.400', lineHeight: 1.7, fontSize: '0.95rem' }}>
        {desc}
      </Typography>
    </Box>
  );
}

/* ---------- Main Component ---------- */

export default function Home() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', bgcolor: 'background.default', overflowX: 'hidden' }}>
      {/* --- HERO SECTION --- */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          bgcolor: 'primary.main',
          color: 'white',
          pt: { xs: 8, sm: 10, md: 15 },
          pb: { xs: 16, sm: 18, md: 24 },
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
            maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 78%)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: -120,
            left: -120,
            width: { xs: 320, md: 480 },
            height: { xs: 320, md: 480 },
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,180,216,0.32), transparent 65%)',
            animation: `${pulseGlow} 7s ease-in-out infinite`,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: -160,
            right: -100,
            width: { xs: 360, md: 520 },
            height: { xs: 360, md: 520 },
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(247,127,0,0.25), transparent 65%)',
            animation: `${pulseGlow} 9s ease-in-out infinite`,
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Grid container spacing={{ xs: 5, md: 4 }} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Box sx={{ animation: `${fadeUp} 0.7s ease both`, textAlign: { xs: 'center', md: 'left' } }}>
                <Stack direction="row" spacing={1} sx={{ justifyContent: { xs: 'center', md: 'flex-start' }, mb: 2.5 }}>
                  <Chip
                    icon={<WhatshotIcon style={{ color: '#F77F00' }} />}
                    label="Website Development & SEO Studio • Alappuzha, Kerala • Worldwide"
                    sx={{
                      bgcolor: 'rgba(0, 180, 216, 0.12)',
                      border: '1px solid rgba(0, 180, 216, 0.35)',
                      color: 'secondary.main',
                      fontWeight: 600,
                      fontSize: { xs: '0.75rem', sm: '0.85rem' },
                      height: 'auto',
                      py: 0.6,
                      '& .MuiChip-label': { whiteSpace: 'normal', textAlign: 'center' },
                      backdropFilter: 'blur(6px)',
                    }}
                  />
                </Stack>

                <Typography
                  component="h1"
                  sx={{
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.15,
                    mb: 2.5,
                    fontSize: { xs: '2.1rem', sm: '2.9rem', md: '3.6rem' },
                  }}
                >
                  Custom Websites &amp; SEO That{' '}
                  <Box
                    component="span"
                    sx={{
                      background: 'linear-gradient(90deg, #00B4D8 0%, #48CAE4 45%, #F77F00 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Grow Your Business
                  </Box>
                </Typography>

                <Typography
                  sx={{
                    color: 'warning.main',
                    fontWeight: 700,
                    mb: 2.5,
                    letterSpacing: { xs: '0.06em', md: '0.1em' },
                    textTransform: 'uppercase',
                    fontSize: { xs: '0.8rem', sm: '0.9rem', md: '0.95rem' },
                  }}
                >
                  Websites for Shops &amp; Companies • Built-In SEO • Fast &amp; Mobile-Ready
                </Typography>

                <Typography
                  sx={{
                    mb: 4,
                    color: 'grey.300',
                    maxWidth: 590,
                    mx: { xs: 'auto', md: 0 },
                    fontSize: { xs: '1rem', md: '1.12rem' },
                    lineHeight: 1.75,
                  }}
                >
                  <strong>Agnik Tech Solutions</strong> designs and develops high-performing, SEO-ready websites for shops, showrooms, startups, and companies—serving local businesses in Alappuzha &amp; Kerala as well as clients across India and worldwide.
                </Typography>

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                  sx={{
                    justifyContent: { xs: 'center', md: 'flex-start' },
                    px: { xs: 2, sm: 0 },
                  }}
                >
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
                      fontSize: '1rem',
                      borderRadius: '999px',
                      textTransform: 'none',
                      color: 'primary.main',
                      boxShadow: '0 10px 30px rgba(0, 180, 216, 0.35)',
                      transition: 'all 0.3s ease',
                      '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 14px 36px rgba(0, 180, 216, 0.5)' },
                    }}
                  >
                    Get a Website Quote
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    component={Link}
                    href="/solutions"
                    startIcon={<GridViewOutlinedIcon />}
                    sx={{
                      px: 3.5,
                      py: 1.6,
                      fontWeight: 700,
                      fontSize: '1rem',
                      borderRadius: '999px',
                      textTransform: 'none',
                      color: 'white',
                      borderColor: 'rgba(255,255,255,0.45)',
                      transition: 'all 0.3s ease',
                      '&:hover': { borderColor: '#00B4D8', bgcolor: 'rgba(0, 180, 216, 0.14)', transform: 'translateY(-3px)' },
                    }}
                  >
                    Explore Website Solutions
                  </Button>
                </Stack>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }} sx={{ display: { xs: 'none', md: 'block' } }}>
              <HeroShowcase />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* --- PILLARS SECTION --- */}
      <Container maxWidth="lg" sx={{ mt: { xs: -9, md: -12 }, position: 'relative', zIndex: 3 }}>
        <Grid container spacing={{ xs: 2.5, md: 3 }}>
          {PILLARS.map((p) => (
            <Grid key={p.title} size={{ xs: 12, md: 4 }}>
              <FeatureCard icon={p.icon} title={p.title} desc={p.desc} color={p.color} />
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* --- SERVICES SECTION --- */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 11 } }}>
        <SectionHeader
          eyebrow="Website Development & SEO"
          title="Websites Built to Attract & Convert Customers"
          subtitle="Whether you run a local shop, a growing company, or an international brand, we build websites engineered for speed and Google search visibility."
        />
        <Grid container spacing={{ xs: 2.5, md: 3 }}>
          {SERVICES.map((s) => (
            <Grid key={s.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <FeatureCard icon={s.icon} title={s.title} desc={s.desc} isService />
            </Grid>
          ))}
        </Grid>
        <Box sx={{ textAlign: 'center', mt: 5 }}>
          <Button
            component={Link}
            href="/solutions"
            endIcon={<ArrowForwardIcon />}
            sx={{
              fontWeight: 700,
              textTransform: 'none',
              fontSize: '1.05rem',
              color: 'secondary.main',
              px: 3,
              py: 1,
              borderRadius: '999px',
              '&:hover': { bgcolor: 'rgba(0, 180, 216, 0.1)' },
            }}
          >
            View all website packages &amp; solutions
          </Button>
        </Box>
      </Container>

      {/* --- INDUSTRIES WE SERVE --- */}
      <Box
        sx={{
          bgcolor: 'background.paper',
          py: { xs: 8, md: 10 },
          borderTop: '1px solid',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <SectionHeader
            eyebrow="Who We Build For"
            title="Websites for Shops, Companies & Local Brands"
            subtitle="Tailored website designs that showcase your products, build trust, and bring inquiries directly to your phone."
          />
          <Grid container spacing={{ xs: 2.5, md: 3 }}>
            {INDUSTRIES.map((ind) => (
              <Grid key={ind.title} size={{ xs: 12, sm: 6, md: 3 }}>
                <Box
                  sx={{
                    height: '100%',
                    p: 3,
                    borderRadius: '18px',
                    bgcolor: 'background.default',
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: 'secondary.main',
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 28px rgba(10, 25, 47, 0.07)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '12px',
                      bgcolor: 'primary.main',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2,
                    }}
                  >
                    {ind.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, fontSize: '1.1rem', color: 'text.primary' }}>
                    {ind.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.65 }}>
                    {ind.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* --- PROCESS SECTION --- */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: { xs: 8, md: 11 }, position: 'relative', overflow: 'hidden' }}>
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
          <SectionHeader
            light
            eyebrow="How We Work"
            title="From Idea to Live SEO-Ready Website"
            subtitle="A straightforward 4-step process for local and international clients."
          />
          <Grid container spacing={{ xs: 2.5, md: 3 }}>
            {STEPS.map((step) => (
              <Grid key={step.no} size={{ xs: 12, sm: 6, md: 3 }}>
                <StepCard no={step.no} title={step.title} desc={step.desc} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* --- ABOUT / LOCAL & GLOBAL REACH SECTION --- */}
      <Box sx={{ bgcolor: 'background.paper', py: { xs: 8, md: 11 }, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant="subtitle2"
                sx={{ color: 'warning.main', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 2.5, mb: 1.5 }}
              >
                Alappuzha • Kerala • India • Worldwide
              </Typography>
              <Typography
                variant="h3"
                component="h2"
                sx={{ fontWeight: 800, mb: 2.5, letterSpacing: '-0.02em', fontSize: { xs: '1.75rem', md: '2.3rem' }, lineHeight: 1.25 }}
              >
                Your Website &amp; SEO Partner—Locally and Globally
              </Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 2, fontSize: '1rem' }}>
                Based in Alappuzha, Kerala, <strong>Agnik Tech</strong> builds custom business websites, shop catalogs, online stores, and booking portals for clients across Kerala, India, and international markets.
              </Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: '1rem' }}>
                Every website we deliver includes clean mobile responsiveness, fast page speeds, and essential technical SEO so your business stands out on Google—whether customers search nearby or worldwide.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  p: { xs: 3, md: 4 },
                  borderRadius: '24px',
                  bgcolor: 'primary.main',
                  color: 'white',
                  boxShadow: '0 20px 40px rgba(10, 25, 47, 0.15)',
                  border: '1px solid rgba(0, 180, 216, 0.25)',
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2.5, color: 'secondary.main', fontSize: { xs: '1.25rem', md: '1.5rem' } }}>
                  What Every Website Includes
                </Typography>
                <Box
                  component="ul"
                  sx={{
                    m: 0,
                    pl: 2.5,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.8,
                    color: 'grey.300',
                    fontSize: { xs: '0.95rem', md: '1.02rem' },
                  }}
                >
                  <li>
                    <strong>Modern Design &amp; Speed:</strong> Next.js &amp; React architecture built for fast mobile loading
                  </li>
                  <li>
                    <strong>SEO &amp; Google Indexing:</strong> Meta tags, JSON-LD schema, sitemap, and Search Console setup
                  </li>
                  <li>
                    <strong>Direct Customer Leads:</strong> One-tap WhatsApp chat, call buttons, and inquiry forms
                  </li>
                  <li>
                    <strong>Domain, SSL &amp; Hosting:</strong> Complete live setup with custom domain and secure HTTPS
                  </li>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* --- WHY CHOOSE US SECTION --- */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 11 } }}>
        <SectionHeader
          eyebrow="Why Agnik Tech"
          title="Reliable Websites Built for Real Business Growth"
        />
        <Grid container spacing={{ xs: 2.5, md: 3 }} sx={{ maxWidth: 940, mx: 'auto' }}>
          {REASONS.map((r) => (
            <Grid key={r} size={{ xs: 12, sm: 6 }}>
              <Box
                sx={{
                  height: '100%',
                  p: { xs: 2.8, md: 3.5 },
                  borderRadius: '18px',
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  display: 'flex',
                  gap: 2,
                  alignItems: 'flex-start',
                  transition: 'all 0.25s ease',
                  '&:hover': { borderColor: 'secondary.main', boxShadow: '0 10px 25px rgba(10, 25, 47, 0.06)' },
                }}
              >
                <CheckCircleIcon sx={{ color: 'secondary.main', mt: '2px', fontSize: 26, flexShrink: 0 }} />
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.7, fontSize: '1rem' }}>{r}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* --- FINAL CTA SECTION --- */}
      <Container maxWidth="lg" sx={{ pb: { xs: 9, md: 12 } }}>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center',
            color: 'white',
            px: { xs: 3, sm: 5, md: 8 },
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
              sx={{
                fontWeight: 800,
                mb: 2,
                letterSpacing: '-0.02em',
                fontSize: { xs: '1.75rem', sm: '2.2rem', md: '2.6rem' },
              }}
            >
              Need a Website for Your Shop or Company?
            </Typography>
            <Typography
              sx={{
                color: 'grey.300',
                maxWidth: 600,
                mx: 'auto',
                mb: 4,
                fontSize: { xs: '1rem', md: '1.1rem' },
                lineHeight: 1.7,
              }}
            >
              Connect with Agnik Tech Solutions today—whether you are in Alappuzha, anywhere in Kerala or India, or abroad—and get a clear plan for your website and SEO.
            </Typography>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              sx={{ justifyContent: 'center', alignItems: 'center' }}
            >
              <Button
                variant="contained"
                color="warning"
                size="large"
                component={Link}
                href="/contact"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  width: { xs: '100%', sm: 'auto' },
                  px: 4.5,
                  py: 1.6,
                  fontWeight: 700,
                  fontSize: '1rem',
                  borderRadius: '999px',
                  textTransform: 'none',
                  color: 'white',
                  boxShadow: '0 12px 30px rgba(247, 127, 0, 0.45)',
                  transition: 'all 0.3s ease',
                  '&:hover': { bgcolor: '#d96c00', transform: 'translateY(-3px)' },
                }}
              >
                Request a Free Consultation
              </Button>
              <Button
                variant="outlined"
                size="large"
                component="a"
                href="https://wa.me/919633134324?text=Hi%20Agnik%20Tech,%20I%20would%20like%20to%20discuss%20a%20website%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<WhatsAppIcon />}
                sx={{
                  width: { xs: '100%', sm: 'auto' },
                  px: 4,
                  py: 1.5,
                  fontWeight: 700,
                  fontSize: '1rem',
                  borderRadius: '999px',
                  textTransform: 'none',
                  color: 'white',
                  borderColor: 'rgba(255,255,255,0.4)',
                  '&:hover': { borderColor: '#25D366', bgcolor: 'rgba(37, 211, 102, 0.12)' },
                }}
              >
                Chat on WhatsApp
              </Button>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}