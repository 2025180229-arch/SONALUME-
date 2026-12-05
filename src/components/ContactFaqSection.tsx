import { useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown, Mail, MessageCircle, Send } from 'lucide-react';
import type { SiteConfig } from '../config/siteConfig';
import { SocialPlatformIcon } from './SocialIcons';

interface ContactFaqSectionProps {
  config: SiteConfig;
}

export function ContactFaqSection({ config }: ContactFaqSectionProps) {
  const { contact, social } = config;
  const [openFaqId, setOpenFaqId] = useState<string | null>(contact.faqs[0]?.id ?? null);

  // Contact Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const rawDigits = contact.whatsappNumber.replace(/[^0-9]/g, '');
  const normalizedWhatsappDigits = rawDigits.startsWith('0')
    ? `60${rawDigits.slice(1)}`
    : rawDigits;
  const whatsappUrl = `https://wa.me/${normalizedWhatsappDigits || '601126770268'}?text=${encodeURIComponent(
    contact.whatsappPrefill
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#F3ECE1] border-t border-[#E3D7C7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Contact Channels & Interactive FAQ Accordion */}
          <div className="lg:col-span-6 space-y-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C67A28] mb-3">
                {contact.kicker}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-medium text-[#261D17] tracking-tight leading-[1.15] mb-3"
                style={{ textWrap: 'balance' }}
              >
                {contact.heading}
              </h2>
              <p className="text-base text-[#5C4738] leading-relaxed mb-6">
                {contact.description}
              </p>

              {/* Direct Contact Actions */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAF6F0] border border-[#E3D7C7] hover:border-[#C67A28] text-xs font-medium text-[#261D17] transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4 text-[#C67A28]" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#261D17] hover:bg-[#3B2E25] text-[#FAF6F0] text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#E5A95E]" aria-hidden="true" />
                  <span>{contact.whatsappLabel}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {social.links.map((item) => (
                  <a
                    key={item.platform}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="w-9 h-9 rounded-full bg-[#FAF6F0] border border-[#E3D7C7] hover:border-[#C67A28] flex items-center justify-center text-[#5C4738] hover:text-[#261D17] transition-colors"
                  >
                    <SocialPlatformIcon platform={item.platform} className="w-4 h-4" />
                  </a>
                ))}
                <span className="text-xs text-[#6F5D4F] ml-1">{contact.responseNote}</span>
              </div>
            </div>

            {/* Interactive FAQ Accordion */}
            <div>
              <h3 className="font-display text-2xl font-medium text-[#261D17] mb-4">
                {contact.faqHeading}
              </h3>

              <div className="divide-y divide-[#D5C3AA] border-y border-[#D5C3AA]">
                {contact.faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-medium text-[#261D17] hover:text-[#C67A28] transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#8C7562] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-4 pr-8 text-sm text-[#5C4738] leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-6">
            <div className="p-7 sm:p-9 rounded-3xl bg-[#FAF6F0] border border-[#E3D7C7]">
              <h3 className="font-display text-2xl font-medium text-[#261D17] mb-2">
                Send a message
              </h3>
              <p className="text-sm text-[#5C4738] mb-6">
                Have a question about SONALUME — ECLIPSE Edition? Send us a message directly below.
              </p>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E3D7C7] text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#C67A28]/15 text-[#C67A28] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h4 className="font-display text-xl font-medium text-[#261D17]">
                    Message received
                  </h4>
                  <p className="text-sm text-[#5C4738] max-w-md mx-auto">
                    Thank you for contacting {config.brand.name}. Our team will follow up via{' '}
                    <span className="font-medium text-[#261D17]">{contact.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#261D17] text-[#FAF6F0] text-xs font-medium hover:bg-[#3B2E25] transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#261D17] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Tan"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E3D7C7] text-sm text-[#261D17] placeholder:text-[#8C7562]/70 focus:border-[#C67A28] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#261D17] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E3D7C7] text-sm text-[#261D17] placeholder:text-[#8C7562]/70 focus:border-[#C67A28] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-[#261D17] mb-1.5">
                      Topic
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Product inquiry, wholesale, or presentation feedback"
                      className="w-full h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E3D7C7] text-sm text-[#261D17] placeholder:text-[#8C7562]/70 focus:border-[#C67A28] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#261D17] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your question here..."
                      className="w-full p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E3D7C7] text-sm text-[#261D17] placeholder:text-[#8C7562]/70 focus:border-[#C67A28] focus:outline-none resize-y"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-[#A63A2B]">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full h-12 px-6 rounded-full bg-[#C67A28] hover:bg-[#B46C1F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
