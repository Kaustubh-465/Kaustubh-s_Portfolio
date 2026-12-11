'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/portfolioData';
import { ProductCategory, ProductItem } from '../types';
import { sendContactMessage } from '../lib/sendEmail';
import { X, Check, Loader2, AlertCircle } from 'lucide-react';

export const ProductsSection: React.FC = () => {
  const [filter, setFilter] = useState<ProductCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [useCase, setUseCase] = useState<'personal' | 'commercial'>('personal');
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [waitlistRef, setWaitlistRef] = useState<string | null>(null);
  const openedAtRef = useRef<number>(0);

  const displayedProducts = products.filter((p) =>
    filter === 'all' ? true : p.category === filter
  );

  const openModal = (product: ProductItem) => {
    setSelectedProduct(product);
    setUseCase('personal');
    setBuyerName('');
    setBuyerEmail('');
    setHoneypot('');
    setSubmitting(false);
    setSubmitError(null);
    setWaitlistRef(null);
    openedAtRef.current = Date.now();
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct || !buyerEmail.trim()) return;

    setSubmitting(true);
    setSubmitError(null);

    const senderName = buyerName.trim() || 'Product Waitlist Visitor';
    const res = await sendContactMessage({
      name: senderName,
      email: buyerEmail.trim(),
      subject: `Early Access Request: ${selectedProduct.title} (${selectedProduct.sku})`,
      message: `Product: ${selectedProduct.title} (${selectedProduct.sku} / ${selectedProduct.version})\nIntended Use: ${useCase === 'personal' ? 'Personal Use' : 'Team / Commercial'}\nRequester Name: ${senderName}\nRequester Email: ${buyerEmail.trim()}\n\nRequested notification & early access when launched.`,
      website: honeypot,
      startedAt: openedAtRef.current,
    });

    setSubmitting(false);

    if (res.ok) {
      setWaitlistRef(`KD-${selectedProduct.sku}-${Math.floor(1000 + Math.random() * 9000)}`);
    } else {
      setSubmitError(res.error || 'Could not send request right now.');
    }
  };

  const filterTabs: { id: ProductCategory; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'ai-kits', label: 'AI & Automation' },
    { id: 'analytics', label: 'Data & BI' },
    { id: 'dev-tools', label: 'Dev Tools' },
  ];

  return (
    <section id="products" className="py-16 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono-tech pip-text-accent mb-1">03 · Upcoming Products</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Developer Kits &amp; Templates
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  filter === tab.id
                    ? 'pip-badge'
                    : 'bg-white/5 text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayedProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="hud-panel hud-panel-hover rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono-tech text-slate-400">
                      {product.version}
                    </span>
                    <span
                      className={`text-[11px] font-medium px-2 py-0.5 rounded ${
                        product.status === 'early-access'
                          ? 'pip-badge'
                          : 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                      }`}
                    >
                      {product.status === 'early-access' ? 'Early Access' : 'Coming Soon'}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white leading-snug">{product.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{product.tagline}</p>

                  <ul className="space-y-1 pt-1">
                    {product.deliverables.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="pip-text-accent mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {product.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-white/5 text-[11px] font-mono-tech text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal(product)}
                    className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold pip-btn-primary transition-colors"
                  >
                    Join Waitlist
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Waitlist Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md hud-panel rounded-xl p-6 border border-white/15"
            >
              <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-white/10">
                <div>
                  <p className="text-xs pip-text-accent font-medium">Early Access Waitlist</p>
                  <h3 className="text-lg font-bold text-white mt-0.5">{selectedProduct.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="p-1 text-slate-400 hover:text-white"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {waitlistRef ? (
                <div className="py-4 text-center space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold pip-badge px-3 py-1 rounded">
                    <Check className="w-3.5 h-3.5" />
                    <span>Added to Waitlist ({waitlistRef})</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    You&apos;ll be notified at <span className="pip-text-accent">{buyerEmail}</span> when it launches.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleWaitlistSubmit} className="space-y-4 relative">
                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden opacity-0 pointer-events-none"
                  >
                    <label htmlFor="waitlist-website">Website</label>
                    <input
                      id="waitlist-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setUseCase('personal')}
                      className={`py-2 px-3 rounded-lg border text-xs font-medium transition-colors ${
                        useCase === 'personal'
                          ? 'pip-badge'
                          : 'bg-white/5 border-white/10 text-slate-300'
                      }`}
                    >
                      Personal Use
                    </button>
                    <button
                      type="button"
                      onClick={() => setUseCase('commercial')}
                      className={`py-2 px-3 rounded-lg border text-xs font-medium transition-colors ${
                        useCase === 'commercial'
                          ? 'pip-badge'
                          : 'bg-white/5 border-white/10 text-slate-300'
                      }`}
                    >
                      Team / Client
                    </button>
                  </div>

                  <input
                    type="text"
                    maxLength={100}
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-white/40"
                  />
                  <input
                    type="email"
                    required
                    maxLength={160}
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="Your email *"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-white/40"
                  />

                  {submitError && (
                    <div className="p-3 rounded-lg bg-rose-950/50 border border-rose-500/40 text-xs text-rose-200 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-semibold pip-btn-primary disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Notify Me at Launch</span>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
