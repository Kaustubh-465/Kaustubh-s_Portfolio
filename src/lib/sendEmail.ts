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
  error?: string;
}

/**
 * Sends a message directly through /api/contact (or NEXT_PUBLIC_WEB3FORMS_KEY if configured)
 * without opening the user's email client.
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

    // If a client-side Web3Forms public key is configured, try it before failing.
    const publicWeb3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (apiData.configured === false && publicWeb3Key) {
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
        error: w3Data.message || 'Unable to send message via Web3Forms.',
      };
    }

    return {
      ok: false,
      error: apiData.error || 'Unable to send message right now.',
    };
  } catch {
    return {
      ok: false,
      error: 'Network error while sending your message. Please try again.',
    };
  }
}
