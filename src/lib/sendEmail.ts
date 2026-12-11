import { personalInfo } from '../data/portfolioData';

const WEB3FORMS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY || 'f6a38c5d-f610-4cb6-b1dc-bd0fc53378b8';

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
 * Sends a message directly via /api/contact, with direct browser Web3Forms
 * fallback if the serverless relay encounters a network/WAF block.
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

    // Only stop early on validation (4xx) errors from our own API.
    if (apiRes.status >= 400 && apiRes.status < 500) {
      return {
        ok: false,
        error: apiData.error || 'Please check your form details and try again.',
      };
    }
  } catch {
    // Fall through to direct Web3Forms browser request.
  }

  try {
    const w3Res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_PUBLIC_KEY,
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
      error: w3Data.message || 'Unable to send message right now. Please try again.',
    };
  } catch {
    return {
      ok: false,
      error: 'Network error while sending your message. Please try again.',
    };
  }
}
