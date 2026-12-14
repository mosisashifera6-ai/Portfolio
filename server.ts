import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company?: unknown;
  formLoadedAt?: unknown;
}

// Per-IP sliding window rate limiter (max 5 submissions per 15 minutes)
const rateLimitMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

function sanitizeSingleLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function handleContactSubmission(req: Request, res: Response) {
  const clientIp =
    (typeof req.headers['x-forwarded-for'] === 'string'
      ? req.headers['x-forwarded-for'].split(',')[0].trim()
      : req.ip) || 'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many messages sent recently. Please wait a few minutes before trying again.',
    });
  }

  const body = (req.body ?? {}) as ContactPayload;

  // Honeypot trap: bots often auto-fill hidden fields
  if (typeof body.company === 'string' && body.company.trim().length > 0) {
    return res.status(400).json({
      ok: false,
      error: 'Submission rejected by spam protection.',
    });
  }

  // Timing check: reject instant automated posts (< 1200ms)
  if (typeof body.formLoadedAt === 'number' && Date.now() - body.formLoadedAt < 1200) {
    return res.status(400).json({
      ok: false,
      error: 'Please take a moment to review your message before submitting.',
    });
  }

  const fullName =
    typeof body.fullName === 'string' ? sanitizeSingleLine(body.fullName) : '';
  const email =
    typeof body.email === 'string' ? sanitizeSingleLine(body.email) : '';
  const subject =
    typeof body.subject === 'string' ? sanitizeSingleLine(body.subject) : '';
  const message =
    typeof body.message === 'string' ? body.message.trim() : '';

  if (fullName.length < 2 || fullName.length > 100) {
    return res.status(400).json({
      ok: false,
      error: 'Full name must be between 2 and 100 characters.',
    });
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return res.status(400).json({
      ok: false,
      error: 'Please provide a valid email address.',
    });
  }
  if (subject.length < 3 || subject.length > 140) {
    return res.status(400).json({
      ok: false,
      error: 'Subject must be between 3 and 140 characters.',
    });
  }
  if (message.length < 10 || message.length > 3000) {
    return res.status(400).json({
      ok: false,
      error: 'Message must be between 10 and 3000 characters.',
    });
  }

  // Option 1: Real email dispatch via Resend API when RESEND_API_KEY is configured
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipientEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || 'mosisashifera6@gmail.com';
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';

  if (resendApiKey) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipientEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${fullName} <${email}>\nSubject: ${subject}\n\n${message}`,
          html: `<p><strong>From:</strong> ${escapeHtml(fullName)} &lt;${escapeHtml(email)}&gt;</p><p><strong>Subject:</strong> ${escapeHtml(subject)}</p><hr /><p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>`,
        }),
      });

      if (!resendRes.ok) {
        return res.status(502).json({
          ok: false,
          error:
            'Email delivery service returned an error. Please reach out directly at mosisashifera6@gmail.com.',
        });
      }

      return res.status(200).json({
        ok: true,
        mode: 'email',
        message: 'Thank you! Your message has been sent directly to Mosisa Shifera.',
      });
    } catch {
      return res.status(502).json({
        ok: false,
        error:
          'Unable to reach the email delivery service right now. Please email mosisashifera6@gmail.com directly.',
      });
    }
  }

  // Option 2: Safe server-side persistence in non-email-configured environments (honest feedback, no fake email claim)
  try {
    const dataDir = path.resolve(__dirname, '.data');
    const logFile = path.resolve(dataDir, 'contact-submissions.jsonl');
    if (!logFile.startsWith(dataDir + path.sep)) {
      throw new Error('Invalid log path');
    }
    fs.mkdirSync(dataDir, { recursive: true });
    const entry = {
      receivedAt: new Date().toISOString(),
      fullName,
      email,
      subject,
      message,
    };
    fs.appendFileSync(logFile, JSON.stringify(entry) + '\n', 'utf8');

    return res.status(200).json({
      ok: true,
      mode: 'server_saved',
      message:
        'Your inquiry was validated and saved on the server. Direct email forwarding is not yet configured in this preview environment.',
    });
  } catch {
    return res.status(503).json({
      ok: false,
      error:
        'Direct email delivery is not configured yet. Please send your message directly to mosisashifera6@gmail.com.',
    });
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/contact', handleContactSubmission);

  if (!IS_PROD) {
    app.get('/mosisa-shifera-portfolio.zip', (_req, res) => {
      const zipPath = '/tmp/mosisa-shifera-portfolio.zip';
      if (!fs.existsSync(zipPath)) {
        return res.status(404).send('Archive not prepared.');
      }
      return res.download(zipPath, 'mosisa-shifera-portfolio.zip');
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
