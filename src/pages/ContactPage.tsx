import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  Mail,
  MessageSquare,
  Send,
  User,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { FOUNDER_EMAIL, FOUNDER_NAME, PARENT_NETWORK_URL } from '../data/network';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [draftReady, setDraftReady] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const formattedBody = useMemo(
    () =>
      `Name: ${fullName.trim()}\nEmail: ${email.trim()}\nSubject: ${subject.trim()}\n\n${message.trim()}`,
    [fullName, email, subject, message]
  );

  const mailtoHref = useMemo(() => {
    const mailSubject = subject.trim() || 'RajMusicBox Inquiry';
    return `mailto:${FOUNDER_EMAIL}?subject=${encodeURIComponent(
      `[RajMusicBox] ${mailSubject}`
    )}&body=${encodeURIComponent(formattedBody)}`;
  }, [subject, formattedBody]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      setDraftReady(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      setDraftReady(false);
      return;
    }
    if (trimmedSubject.length < 3) {
      setError('Please enter a short subject (at least 3 characters).');
      setDraftReady(false);
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Please write a message of at least 10 characters.');
      setDraftReady(false);
      return;
    }

    setError('');
    setDraftReady(true);
  };

  const copyText = async (text: string, type: 'email' | 'draft') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'email') {
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 1800);
      } else {
        setCopiedDraft(true);
        window.setTimeout(() => setCopiedDraft(false), 1800);
      }
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title="Contact Us — RajMusicBox | RajToolBox Network"
        description={`Contact ${FOUNDER_NAME}, Founder of RajToolBox Network, regarding RajMusicBox music tools, guides, feedback, or inquiries at ${FOUNDER_EMAIL}.`}
        path="/contact/"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact/' },
        ]}
      />

      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-[#1B544B] dark:text-[#D8F5EE]/75 mb-6"
      >
        <Link to="/" className="hover:text-[#007D58] dark:hover:text-[#00F5A0]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#002420] dark:text-white">Contact Us</span>
      </nav>

      <header className="mb-9">
        <p className="text-xs font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0]">
          Get in Touch
        </p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white">
          Contact{' '}
          <span className="bg-gradient-to-r from-[#FF941F] to-[#FF6A00] bg-clip-text text-transparent">
            RajMusicBox
          </span>
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85 max-w-2xl">
          Have a tool request, bug report, guide suggestion, or general inquiry? Email us directly or prepare a validated message draft below.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Form Card */}
        <div className="lg:col-span-8 rounded-3xl rmb-glass p-6 sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-semibold text-[#002420] dark:text-white mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setDraftReady(false);
                  }}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/25 bg-white dark:bg-[#001E1B] px-4 py-2.5 text-sm text-[#002420] dark:text-white focus:border-[#00F5A0] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-semibold text-[#002420] dark:text-white mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setDraftReady(false);
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/25 bg-white dark:bg-[#001E1B] px-4 py-2.5 text-sm text-[#002420] dark:text-white focus:border-[#00F5A0] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm font-semibold text-[#002420] dark:text-white mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setDraftReady(false);
                }}
                placeholder="e.g. Tool Suggestion, Audio Issue, or General Question"
                className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/25 bg-white dark:bg-[#001E1B] px-4 py-2.5 text-sm text-[#002420] dark:text-white focus:border-[#00F5A0] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-semibold text-[#002420] dark:text-white mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setDraftReady(false);
                }}
                placeholder="Share details about your question, tool request, or issue..."
                className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/25 bg-white dark:bg-[#001E1B] px-4 py-3 text-sm text-[#002420] dark:text-white focus:border-[#00F5A0] focus:outline-none resize-y"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-red-600 dark:text-red-400"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </p>
            )}

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-extrabold hover:brightness-110 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Prepare Email Message</span>
            </button>
          </form>

          {/* Honest Notice + Mailto Launcher (No fake backend submission) */}
          {draftReady && (
            <div
              role="status"
              className="mt-6 rounded-2xl border-2 border-[#16E6E0]/60 bg-[#E6FCFB] dark:bg-[#002E2C] p-5 space-y-3"
            >
              <h2 className="text-sm sm:text-base font-extrabold text-[#002420] dark:text-white">
                Message Not Sent Yet — Open Your Email App to Send
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/90">
                Direct server-side email sending is not connected on this browser-only site. Your fields passed validation—click below to open a pre-filled email addressed to{' '}
                <strong className="font-mono text-[#002420] dark:text-white">{FOUNDER_EMAIL}</strong>, or copy the draft to send manually.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-xs font-extrabold hover:brightness-110 transition-all"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Email Client</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyText(formattedBody, 'draft')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#00C87A]/40 dark:border-white/20 text-xs font-bold text-[#002420] dark:text-white hover:border-[#00F5A0] cursor-pointer"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#00F5A0]" />
                      <span>Draft Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Message Draft</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Contact Info Sidebar */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-3xl rmb-glass p-6 space-y-3">
            <User className="w-5 h-5 text-[#FF941F]" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#002420] dark:text-white">
              Founder Contact
            </h2>
            <p className="text-sm font-semibold text-[#002420] dark:text-white">
              {FOUNDER_NAME}
            </p>
            <p className="text-xs leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/80">
              Founder of RajToolBox Network
            </p>
            <Link
              to="/about-founder"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline"
            >
              <span>View Founder Profile</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="rounded-3xl rmb-glass p-6 space-y-3">
            <Mail className="w-5 h-5 text-[#16E6E0]" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#002420] dark:text-white">
              Direct Email
            </h2>
            <a
              href={`mailto:${FOUNDER_EMAIL}`}
              className="block font-mono text-xs sm:text-sm font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline break-all"
            >
              {FOUNDER_EMAIL}
            </a>
            <button
              type="button"
              onClick={() => copyText(FOUNDER_EMAIL, 'email')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#B8E6D7] dark:border-[#00F5A0]/30 text-xs font-semibold text-[#002420] dark:text-[#D8F5EE] hover:border-[#00F5A0] cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#00F5A0]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
            <p className="text-xs text-[#4F7D74] dark:text-[#D8F5EE]/75 pt-1">
              Parent Network:{' '}
              <a
                href={PARENT_NETWORK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#007D58] dark:text-[#16E6E0] hover:underline inline-flex items-center gap-1"
              >
                <span>rajtoolbox.com</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </p>
          </div>

          <div className="rounded-3xl rmb-glass p-6 space-y-3">
            <MessageSquare className="w-5 h-5 text-[#F000B8]" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#002420] dark:text-white">
              Legal &amp; Policies
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-[#007D58] dark:text-[#00F5A0]">
              <li><Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:underline">Terms &amp; Conditions</Link></li>
              <li><Link to="/disclaimer" className="hover:underline">Disclaimer</Link></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
