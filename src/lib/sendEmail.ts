import { personalInfo } from '../data/portfolioData';

export interface EmailRequest {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface EmailResult {
  ok: boolean;
  provider?: string;
  needsMailto?: boolean;
  error?: string;
}

/**
 * Sends a message via /api/contact (Gmail SMTP, Web3Forms, or Resend when configured),
 * or Web3Forms client key if provided. When no server email provider is configured yet,
 * returns needsMailto: true so the UI can open a pre-filled email draft cleanly.
 */
export async function sendContactMessage(payload: EmailRequest): Promise<EmailResult> {
  const name = payload.name.trim();
  const email = payload.email.trim();
  const subject = payload.subject?.trim() || `New message from ${name} via ${personalInfo.brand}`;
  const message = payload.message.trim();

  try {
    const apiRes = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message }),
    });

    const apiData = await apiRes.json().catch(() => ({}));
    if (apiRes.ok && apiData.ok) {
      return { ok: true, provider: apiData.provider || 'api' };
    }

    if (apiData.configured !== false) {
      return {
        ok: false,
        error: apiData.error || 'Unable to send message right now.',
      };
    }
  } catch {
    return {
      ok: false,
      error: 'Could not reach the server. Please try again or use your email app below.',
    };
  }

  const publicWeb3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  if (publicWeb3Key) {
    try {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: publicWeb3Key,
          name,
          email,
          subject: `[${personalInfo.brand}] ${subject}`,
          message,
        }),
      });
      const w3Data = await w3Res.json().catch(() => ({}));
      if (w3Res.ok && w3Data.success) {
        return { ok: true, provider: 'web3forms' };
      }
      return {
        ok: false,
        error: w3Data.message || 'Web3Forms rejected the submission.',
      };
    } catch {
      return {
        ok: false,
        error: 'Network error contacting Web3Forms. Please use the email app button below.',
      };
    }
  }

  return { ok: false, needsMailto: true };
}

export function buildMailtoHref(subject: string, body: string): string {
  return `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
