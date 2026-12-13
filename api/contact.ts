import type { IncomingMessage, ServerResponse } from 'http';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface VercelBody {
  fullName?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company?: unknown;
  formLoadedAt?: unknown;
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

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

export default async function handler(
  req: IncomingMessage & { body?: VercelBody },
  res: ServerResponse
) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }

  const body = req.body ?? {};

  if (typeof body.company === 'string' && body.company.trim().length > 0) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Submission rejected by spam protection.',
    });
  }

  if (typeof body.formLoadedAt === 'number' && Date.now() - body.formLoadedAt < 1200) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Please take a moment before submitting.',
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
    return sendJson(res, 400, {
      ok: false,
      error: 'Full name must be between 2 and 100 characters.',
    });
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Please provide a valid email address.',
    });
  }
  if (subject.length < 3 || subject.length > 140) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Subject must be between 3 and 140 characters.',
    });
  }
  if (message.length < 10 || message.length > 3000) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Message must be between 10 and 3000 characters.',
    });
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipientEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || 'mosisashifera6@gmail.com';
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';

  if (!resendApiKey) {
    return sendJson(res, 503, {
      ok: false,
      error:
        'Email delivery is not configured yet on this deployment (missing RESEND_API_KEY). Please email mosisashifera6@gmail.com directly.',
    });
  }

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
      return sendJson(res, 502, {
        ok: false,
        error: 'Email delivery failed. Please email mosisashifera6@gmail.com directly.',
      });
    }

    return sendJson(res, 200, {
      ok: true,
      mode: 'email',
      message: 'Thank you! Your message has been sent directly to Mosisa Shifera.',
    });
  } catch {
    return sendJson(res, 502, {
      ok: false,
      error: 'Unable to reach email service. Please email mosisashifera6@gmail.com directly.',
    });
  }
}
