import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Stack,
  Typography,
} from '@mui/material';
import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Tech & Engineering Blog | Agnik Tech',
  description:
    'Practical articles, code snippets, and engineering guides on Next.js, JavaScript, TypeScript, and full-stack development from Agnik Tech.',
};

const CATEGORIES = [
  'All',
  'Next.js',
  'JavaScript',
  'Java',
  'AI & ML',
  'Cloud & DevOps',
  'Latest Tech',
];

interface BlogPageProps {
  searchParams: Promise<{ category?: string }>;
}

interface BlogPostItem {
  _id: unknown;
  slug: string;
  title: string;
  excerpt?: string;
  category?: string;
  coverImage?: string;
  createdAt?: Date | string;
}

export default async function PublicBlogPage({ searchParams }: BlogPageProps) {
  const { category } = await searchParams;
  const selectedCategory =
    category && CATEGORIES.includes(category) ? category : 'All';

  let posts: BlogPostItem[] = [];

  try {
    await connectDB();

    const filter: Record<string, unknown> = { published: true };
    if (selectedCategory !== 'All') {
      filter.category = selectedCategory;
    }

    posts = (await Blog.find(filter).sort({ createdAt: -1 }).lean()) as BlogPostItem[];
  } catch (error) {
    console.error('Failed to load blog posts:', error);
    posts = [];
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        color: 'text.primary',
        py: { xs: 6, md: 9 },
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: 5 }}>
          <Typography
            variant="overline"
            sx={{ color: 'warning.main', fontWeight: 700, letterSpacing: 1.5 }}
          >
            AGNIK TECH JOURNAL
          </Typography>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              mt: 0.5,
              mb: 1.5,
              fontWeight: 800,
              color: 'text.primary',
              fontSize: { xs: '2rem', md: '2.75rem' },
            }}
          >
            Latest Tech &amp; Engineering Blogs
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 680, lineHeight: 1.7 }}>
            Practical articles, code snippets, and engineering guides on Next.js, JavaScript, Java, and modern full-stack development.
          </Typography>
        </Box>

        {/* Category Filter Chips */}
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mb: 5 }}>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            const href = cat === 'All' ? '/blog' : `/blog?category=${encodeURIComponent(cat)}`;
            return (
              <Link key={cat} href={href} style={{ textDecoration: 'none' }}>
                <Chip
                  component="div"
                  label={cat}
                  sx={{
                    px: 1,
                    py: 2,
                    fontWeight: 700,
                    cursor: 'pointer',
                    bgcolor: active ? '#F77F00' : 'action.hover',
                    color: active ? '#0A192F' : 'text.primary',
                    border: '1px solid',
                    borderColor: active ? '#F77F00' : 'divider',
                    '&:hover': {
                      bgcolor: active ? '#EA580C' : 'action.selected',
                    },
                  }}
                />
              </Link>
            );
          })}
        </Stack>

        {/* Blog Cards */}
        {posts.length === 0 ? (
          <Card
            sx={{
              bgcolor: 'background.paper',
              color: 'text.secondary',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
              p: 5,
              textAlign: 'center',
            }}
          >
            <Typography variant="h6" sx={{ color: 'text.primary', mb: 1 }}>
              No published blogs in this category yet.
            </Typography>
            <Typography variant="body2">
              Check back soon or select another category to explore more engineering guides.
            </Typography>
          </Card>
        ) : (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
              gap: 3,
            }}
          >
            {posts.map((post) => (
              <Link
                key={String(post._id)}
                href={`/blog/${post.slug}`}
                style={{ textDecoration: 'none', display: 'flex' }}
              >
                <Card
                  sx={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    bgcolor: 'background.paper',
                    color: 'text.primary',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 3,
                    overflow: 'hidden',
                    transition: 'transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      borderColor: '#F77F00',
                      boxShadow: 4,
                    },
                  }}
                >
                  {post.coverImage && (
                    <CardMedia
                      component="img"
                      height="190"
                      image={post.coverImage}
                      alt={post.title}
                      sx={{ objectFit: 'cover' }}
                    />
                  )}
                  <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1.5, p: 2.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
                      {post.category && (
                        <Chip
                          component="div"
                          label={post.category}
                          size="small"
                          sx={{
                            bgcolor: 'rgba(247, 127, 0, 0.14)',
                            color: '#EA580C',
                            fontWeight: 700,
                          }}
                        />
                      )}
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {post.createdAt
                          ? new Date(post.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                              timeZone: 'Asia/Kolkata',
                            })
                          : ''}
                      </Typography>
                    </Box>

                    <Typography
                      variant="h6"
                      component="h2"
                      sx={{
                        lineHeight: 1.35,
                        fontWeight: 700,
                        color: 'text.primary',
                      }}
                    >
                      {post.title}
                    </Typography>

                    {post.excerpt && (
                      <Typography variant="body2" sx={{ color: 'text.secondary', flexGrow: 1, lineHeight: 1.65 }}>
                        {post.excerpt}
                      </Typography>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
}