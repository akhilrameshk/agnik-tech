// app/blog/[slug]/BlogActions.tsx
'use client';

import React, { useState } from 'react';
import { Button, Snackbar, Alert, Box, Typography } from '@mui/material';
import ShareIcon from '@mui/icons-material/Share';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';

export function SharePostButton({
  slug,
  title,
}: {
  slug: string;
  title?: string;
}) {
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'info';
  }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const handleShare = async () => {
    const baseUrl =
      process.env.NEXT_PUBLIC_SITE_URL ||
      (typeof window !== 'undefined' ? window.location.origin : '');
    const cleanBase = baseUrl.replace(/\/$/, '');
    const url = cleanBase ? `${cleanBase}/blog/${slug}` : `/blog/${slug}`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: title || 'Agnik Tech Blog',
          url,
        });
        return;
      } catch (err) {
        // User cancelled share sheet -> do not show error toast
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setSnackbar({
          open: true,
          message: 'Blog link copied to clipboard!',
          severity: 'success',
        });
        return;
      }
    } catch {
      // Clipboard permission denied or unavailable
    }

    setSnackbar({
      open: true,
      message: `Copy link manually: ${url}`,
      severity: 'info',
    });
  };

  return (
    <>
      <Button
        type="button"
        variant="outlined"
        size="small"
        startIcon={<ShareIcon fontSize="small" />}
        onClick={handleShare}
        sx={{
          color: '#f97316',
          borderColor: 'rgba(249,115,22,0.5)',
          textTransform: 'none',
          fontWeight: 700,
          '&:hover': {
            borderColor: '#f97316',
            bgcolor: 'rgba(249,115,22,0.08)',
          },
        }}
      >
        Share Post
      </Button>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={2500}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}

export function CodeSnippetBlock({
  code,
  language,
  caption,
  onCopy,
}: {
  code: string;
  language?: string;
  caption?: string;
  onCopy?: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      onCopy?.();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Box
      sx={{
        my: 3,
        borderRadius: 2.5,
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.12)',
        bgcolor: '#050913',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          px: 2,
          py: 1,
          bgcolor: '#0d1829',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <Typography
          variant="caption"
          sx={{ color: '#f97316', fontWeight: 700, fontFamily: 'monospace' }}
        >
          {(language || 'code').toUpperCase()}
          {caption ? ` • ${caption}` : ''}
        </Typography>

        <Button
          type="button"
          size="small"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          startIcon={copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
          sx={{
            color: copied ? '#4ade80' : '#cbd5e1',
            textTransform: 'none',
            fontSize: '0.78rem',
          }}
        >
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </Box>

      <Box
        component="pre"
        sx={{
          m: 0,
          p: 2.5,
          overflowX: 'auto',
          fontFamily: 'monospace',
          fontSize: '0.9rem',
          lineHeight: 1.6,
          color: '#e2e8f0',
        }}
      >
        <code>{code}</code>
      </Box>
    </Box>
  );
}