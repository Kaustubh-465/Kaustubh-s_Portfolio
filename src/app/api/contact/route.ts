import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { personalInfo } from '../../../data/portfolioData';

export const runtime = 'nodejs';

// Web3Forms public form identifier (bound to personalInfo.email; overrideable via WEB3FORMS_ACCESS_KEY).
const FALLBACK_WEB3FORMS_KEY = 'f6a38c5d-f610-4cb6-b1dc-bd0fc53378b8';

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const name = (body.name ?? '').trim();
  const email = (body.email ?? '').trim();
  const subject = (body.subject ?? '').trim() || `New inquiry from ${name} via ${personalInfo.brand}`;
  const message = (body.message ?? '').trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: 'Name, email, and message are required.' },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'Invalid email address.' }, { status: 400 });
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
