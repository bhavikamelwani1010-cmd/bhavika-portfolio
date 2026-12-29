import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
  AlertCircle,
} from 'lucide-react';
import { STUDIO_CONFIG } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ContactSection({ prefilledPackage }) {
  const [form, setForm] = useState({
    name: '',
    businessName: '',
    email: '',
    details: '',
  });
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('');
  const [waNotice, setWaNotice] = useState(false);

  useEffect(() => {
    if (prefilledPackage) {
      setForm((prev) => ({
        ...prev,
        details: prev.details.includes(prefilledPackage)
          ? prev.details
          : `Hi Bhavika! I'm interested in the ${prefilledPackage}.\n\nAbout my brand / idea: `,
      }));
    }
  }, [prefilledPackage]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Creative Inquiry — ${form.businessName || form.name || 'New Brand'}`
    );
    const body = encodeURIComponent(
      [
        `Hi Bhavika,`,
        ``,
        `Name: ${form.name}`,
        `Brand / Project: ${form.businessName || 'Not specified'}`,
        `Email: ${form.email}`,
        ``,
        `Message:`,
        `${form.details}`,
      ].join('\n')
    );
    window.location.href = `mailto:${STUDIO_CONFIG.email}?subject=${subject}&body=${body}`;
    setStatus(`Opening your email app addressed to ${STUDIO_CONFIG.email}.`);
  };

  const handleWhatsApp = () => {
    if (!STUDIO_CONFIG.whatsappConfigured) {
      setWaNotice(true);
      setTimeout(() => setWaNotice(false), 6000);
      return;
    }
    const text = encodeURIComponent(
      'Hi Bhavika! I saw your portfolio and would love to chat about a creative project.'
    );
    window.open(
      `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b-2 border-[#1C1210] bg-[#1C1210] py-20 text-[#FBF7EE] dot-grid-light md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-block border-2 border-[#1C1210] bg-[#F4A7C1] px-3.5 py-1 label-caps text-[10px] font-bold text-[#1C1210] -rotate-1">
                For Cafe &amp; Food Owners
              </span>
              <h2 className="mt-5 font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-semibold uppercase leading-[0.98] tracking-[-0.025em] text-[#FBF7EE]">
                Let&apos;s plan your
                <br />
                <span className="font-serif text-[1.15em] font-normal italic lowercase text-[#F7E072]">
                  cafe&apos;s next
                </span>
                <br />
                <span className="text-[#F4A7C1]">Instagram drop.</span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-[1.8] text-[#FBF7EE]/85">
                Run a coffee shop, bakery, restaurant, or small food business? Send a quick
                message on WhatsApp or email with your Instagram handle — I&apos;d love to
                share a few content ideas for your feed.
              </p>
              {/* Quick Package Pre-fill Chips */}
              <div className="mt-5 flex flex-wrap gap-2">
                {['Starter Pack (₹1,499)', 'Growth Pack (₹2,999)', 'Monthly Pack (₹4,999)'].map(
                  (label) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          details: `Hi Bhavika! I run a cafe/food brand and I'm interested in the ${label}.\n\nMy Instagram / idea: `,
                        }))
                      }
                      className="border border-[#F7E072]/70 bg-[#2B1D1A] px-3 py-1.5 label-caps text-[9px] font-semibold text-[#F7E072] hover:bg-[#F7E072] hover:text-[#1C1210] transition-colors"
                    >
                      + {label}
                    </button>
                  )
                )}
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-8 space-y-4">
                {/* Email Card */}
                <div className="border-2 border-[#FBF7EE] bg-[#1E4BFF] p-5 zine-shadow-yellow">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#F7E072]">
                      <Mail className="h-3.5 w-3.5" />
                      Email Directly
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1 border border-[#FBF7EE] px-2 py-0.5 text-[10px] font-bold uppercase text-[#FBF7EE] hover:bg-[#F7E072] hover:text-[#1C1210]"
                    >
                      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <a
                    href={`mailto:${STUDIO_CONFIG.email}`}
                    className="mt-2.5 inline-flex items-center gap-2 break-all font-serif text-2xl italic text-[#FBF7EE] hover:text-[#F7E072] sm:text-[26px]"
                  >
                    {STUDIO_CONFIG.email}
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                </div>

                {/* WhatsApp Placeholder Button */}
                <div className="border-2 border-[#FBF7EE] bg-[#2B1D1A] p-5">
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="flex w-full items-center justify-between border-2 border-[#1C1210] bg-[#F7E072] px-4 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#1C1210] zine-shadow-sm hover:bg-[#F4A7C1] transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <MessageCircle className="h-4 w-4" />
                      {STUDIO_CONFIG.whatsappConfigured
                        ? 'Chat on WhatsApp'
                        : 'WhatsApp (Placeholder Number)'}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </button>
                  {waNotice && (
                    <p className="mt-3 flex items-start gap-2 text-xs text-[#F7E072]">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>
                        Update <code>whatsappNumber</code> &amp; set{' '}
                        <code>whatsappConfigured: true</code> inside{' '}
                        <code>src/data/portfolioData.js</code> to activate your live WhatsApp
                        link.
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Bold Ivory Form */}
          <Reveal delay={140} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="border-2 border-[#1C1210] bg-[#FBF7EE] p-7 text-[#1C1210] zine-shadow-yellow sm:p-10"
            >
              <div className="mb-7 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#1C1210] pb-4">
                <h3 className="font-serif text-3xl italic text-[#1C1210]">
                  Send a Creative Brief
                </h3>
                <span className="bg-[#9E1B32] px-2.5 py-1 text-[9.5px] font-extrabold uppercase tracking-[0.18em] text-[#FBF7EE]">
                  Prefilled Mailto Form
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="v2-name"
                    className="block text-[10px] font-extrabold uppercase tracking-[0.18em]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="v2-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ananya Sharma"
                    className="mt-1.5 w-full border-2 border-[#1C1210] bg-[#FFFFFF] px-3.5 py-3 text-sm focus:border-[#1E4BFF] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="v2-biz"
                    className="block text-[10px] font-extrabold uppercase tracking-[0.18em]"
                  >
                    Brand / Business
                  </label>
                  <input
                    id="v2-biz"
                    type="text"
                    value={form.businessName}
                    onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                    placeholder="Cafe, bakery, boutique..."
                    className="mt-1.5 w-full border-2 border-[#1C1210] bg-[#FFFFFF] px-3.5 py-3 text-sm focus:border-[#1E4BFF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="v2-email"
                  className="block text-[10px] font-extrabold uppercase tracking-[0.18em]"
                >
                  Email Address *
                </label>
                <input
                  id="v2-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@brand.com"
                  className="mt-1.5 w-full border-2 border-[#1C1210] bg-[#FFFFFF] px-3.5 py-3 text-sm focus:border-[#1E4BFF] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="v2-details"
                  className="block text-[10px] font-extrabold uppercase tracking-[0.18em]"
                >
                  What are we making? *
                </label>
                <textarea
                  id="v2-details"
                  rows={4}
                  required
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  placeholder="Share your idea, Instagram page, or which pack caught your eye..."
                  className="mt-1.5 w-full resize-none border-2 border-[#1C1210] bg-[#FFFFFF] px-3.5 py-3 text-sm focus:border-[#1E4BFF] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="group mt-6 inline-flex w-full items-center justify-center gap-2.5 border-2 border-[#1C1210] bg-[#9E1B32] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#FBF7EE] zine-shadow zine-hover hover:bg-[#1E4BFF] sm:w-auto"
              >
                Open Email Draft
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              {status && (
                <p className="mt-4 border-2 border-[#1C1210] bg-[#F7E072] p-3 text-xs font-bold text-[#1C1210]">
                  {status}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
