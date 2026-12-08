'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/portfolioData';
import { ProductCategory, ProductItem } from '../types';
import { sendContactMessage, buildMailtoHref } from '../lib/sendEmail';
import {
  ShoppingBag,
  PackageCheck,
  Sparkles,
  Check,
  ArrowUpRight,
  X,
  Clock,
  Mail,
  Loader2,
  AlertCircle,
} from 'lucide-react';

export const ProductsSection: React.FC = () => {
  const [filter, setFilter] = useState<ProductCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [useCase, setUseCase] = useState<'personal' | 'commercial'>('personal');
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [waitlistRef, setWaitlistRef] = useState<string | null>(null);

  const displayedProducts = products.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  const openModal = (product: ProductItem) => {
    setSelectedProduct(product);
    setUseCase('personal');
    setBuyerName('');
    setBuyerEmail('');
    setSubmitting(false);
    setSubmitError(null);
    setWaitlistRef(null);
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
    });

    setSubmitting(false);

    if (res.ok) {
      setWaitlistRef(`KD-${selectedProduct.sku}-${Math.floor(1000 + Math.random() * 9000)}`);
    } else if (res.needsMailto) {
      window.location.href = getProductMailto(selectedProduct);
      setWaitlistRef(`KD-${selectedProduct.sku}-${Math.floor(1000 + Math.random() * 9000)}`);
    } else {
      setSubmitError(res.error || 'Could not send request right now.');
    }
  };

  const getProductMailto = (product: ProductItem) =>
    buildMailtoHref(
      `[KD.dev] Early Access Request: ${product.title}`,
      `Hi Kaustubh,\n\nPlease notify me when ${product.title} launches.\n- Intended Use: ${useCase === 'personal' ? 'Personal Use' : 'Team / Commercial'}\n- Name: ${buyerName || 'N/A'}\n- Email: ${buyerEmail || 'N/A'}\n`
    );

  const filterTabs: { id: ProductCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All Products', count: products.length },
    { id: 'ai-kits', label: 'AI & Automation', count: products.filter((p) => p.category === 'ai-kits').length },
    { id: 'analytics', label: 'Data & BI Templates', count: products.filter((p) => p.category === 'analytics').length },
    { id: 'dev-tools', label: 'Developer Tools', count: products.filter((p) => p.category === 'dev-tools').length },
  ];

  return (
    <section id="products" className="py-20 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-mono-tech pip-badge mb-3">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>03 · Upcoming Digital Products</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Developer <span className="gradient-text">Products</span> &amp; Templates
            </h2>
            <p className="text-sm text-slate-300 mt-2 max-w-2xl">
              Starter kits, Power BI dashboard templates, and developer tools I&apos;m preparing to release. Not launched yet—join the waitlist to get notified when they go live.
            </p>
          </div>

          <div className="hud-panel px-3.5 py-2 rounded-lg inline-flex items-center gap-2 self-start md:self-auto text-xs">
            <Clock className="w-3.5 h-3.5 pip-text-accent" />
            <span className="text-slate-200 font-medium">Pre-Launch Waitlist Open</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-md text-xs font-medium border transition-all ${
                filter === tab.id
                  ? 'pip-badge shadow-sm'
                  : 'bg-black/40 border-white/10 text-slate-300 hover:text-white hover:border-white/25'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {displayedProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="hud-panel hud-panel-hover hud-corners rounded-xl p-6 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Row */}
                  <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono-tech px-2 py-0.5 rounded bg-black/60 border border-white/10 text-slate-300">
                        {product.version}
                      </span>
                    </div>

                    {product.status === 'early-access' ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded pip-badge">
                        <Sparkles className="w-3 h-3" />
                        Early Access
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/40 text-amber-300">
                        <Clock className="w-3 h-3" />
                        Coming Soon
                      </span>
                    )}
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-lg font-bold text-white group-hover:pip-text-accent transition-colors leading-snug mb-2">
                    {product.title}
                  </h3>

                  <p className="text-xs font-medium text-slate-200 mb-3 leading-relaxed">
                    {product.tagline}
                  </p>
                  <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Deliverables */}
                  <div className="bg-black/40 border border-white/10 rounded-lg p-3.5 mb-5">
                    <div className="text-[11px] font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
                      <PackageCheck className="w-3.5 h-3.5 pip-text-accent" />
                      <span>What&apos;s Included</span>
                    </div>
                    <ul className="space-y-1.5">
                      {product.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 pip-text-accent shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Stack & CTA */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {product.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-black/50 border border-white/10 text-[11px] font-mono-tech text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => openModal(product)}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-semibold pip-btn-primary transition-all"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Join Waitlist / Early Access</span>
                    </button>

                    {product.demoUrl && (
                      <a
                        href={product.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-lg bg-black/60 hover:bg-black border border-white/15 text-xs font-medium text-slate-200 transition-colors"
                      >
                        <span>Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Early Access / Waitlist Modal */}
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
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg hud-panel hud-corners rounded-xl p-6 sm:p-7 border border-white/20"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-white/10">
                <div>
                  <div className="text-xs font-medium pip-text-accent mb-1">
                    Early Access Waitlist
                  </div>
                  <h3 className="text-xl font-bold text-white">{selectedProduct.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="p-1.5 rounded-lg bg-black/50 border border-white/10 text-slate-400 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Intended Use Selector */}
              <div className="mb-5">
                <label className="block text-xs font-medium text-slate-300 mb-2">
                  How do you plan to use this?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setUseCase('personal')}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      useCase === 'personal'
                        ? 'pip-badge'
                        : 'bg-black/40 border-white/10 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <div className="text-xs font-semibold">Personal Projects</div>
                    <div className="text-[11px] opacity-80 mt-0.5">Solo use &amp; learning</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setUseCase('commercial')}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      useCase === 'commercial'
                        ? 'pip-badge'
                        : 'bg-black/40 border-white/10 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <div className="text-xs font-semibold">Team or Client Work</div>
                    <div className="text-[11px] opacity-80 mt-0.5">Commercial / production</div>
                  </button>
                </div>
              </div>

              {waitlistRef ? (
                <div className="p-5 rounded-lg bg-black/60 border border-white/15 space-y-3 text-center">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold pip-badge px-3 py-1 rounded">
                    <Check className="w-3.5 h-3.5" />
                    <span>Request Sent ({waitlistRef})</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Thanks! Kaustubh received your request and will notify{' '}
                    <span className="pip-text-accent font-mono-tech">{buyerEmail}</span> as soon as this product launches.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleWaitlistSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="e.g. Alex Mercer"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/15 text-sm text-white focus:outline-none focus:border-white/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/15 text-sm text-white focus:outline-none focus:border-white/40"
                    />
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-lg bg-rose-950/50 border border-rose-500/40 text-xs text-rose-200 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-semibold pip-btn-primary disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Notify Me at Launch</span>
                        </>
                      )}
                    </button>
                    <a
                      href={getProductMailto(selectedProduct)}
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-black/60 border border-white/15 hover:border-white/35 text-xs font-medium text-slate-200"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email App</span>
                    </a>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
