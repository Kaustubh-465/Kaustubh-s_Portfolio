'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { sendContactMessage, buildMailtoHref } from '../lib/sendEmail';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  MessageSquare,
  Loader2,
  AlertCircle,
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [mailtoPrompt, setMailtoPrompt] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const buildDraftMailto = () =>
    buildMailtoHref(
      formData.subject.trim() || `Message from ${formData.name || 'Portfolio Visitor'}`,
      `From: ${formData.name} (${formData.email})\n\n${formData.message}`
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setSending(true);
    setErrorMsg(null);
    setMailtoPrompt(null);

    const res = await sendContactMessage({
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
    });

    setSending(false);

    if (res.ok) {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else if (res.needsMailto) {
      const href = buildDraftMailto();
      setMailtoPrompt(href);
      window.location.href = href;
    } else {
      setErrorMsg(res.error || 'Failed to deliver message. Use the direct email button below.');
    }
  };

  return (
    <section id="contact" className="py-20 relative bg-black/25 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-mono-tech pip-badge mb-3">
            <span>08 · Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Contact <span className="gradient-text">Me</span>
          </h2>
          <p className="text-sm text-slate-300 mt-2 max-w-2xl">
            Reach out for Data Analyst or Software Engineering opportunities, product early access, or open-source collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 max-w-6xl">
          {/* Left Column: Contact Channels */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="hud-panel hud-panel-hover p-5 rounded-xl flex items-start gap-4">
              <div className="p-3 rounded-lg bg-black/60 border border-white/15 pip-text-accent shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-medium text-slate-400">Direct Email</h4>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-sm sm:text-base font-mono-tech font-bold text-white hover:pip-text-accent transition-colors break-all mt-1 block"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>

            <div className="hud-panel hud-panel-hover p-5 rounded-xl flex items-start gap-4">
              <div className="p-3 rounded-lg bg-black/60 border border-white/15 pip-text-accent shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-medium text-slate-400">Phone / WhatsApp</h4>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="text-sm sm:text-base font-mono-tech font-bold text-white hover:pip-text-accent transition-colors mt-1 block"
                >
                  {personalInfo.phone}
                </a>
              </div>
            </div>

            <div className="hud-panel hud-panel-hover p-5 rounded-xl flex items-start gap-4">
              <div className="p-3 rounded-lg bg-black/60 border border-white/15 pip-text-accent shrink-0">
                <Linkedin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-medium text-slate-400">LinkedIn</h4>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base font-mono-tech font-bold text-white hover:pip-text-accent transition-colors mt-1 block"
                >
                  kaustubh-d-divekar
                </a>
              </div>
            </div>

            <div className="hud-panel hud-panel-hover p-5 rounded-xl flex items-start gap-4">
              <div className="p-3 rounded-lg bg-black/60 border border-white/15 pip-text-accent shrink-0">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-medium text-slate-400">GitHub</h4>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base font-mono-tech font-bold text-white hover:pip-text-accent transition-colors mt-1 block"
                >
                  Kaustubh-465
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 hud-panel hud-corners p-6 sm:p-8 rounded-xl"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="p-2.5 rounded-lg bg-black/60 border border-white/15 pip-text-accent">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Send a Message</h3>
                <p className="text-xs text-slate-400">
                  Messages go directly to {personalInfo.email}
                </p>
              </div>
            </div>

            {submitted ? (
              <div className="bg-black/60 border border-white/20 p-6 rounded-xl text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 pip-text-accent mx-auto" />
                <h4 className="text-lg font-bold text-white">Message Sent!</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Your message has been delivered to Kaustubh&apos;s email ({personalInfo.email}).
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-lg bg-black/60 border border-white/15 hover:border-white/35 text-xs text-slate-200"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Mercer"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/15 text-white text-sm focus:outline-none focus:border-white/40 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/15 text-white text-sm focus:outline-none focus:border-white/40 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Job Opportunity / Product Waitlist / Question"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/15 text-white text-sm focus:outline-none focus:border-white/40 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/15 text-white text-sm focus:outline-none focus:border-white/40 transition-colors resize-none"
                  />
                </div>

                {mailtoPrompt && (
                  <div className="p-4 rounded-lg bg-black/60 border border-white/20 text-xs text-slate-200 space-y-2.5">
                    <p>
                      Opening your email app with your message pre-filled to{' '}
                      <span className="pip-text-accent font-mono-tech">{personalInfo.email}</span>.
                    </p>
                    <a
                      href={mailtoPrompt}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg pip-btn-primary font-semibold"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open Email App</span>
                    </a>
                  </div>
                )}

                {errorMsg && (
                  <div className="p-3.5 rounded-lg bg-rose-950/50 border border-rose-500/40 text-xs text-rose-200 space-y-2">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                      <span>{errorMsg}</span>
                    </div>
                    <a
                      href={buildDraftMailto()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-black/60 border border-white/20 text-white hover:border-white/40"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open in Email App Instead</span>
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-semibold text-xs sm:text-sm pip-btn-primary transition-all disabled:opacity-60"
                >
                  {sending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
