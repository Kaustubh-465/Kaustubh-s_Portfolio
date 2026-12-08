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
  note?: string;
  error?: string;
}

/**
 * Sends a message to Kaustubh's email.
 * Tries the Next.js /api/contact route first (Resend/Web3Forms if configured on Vercel),
 * then falls back to FormSubmit AJAX relay targeting personalInfo.email.
 */
export async function sendContactMessage(payload: EmailRequest): Promise<EmailResult> {
  const subject = payload.subject?.trim() || `New message from ${payload.name} via ${personalInfo.brand}`;

  try {
    const apiRes = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        subject,
        message: payload.message.trim(),
      }),
    });

    const apiData = await apiRes.json().catch(() => ({}));
    if (apiRes.ok && apiData.ok) {
      return { ok: true, provider: apiData.provider || 'api' };
    }

    // If the server is configured but returned a validation/provider error, surface it.
    if (apiData.configured !== false) {
      return {
        ok: false,
        error: apiData.error || 'Unable to send message right now.',
      };
    }
  } catch {
    // Proceed to FormSubmit client relay if /api/contact is unreachable.
  }

  try {
    const fsRes = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(personalInfo.email)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        _subject: `[${personalInfo.brand}] ${subject}`,
        _template: 'table',
        message: payload.message.trim(),
      }),
    });

    const fsData = await fsRes.json().catch(() => ({}));
    const succeeded = fsRes.ok && (fsData.success === true || fsData.success === 'true');

    if (succeeded) {
      return {
        ok: true,
        provider: 'formsubmit',
        note: typeof fsData.message === 'string' ? fsData.message : undefined,
      };
    }

    return {
      ok: false,
      error:
        typeof fsData.message === 'string'
          ? fsData.message
          : 'Email relay rejected the request. Please use the direct email link below.',
    };
  } catch {
    return {
      ok: false,
      error: 'Network error while reaching the email service. Please use the direct email link below.',
    };
  }
}

export function buildMailtoHref(subject: string, body: string): string {
  return `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
