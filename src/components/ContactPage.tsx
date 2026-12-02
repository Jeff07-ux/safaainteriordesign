import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { CONTACT_CONTENT } from '../data/siteData';
import { Header } from './Header';
import { EditorialReveal, SectionLabel } from './MotionPrimitives';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [referral, setReferral] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !message.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F3EAE0] text-[#171512]">
      <Header currentPath="/contact" onNavigate={onNavigate} variant="solid" />

      <main className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <EditorialReveal>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Left Inquiry Form & Direct Contact Info */}
            <div className="lg:col-span-6">
              <SectionLabel label="CONTACT" />

              <h1 className="mt-5 text-[36px] sm:text-[46px] lg:text-[54px] font-light leading-[1.1] tracking-[-0.025em] text-[#171512]">
                {CONTACT_CONTENT.heading}
              </h1>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-[#D8CCBE] py-6">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#625A50]">
                    Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_CONTENT.email}`}
                    className="mt-1.5 inline-block text-[13.5px] font-normal tracking-[0.02em] text-[#171512] hover:text-accent transition-colors break-all"
                  >
                    {CONTACT_CONTENT.email}
                  </a>
                </div>

                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#625A50]">
                    Telephone
                  </p>
                  <a
                    href={CONTACT_CONTENT.phoneHref}
                    className="mt-1.5 inline-block text-[14px] font-normal tracking-[0.03em] text-[#171512] hover:text-accent transition-colors tabular-nums"
                  >
                    {CONTACT_CONTENT.phone}
                  </a>
                </div>
              </div>

              {submitted ? (
                <div className="mt-10 rounded-[10px] bg-[#EDE2D5] p-8 sm:p-10 border border-[#D8CCBE]">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
                    <Check className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 text-2xl font-light text-[#171512]">
                    Thank you!
                  </h2>
                  <p className="mt-2 text-[14px] font-light leading-relaxed text-[#625A50]">
                    Your inquiry has been received. You may also reach us directly at{' '}
                    <a
                      href={`mailto:${CONTACT_CONTENT.email}`}
                      className="underline text-accent"
                    >
                      {CONTACT_CONTENT.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFirstName('');
                      setLastName('');
                      setEmail('');
                      setPhone('');
                      setReferral('');
                      setMessage('');
                    }}
                    className="mt-6 inline-flex items-center gap-2 text-[13px] font-normal text-[#171512] hover:text-accent transition-colors"
                  >
                    <span>Send another message</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-10 space-y-6" noValidate>
                  <div>
                    <span className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[#625A50] mb-2">
                      Name <span className="text-[#171512]">*</span>
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="sr-only">
                          First Name
                        </label>
                        <input
                          id="firstName"
                          type="text"
                          required
                          placeholder="First Name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="w-full rounded-[6px] border border-[#D8CCBE] bg-[#EDE2D5]/55 px-4 py-3 text-[14px] font-light text-[#171512] placeholder:text-[#625A50]/70 focus:border-accent focus:bg-[#F3EAE0] focus:outline-none focus:ring-1 focus:ring-accent/40 transition-colors"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="sr-only">
                          Last Name
                        </label>
                        <input
                          id="lastName"
                          type="text"
                          required
                          placeholder="Last Name"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className="w-full rounded-[6px] border border-[#D8CCBE] bg-[#EDE2D5]/55 px-4 py-3 text-[14px] font-light text-[#171512] placeholder:text-[#625A50]/70 focus:border-accent focus:bg-[#F3EAE0] focus:outline-none focus:ring-1 focus:ring-accent/40 transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[#625A50] mb-2"
                      >
                        Email <span className="text-[#171512]">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-[6px] border border-[#D8CCBE] bg-[#EDE2D5]/55 px-4 py-3 text-[14px] font-light text-[#171512] placeholder:text-[#625A50]/70 focus:border-accent focus:bg-[#F3EAE0] focus:outline-none focus:ring-1 focus:ring-accent/40 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[#625A50] mb-2"
                      >
                        Phone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-[6px] border border-[#D8CCBE] bg-[#EDE2D5]/55 px-4 py-3 text-[14px] font-light text-[#171512] placeholder:text-[#625A50]/70 focus:border-accent focus:bg-[#F3EAE0] focus:outline-none focus:ring-1 focus:ring-accent/40 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="referral"
                      className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[#625A50] mb-2"
                    >
                      How did you hear about us?
                    </label>
                    <select
                      id="referral"
                      value={referral}
                      onChange={(e) => setReferral(e.target.value)}
                      className="w-full rounded-[6px] border border-[#D8CCBE] bg-[#EDE2D5]/55 px-4 py-3 text-[14px] font-light text-[#171512] focus:border-accent focus:bg-[#F3EAE0] focus:outline-none focus:ring-1 focus:ring-accent/40 transition-colors"
                    >
                      <option value="">Select an option</option>
                      {CONTACT_CONTENT.referralOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[#625A50] mb-2"
                    >
                      Message <span className="text-[#171512]">*</span>
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-[6px] border border-[#D8CCBE] bg-[#EDE2D5]/55 px-4 py-3 text-[14px] font-light text-[#171512] placeholder:text-[#625A50]/70 focus:border-accent focus:bg-[#F3EAE0] focus:outline-none focus:ring-1 focus:ring-accent/40 transition-colors resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-[13px] font-normal text-[#8B2E2E]">
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-3 rounded-full bg-accent px-8 py-3 text-[13px] font-normal tracking-[0.03em] text-white hover:bg-accent/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>Submit</span>
                      <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                    </button>

                    <a
                      href="#/about"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/about');
                      }}
                      className="inline-flex items-center gap-2 text-[13px] font-normal text-[#625A50] hover:text-accent transition-colors"
                    >
                      <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" />
                      <span>About</span>
                    </a>
                  </div>
                </form>
              )}
            </div>

            {/* Right Architectural Photography Collage */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                {CONTACT_CONTENT.images.map((img, idx) => (
                  <div
                    key={img.src}
                    className={`overflow-hidden rounded-[10px] bg-[#EDE2D5] ${
                      idx === 0 || idx === 3 ? 'aspect-[4/3]' : 'aspect-[4/4.2]'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </EditorialReveal>
      </main>
    </div>
  );
};
