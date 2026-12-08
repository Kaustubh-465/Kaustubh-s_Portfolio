'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products, personalInfo } from '../data/portfolioData';
import { ProductCategory, ProductItem } from '../types';
import { usePipTheme } from '../context/ThemeContext';
import {
  ShoppingBag,
  PackageCheck,
  Sparkles,
  Check,
  ArrowUpRight,
  X,
  ShieldCheck,
  Terminal,
  Mail,
} from 'lucide-react';

export const ProductsSection: React.FC = () => {
  const [filter, setFilter] = useState<ProductCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [licenseTier, setLicenseTier] = useState<'personal' | 'commercial'>('personal');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState<string | null>(null);
  const { currency, setCurrency } = usePipTheme();

  const displayedProducts = products.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  const formatPrice = (product: ProductItem, tier: 'personal' | 'commercial' = 'personal') => {
    if (currency === 'INR') {
      const val = tier === 'personal' ? product.priceInr : product.commercialInr;
      return `₹${val.toLocaleString('en-IN')}`;
    }
    const val = tier === 'personal' ? product.priceUsd : product.commercialUsd;
    return `$${val}`;
  };

  const openModal = (product: ProductItem) => {
    setSelectedProduct(product);
    setLicenseTier('personal');
    setOrderSubmitted(null);
    setBuyerEmail('');
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct || !buyerEmail) return;
    const refId = `KD-${selectedProduct.sku}-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderSubmitted(refId);
  };

  const buildMailtoLink = (product: ProductItem) => {
    const price = formatPrice(product, licenseTier);
    const subject = encodeURIComponent(
      `[KD.dev Store] License Request: ${product.title} (${licenseTier.toUpperCase()} - ${price})`
    );
    const body = encodeURIComponent(
      `Hi Kaustubh,\n\nI would like to purchase/license:\n- Product: ${product.title} (${product.sku})\n- Tier: ${licenseTier.toUpperCase()}\n- Listed Price: ${price}\n- Buyer Email: ${buyerEmail || 'N/A'}\n\nPlease share the payment link and delivery archive.\n`
    );
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const filterTabs: { id: ProductCategory; label: string; count: number }[] = [
    { id: 'all', label: 'ALL_KITS', count: products.length },
    { id: 'ai-kits', label: 'AI_&_RAG', count: products.filter((p) => p.category === 'ai-kits').length },
    { id: 'analytics', label: 'DATA_&_BI', count: products.filter((p) => p.category === 'analytics').length },
    { id: 'dev-tools', label: 'DEV_TOOLS', count: products.filter((p) => p.category === 'dev-tools').length },
  ];

  return (
    <section id="products" className="py-20 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-[11px] font-mono-tech uppercase tracking-widest pip-badge mb-3">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>MODULE 03 // DIGITAL ARMORY &amp; STORE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Developer <span className="gradient-text">Products</span> &amp; Kits
            </h2>
            <p className="text-sm text-slate-400 mt-2 max-w-2xl">
              Production-tested starter kits, Power BI templates, and CLI utilities built from my engineering stack. Instant digital delivery &amp; commercial licensing.
            </p>
          </div>

          {/* Currency Switcher */}
          <div className="flex items-center gap-2 self-start md:self-auto hud-panel px-3 py-2 rounded-lg">
            <span className="text-[11px] font-mono-tech text-slate-400 uppercase">CURRENCY:</span>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={`px-2.5 py-1 rounded text-xs font-mono-tech font-semibold transition-all ${
                currency === 'USD'
                  ? 'pip-btn-primary'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              USD ($)
            </button>
            <button
              type="button"
              onClick={() => setCurrency('INR')}
              className={`px-2.5 py-1 rounded text-xs font-mono-tech font-semibold transition-all ${
                currency === 'INR'
                  ? 'pip-btn-primary'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              INR (₹)
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-md text-xs font-mono-tech font-semibold border transition-all ${
                filter === tab.id
                  ? 'pip-badge shadow-sm'
                  : 'bg-black/40 border-white/10 text-slate-400 hover:text-white hover:border-white/25'
              }`}
            >
              {tab.label} [{tab.count}]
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
                  {/* Top Telemetry Row */}
                  <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono-tech px-2 py-0.5 rounded bg-black/60 border border-white/10 text-slate-300">
                        {product.sku}
                      </span>
                      <span className="text-[11px] font-mono-tech text-slate-400">
                        {product.version}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {product.status === 'available' ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech uppercase px-2 py-0.5 rounded pip-badge">
                          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                          READY
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech uppercase px-2 py-0.5 rounded bg-amber-500/15 border border-amber-400/40 text-amber-300">
                          <Sparkles className="w-2.5 h-2.5" />
                          EARLY_ACCESS
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Price */}
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-lg font-bold text-white group-hover:pip-text-accent transition-colors leading-snug">
                      {product.title}
                    </h3>
                    <div className="shrink-0 text-right">
                      <div className="text-xl font-mono-tech font-extrabold pip-glow-text">
                        {formatPrice(product, 'personal')}
                      </div>
                      <div className="text-[10px] font-mono-tech text-slate-400">PERSONAL</div>
                    </div>
                  </div>

                  <p className="text-xs font-medium text-slate-300 mb-3 leading-relaxed">
                    {product.tagline}
                  </p>
                  <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Deliverables */}
                  <div className="bg-black/40 border border-white/10 rounded-lg p-3.5 mb-5">
                    <div className="text-[10px] font-mono-tech uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                      <PackageCheck className="w-3.5 h-3.5 pip-text-accent" />
                      <span>PACKAGE_CONTENTS</span>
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
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-mono-tech font-bold uppercase tracking-wide pip-btn-primary transition-all"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Acquire // {formatPrice(product, 'personal')}</span>
                    </button>

                    {product.demoUrl && (
                      <a
                        href={product.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-lg bg-black/60 hover:bg-black border border-white/15 text-xs font-mono-tech text-slate-200 transition-colors"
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

      {/* Acquisition / Checkout Terminal Modal */}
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
                  <div className="flex items-center gap-2 text-[11px] font-mono-tech pip-text-accent mb-1">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>ACQUISITION_TERMINAL // {selectedProduct.sku}</span>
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

              {/* License Tier Selector */}
              <div className="mb-5">
                <label className="block text-[11px] font-mono-tech uppercase text-slate-400 mb-2">
                  SELECT_LICENSE_TIER
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setLicenseTier('personal')}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      licenseTier === 'personal'
                        ? 'pip-badge'
                        : 'bg-black/40 border-white/10 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <div className="text-xs font-mono-tech font-bold">PERSONAL</div>
                    <div className="text-lg font-mono-tech font-extrabold mt-0.5">
                      {formatPrice(selectedProduct, 'personal')}
                    </div>
                    <div className="text-[11px] opacity-80">1 developer, personal/learning use</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLicenseTier('commercial')}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      licenseTier === 'commercial'
                        ? 'pip-badge'
                        : 'bg-black/40 border-white/10 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <div className="text-xs font-mono-tech font-bold">COMMERCIAL / TEAM</div>
                    <div className="text-lg font-mono-tech font-extrabold mt-0.5">
                      {formatPrice(selectedProduct, 'commercial')}
                    </div>
                    <div className="text-[11px] opacity-80">Client &amp; production team projects</div>
                  </button>
                </div>
              </div>

              {/* Direct Checkout Link or Instant License Request */}
              {selectedProduct.checkoutUrl ? (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-300 flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 pip-text-accent shrink-0" />
                    <span>
                      Instant archive download ({selectedProduct.version}) delivered after checkout.
                    </span>
                  </div>
                  <a
                    href={selectedProduct.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-xs font-mono-tech font-bold uppercase pip-btn-primary"
                  >
                    <span>Proceed to Checkout ({formatPrice(selectedProduct, licenseTier)})</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              ) : orderSubmitted ? (
                <div className="p-5 rounded-lg bg-black/60 border border-white/15 space-y-3 text-center">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech pip-badge px-2.5 py-1 rounded">
                    <Check className="w-3.5 h-3.5" />
                    <span>REQUISITION_LOGGED // {orderSubmitted}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Direct payment gateway link is being finalized. Click below to open your pre-filled email order to{' '}
                    <span className="pip-text-accent font-mono-tech">{personalInfo.email}</span> for immediate delivery.
                  </p>
                  <a
                    href={buildMailtoLink(selectedProduct)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-mono-tech font-bold uppercase pip-btn-primary"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Order Dispatch</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleOrderSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-mono-tech uppercase text-slate-400 mb-1.5">
                      DELIVERY_EMAIL *
                    </label>
                    <input
                      type="email"
                      required
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/15 text-sm text-white font-mono-tech focus:outline-none focus:border-current pip-text-accent"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-mono-tech font-bold uppercase pip-btn-primary"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Request Instant License</span>
                    </button>
                    <a
                      href={buildMailtoLink(selectedProduct)}
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-black/60 border border-white/15 hover:border-white/35 text-xs font-mono-tech text-slate-200"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email Directly</span>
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
