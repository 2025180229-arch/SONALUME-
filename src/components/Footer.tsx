import { useState, type FormEvent } from 'react';
import { Check, SlidersHorizontal } from 'lucide-react';
import type { SiteConfig } from '../config/siteConfig';
import { SocialPlatformIcon } from './SocialIcons';

interface FooterProps {
  config: SiteConfig;
  onOpenEditor: () => void;
}

export function Footer({ config, onOpenEditor }: FooterProps) {
  const { brand, footer, social } = config;
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setNewsletterError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#261D17] text-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#FAF6F0]/15">
          {/* Brand Description & Social */}
          <div className="md:col-span-4 space-y-4">
            <a href="#top" className="font-display text-2xl font-semibold tracking-tight text-[#FAF6F0] inline-block">
              {brand.name}
            </a>
            <p className="text-xs font-medium text-[#E5A95E]">{brand.slogan}</p>
            <p className="text-sm text-[#EDE5D8]/80 leading-relaxed max-w-sm">
              {brand.shortDescription}
            </p>

            <div className="flex items-center gap-2.5 pt-2">
              {social.links.map((item) => (
                <a
                  key={item.platform}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="w-9 h-9 rounded-full bg-[#FAF6F0]/10 hover:bg-[#C67A28] flex items-center justify-center text-[#FAF6F0] transition-colors"
                >
                  <SocialPlatformIcon platform={item.platform} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#E5A95E]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EDE5D8]/80">
              <li><a href="#top" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">About Product</a></li>
              <li><a href="#shop" className="hover:text-white transition-colors">Shop SONALUME</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#E5A95E]">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EDE5D8]/80">
              {footer.supportLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#E5A95E]">
              {footer.newsletterHeading}
            </h3>
            <p className="text-sm text-[#EDE5D8]/80 leading-relaxed">
              {footer.newsletterDescription}
            </p>

            {newsletterSubscribed ? (
              <div className="p-3.5 rounded-xl bg-[#FAF6F0]/10 border border-[#E5A95E]/40 flex items-center gap-2.5 text-xs text-[#FAF6F0]">
                <Check className="w-4 h-4 text-[#E5A95E] shrink-0" aria-hidden="true" />
                <span>Subscribed to the {brand.name} newsletter.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address for newsletter"
                    className="flex-1 min-w-0 h-11 px-3.5 rounded-full bg-[#FAF6F0]/10 border border-[#FAF6F0]/20 text-sm text-[#FAF6F0] placeholder:text-[#EDE5D8]/50 focus:border-[#E5A95E] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-full bg-[#C67A28] hover:bg-[#B46C1F] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {newsletterError && (
                  <p role="alert" className="text-xs text-[#E5A95E]">
                    {newsletterError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Live Content Customizer */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EDE5D8]/65">
          <p>{brand.copyright}</p>

          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#FAF6F0]/20 hover:border-[#E5A95E] text-[#EDE5D8] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#E5A95E]" aria-hidden="true" />
            <span>Edit Site Content</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
