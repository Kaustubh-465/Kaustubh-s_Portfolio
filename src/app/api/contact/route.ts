import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { personalInfo } from '../../../data/portfolioData';

export const runtime = 'nodejs';

// Web3Forms public form identifier (bound to personalInfo.email; overrideable via WEB3FORMS_ACCESS_KEY).
const FALLBACK_WEB3FORMS_KEY = 'f6a38c5d-f610-4cb6-b1dc-bd0fc53378b8';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTROL_CHARS_RE = /[\r\n\x00-\x1f\x7f]/g;

const MAX_BODY_BYTES = 16 * 1024;
const MAX_NAME_LEN = 100;
const MAX_EMAIL_LEN = 160;
const MAX_SUBJECT_LEN = 160;
const MIN_MESSAGE_LEN = 2;
const MAX_MESSAGE_LEN = 3000;
const MIN_FILL_MS = 1200;

// In-memory sliding-window rate limiter (per warm serverless instance)
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const COOLDOWN_MS = 15 * 1000; // 15 seconds between submissions per IP

interface RateEntry {
  timestamps: number[];
}

const ipRateMap = new Map<string, RateEntry>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function checkRateLimit(ip: string, now: number): { allowed: boolean; retryAfterSec?: number; reason?: string } {
  // Periodic cleanup to bound memory in long-lived instances
  if (ipRateMap.size > 500) {
    ipRateMap.forEach((entry, key) => {
      const fresh = entry.timestamps.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) ipRateMap.delete(key);
      else entry.timestamps = fresh;
    });
  }

  const entry = ipRateMap.get(ip) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((t) => now - t < RATE_WINDOW_MS);

  const last = entry.timestamps[entry.timestamps.length - 1];
  if (last && now - last < COOLDOWN_MS) {
    const retryAfterSec = Math.ceil((COOLDOWN_MS - (now - last)) / 1000);
    return {
      allowed: false,
      retryAfterSec,
      reason: `Please wait ${retryAfterSec}s before sending another message.`,
    };
  }

  if (entry.timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = entry.timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    return {
      allowed: false,
      retryAfterSec,
      reason: 'Too many messages sent recently. Please try again in a few minutes.',
    };
  }

  entry.timestamps.push(now);
  ipRateMap.set(ip, entry);
  return { allowed: true };
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true; // Same-origin curl/server calls without Origin header

  try {
    const originHost = new URL(origin).host.toLowerCase();
    const requestHost = (request.headers.get('host') || '').toLowerCase();
    const vercelHost = (process.env.VERCEL_URL || '').toLowerCase();

    if (requestHost && originHost === requestHost) return true;
    if (vercelHost && originHost === vercelHost) return true;
    if (originHost.startsWith('localhost:') || originHost.startsWith('127.0.0.1:')) return true;
    return false;
  } catch {
    return false;
  }
}

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // Honeypot
  startedAt?: number;
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ ok: false, error: 'Forbidden origin.' }, { status: 403 });
  }

  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: 'Payload too large.' }, { status: 413 });
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json({ ok: false, error: 'Unable to read request body.' }, { status: 400 });
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: 'Payload too large.' }, { status: 413 });
  }

  let body: ContactPayload;
  try {
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }

  // Honeypot check: silently succeed without forwarding if bot filled hidden field
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, configured: true, provider: 'filtered' });
  }

  const now = Date.now();

  // Reject instant automated submissions (< 1.2s since form rendered)
  if (typeof body.startedAt === 'number' && body.startedAt > 0 && now - body.startedAt < MIN_FILL_MS) {
    return NextResponse.json(
      { ok: false, error: 'Submission was too fast. Please try again.' },
      { status: 429 }
    );
  }

  // Rate limit per client IP
  const clientIp = getClientIp(request);
  const rateCheck = checkRateLimit(clientIp, now);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { ok: false, error: rateCheck.reason || 'Rate limit exceeded.' },
      {
        status: 429,
        headers: rateCheck.retryAfterSec ? { 'Retry-After': String(rateCheck.retryAfterSec) } : undefined,
      }
    );
  }

  const name = (body.name ?? '').replace(CONTROL_CHARS_RE, ' ').trim();
  const email = (body.email ?? '').replace(CONTROL_CHARS_RE, '').trim();
  const rawSubject = (body.subject ?? '').replace(CONTROL_CHARS_RE, ' ').trim();
  const subject = rawSubject || `New inquiry from ${name} via ${personalInfo.brand}`;
  const message = (body.message ?? '').replace(/\0/g, '').trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: 'Name, email, and message are required.' },
      { status: 400 }
    );
  }

  if (name.length > MAX_NAME_LEN) {
    return NextResponse.json(
      { ok: false, error: `Name must be ${MAX_NAME_LEN} characters or fewer.` },
      { status: 400 }
    );
  }

  if (email.length > MAX_EMAIL_LEN || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
  }

  if (subject.length > MAX_SUBJECT_LEN) {
    return NextResponse.json(
      { ok: false, error: `Subject must be ${MAX_SUBJECT_LEN} characters or fewer.` },
      { status: 400 }
    );
  }

  if (message.length < MIN_MESSAGE_LEN || message.length > MAX_MESSAGE_LEN) {
    return NextResponse.json(
      {
        ok: false,
        error: `Message must be between ${MIN_MESSAGE_LEN} and ${MAX_MESSAGE_LEN} characters.`,
      },
      { status: 400 }
    );
  }

  // 1. Gmail SMTP (optional override via GMAIL_APP_PASSWORD)
  const gmailPass = process.env.GMAIL_APP_PASSWORD;
  const gmailUser = process.env.GMAIL_USER || personalInfo.email;
  if (gmailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      await transporter.sendMail({
        from: `"${personalInfo.brand} Portfolio" <${gmailUser}>`,
        to: personalInfo.email,
        replyTo: `"${name}" <${email}>`,
        subject: `[${personalInfo.brand}] ${subject}`,
        text: `Sender: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
      });

      return NextResponse.json({ ok: true, configured: true, provider: 'gmail-smtp' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'SMTP delivery failed.';
      return NextResponse.json({ ok: false, error: msg }, { status: 502 });
    }
  }

  // 2. Resend (optional override via RESEND_API_KEY)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const fromAddress =
      process.env.CONTACT_FROM_EMAIL || `${personalInfo.brand} Contact <onboarding@resend.dev>`;

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [personalInfo.email],
        reply_to: email,
        subject: `[${personalInfo.brand}] ${subject}`,
        text: `Sender: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      return NextResponse.json(
        { ok: false, error: `Email provider error: ${errText}` },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, configured: true, provider: 'resend' });
  }

  // 3. Formspree (optional override via FORMSPREE_FORM_ID)
  const formspreeId = process.env.FORMSPREE_FORM_ID;
  if (formspreeId) {
    try {
      const fpRes = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          _subject: `[${personalInfo.brand}] ${subject}`,
          message,
        }),
      });

      if (!fpRes.ok) {
        const fpErr = await fpRes.text();
        return NextResponse.json(
          { ok: false, error: `Formspree error: ${fpErr}` },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, configured: true, provider: 'formspree' });
    } catch {
      return NextResponse.json(
        { ok: false, error: 'Unable to reach Formspree API.' },
        { status: 502 }
      );
    }
  }

  // 4. Web3Forms (uses WEB3FORMS_ACCESS_KEY env var or the public form key)
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY || FALLBACK_WEB3FORMS_KEY;
  try {
    const w3Res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: web3FormsKey,
        name,
        email,
        subject: `[${personalInfo.brand}] ${subject}`,
        message,
      }),
    });

    const w3Json = await w3Res.json().catch(() => ({}));
    if (!w3Res.ok || !w3Json.success) {
      return NextResponse.json(
        { ok: false, error: w3Json.message || 'Web3Forms delivery failed.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, configured: true, provider: 'web3forms' });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to reach Web3Forms API.' },
      { status: 502 }
    );
  }
}
