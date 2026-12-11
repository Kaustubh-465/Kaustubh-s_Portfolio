'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { sendContactMessage } from '../lib/sendEmail';
import { Mail, Phone, Linkedin, Github, Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', website: '' });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, [submitted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setSending(true);
    setErrorMsg(null);

    const res = await sendContactMessage({
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      website: formData.website,
      startedAt: startedAtRef.current,
    });

    setSending(false);

    if (res.ok) {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '', website: '' });
    } else {
      setErrorMsg(res.error || 'Unable to send message right now.');
    }
  };

  return (
    <section id="contact" className="py-16 border-t border-white/10 bg-black/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-mono-tech pip-text-accent mb-1">08 · Contact</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Get In Touch</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Direct Links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5 hud-panel p-6 rounded-xl flex flex-col justify-between gap-4"
          >
            <div className="space-y-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
              >
                <Mail className="w-4 h-4 pip-text-accent shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-400">Email</div>
                  <div className="text-xs sm:text-sm font-mono-tech text-white truncate">
                    {personalInfo.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
              >
                <Phone className="w-4 h-4 pip-text-accent shrink-0" />
                <div>
                  <div className="text-[11px] text-slate-400">Phone</div>
                  <div className="text-xs sm:text-sm font-mono-tech text-white">
                    {personalInfo.phone}
                  </div>
                </div>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
              >
                <Linkedin className="w-4 h-4 pip-text-accent shrink-0" />
                <div>
                  <div className="text-[11px] text-slate-400">LinkedIn</div>
                  <div className="text-xs sm:text-sm font-mono-tech text-white">
                    kaustubh-d-divekar
                  </div>
                </div>
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
              >
                <Github className="w-4 h-4 pip-text-accent shrink-0" />
                <div>
                  <div className="text-[11px] text-slate-400">GitHub</div>
                  <div className="text-xs sm:text-sm font-mono-tech text-white">
                    Kaustubh-465
                  </div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="lg:col-span-7 hud-panel p-6 rounded-xl"
          >
            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-9 h-9 pip-text-accent mx-auto" />
                <h3 className="text-lg font-bold text-white">Message Sent!</h3>
                <p className="text-xs text-slate-300">
                  Delivered directly to {personalInfo.email}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-white"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 relative">
                {/* Honeypot field for automated spam bots */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden opacity-0 pointer-events-none"
                >
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name *"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/50 border border-white/15 text-white text-sm focus:outline-none focus:border-white/40"
                  />
                  <input
                    type="email"
                    required
                    maxLength={160}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Your Email *"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/50 border border-white/15 text-white text-sm focus:outline-none focus:border-white/40"
                  />
                </div>

                <input
                  type="text"
                  maxLength={160}
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Subject"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/50 border border-white/15 text-white text-sm focus:outline-none focus:border-white/40"
                />

                <textarea
                  required
                  rows={4}
                  maxLength={3000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message *"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/50 border border-white/15 text-white text-sm focus:outline-none focus:border-white/40 resize-none"
                />

                {errorMsg && (
                  <div className="p-3 rounded-lg bg-rose-950/50 border border-rose-500/40 text-xs text-rose-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-lg font-semibold text-xs sm:text-sm pip-btn-primary transition-colors disabled:opacity-60"
                >
                  {sending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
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
