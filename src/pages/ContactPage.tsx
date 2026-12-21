import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Mail, MessageSquare, Send } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tool Suggestion');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Please write a message of at least 10 characters so we can assist you.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleSendAnother = () => {
    setName('');
    setEmail('');
    setTopic('Tool Suggestion');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title="Contact Us — RajMusicBox"
        description="Contact RajMusicBox with feedback, bug reports, music tool ideas, or policy inquiries."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#1B544B] dark:text-[#D8F5EE]/75 mb-6">
        <Link to="/" className="hover:text-[#007D58] dark:hover:text-[#00F5A0]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#002420] dark:text-white">Contact Us</span>
      </nav>

      <header className="mb-9">
        <p className="text-xs font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0]">Get in Touch</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white">
          Contact{' '}
          <span className="bg-gradient-to-r from-[#FF941F] to-[#FF6A00] bg-clip-text text-transparent">
            RajMusicBox
          </span>
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85 max-w-2xl">
          Have an idea for a new music tool, noticed an audio issue, or have a question about our policies? Send a message below.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        <div className="lg:col-span-8 rounded-3xl rmb-glass p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#00F5A0]/20 text-[#007D58] dark:text-[#00F5A0] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-[#002420] dark:text-white">
                Message Recorded
              </h2>
              <p className="text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85 max-w-md mx-auto">
                Thank you, <span className="font-semibold text-[#002420] dark:text-white">{name}</span>. Your{' '}
                <span className="font-medium">{topic.toLowerCase()}</span> inquiry has been validated and prepared.
              </p>
              <button
                type="button"
                onClick={handleSendAnother}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-[#002420] dark:text-white mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/25 bg-white dark:bg-[#001E1B] px-4 py-2.5 text-sm text-[#002420] dark:text-white focus:border-[#00F5A0] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-[#002420] dark:text-white mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/25 bg-white dark:bg-[#001E1B] px-4 py-2.5 text-sm text-[#002420] dark:text-white focus:border-[#00F5A0] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-semibold text-[#002420] dark:text-white mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/25 bg-white dark:bg-[#001E1B] px-4 py-2.5 text-sm text-[#002420] dark:text-white focus:border-[#00F5A0] focus:outline-none"
                >
                  <option value="Tool Suggestion">Suggest a New Music Tool</option>
                  <option value="Bug Report">Report a Calculation or Audio Issue</option>
                  <option value="General Feedback">General Feedback</option>
                  <option value="Policy or Privacy">Privacy, Terms, or Advertising Question</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-[#002420] dark:text-white mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the tool, feature request, or question..."
                  className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/25 bg-white dark:bg-[#001E1B] px-4 py-3 text-sm text-[#002420] dark:text-white focus:border-[#00F5A0] focus:outline-none resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold hover:brightness-110 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-3xl rmb-glass p-6 space-y-3">
            <Mail className="w-5 h-5 text-[#16E6E0]" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#002420] dark:text-white">
              Online Platform Support
            </h2>
            <p className="text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
              RajMusicBox operates online at <span className="font-mono text-xs text-[#007D58] dark:text-[#00F5A0]">rajmusicbox.online</span>. Part of RajToolBox Network, founded and owned by Raj Singh Sengar.
            </p>
          </div>

          <div className="rounded-3xl rmb-glass p-6 space-y-3">
            <MessageSquare className="w-5 h-5 text-[#FF941F]" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#002420] dark:text-white">
              Helpful Policy Links
            </h2>
            <ul className="space-y-2 text-sm text-[#007D58] dark:text-[#00F5A0]">
              <li><Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:underline">Terms and Conditions</Link></li>
              <li><Link to="/disclaimer" className="hover:underline">Disclaimer</Link></li>
              <li><Link to="/advertising-policy" className="hover:underline">Advertising Policy</Link></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
