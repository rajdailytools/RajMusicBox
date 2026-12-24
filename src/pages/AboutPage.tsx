import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, ExternalLink, User } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { NetworkSection } from '../components/NetworkSection';
import { CATALOG_TOOLS } from '../data/tools';
import { CATEGORIES } from '../data/categories';
import { AUDIO_GUIDES } from '../data/guides';
import {
  FOUNDER_NAME,
  PARENT_NETWORK_URL,
  RAJTOOLBOX_NETWORK,
} from '../data/network';

export function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title="About RajMusicBox — Part of RajToolBox Network"
        description={`Learn about RajMusicBox, part of RajToolBox Network, offering ${CATALOG_TOOLS.length} browser-local music and audio tools across ${CATEGORIES.length} categories plus ${AUDIO_GUIDES.length} educational guides.`}
        path="/about/"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about/' },
        ]}
      />

      <div className="max-w-4xl">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#1B544B] dark:text-[#D8F5EE]/75 mb-6"
        >
          <Link to="/" className="hover:text-[#007D58] dark:hover:text-[#00F5A0]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="font-semibold text-[#002420] dark:text-white">About</span>
        </nav>

        <header className="mb-9">
          <p className="text-xs font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0]">
            Part of RajToolBox Network
          </p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white">
            About{' '}
            <span className="bg-gradient-to-r from-[#FF941F] to-[#FF6A00] bg-clip-text text-transparent">
              RajMusicBox
            </span>
          </h1>
          <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
            RajMusicBox (<span className="font-mono text-sm">www.rajmusicbox.online</span>) is a browser-based music tools, audio utilities, and educational guides platform—part of the{' '}
            <a
              href={PARENT_NETWORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline inline-flex items-center gap-1"
            >
              <span>RajToolBox Network</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            , founded by{' '}
            <Link
              to="/about-founder"
              className="font-bold text-[#002420] dark:text-white hover:text-[#00F5A0] underline underline-offset-4"
            >
              {FOUNDER_NAME}
            </Link>
            .
          </p>
        </header>

        <div className="space-y-6">
          <section className="rounded-3xl rmb-glass p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-[#002420] dark:text-white">
              What You Can Actually Do on RajMusicBox
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
              RajMusicBox provides {CATALOG_TOOLS.length} browser-local music and audio utilities organized across {CATEGORIES.length} categories, paired with {AUDIO_GUIDES.length} educational audio guides and local Saved Tools bookmarking—no accounts, paywalls, or desktop installers required.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-sm text-[#1B544B] dark:text-[#D8F5EE]/85">
              <div className="rounded-2xl bg-[#E8F8F2] dark:bg-[#001E1B] border border-[#B8E6D7] dark:border-[#00F5A0]/20 p-4">
                <h3 className="font-bold text-[#002420] dark:text-white">
                  Audio Editing, Conversion &amp; Analysis
                </h3>
                <p className="mt-1.5 leading-relaxed">
                  Convert, trim, cut, merge, fade, reverse, pitch-shift, normalize, compress, adjust speed or volume, remove silence, detect BPM/key, visualize waveforms and FFT spectra, and inspect ID3/RIFF metadata locally.
                </p>
              </div>
              <div className="rounded-2xl bg-[#E8F8F2] dark:bg-[#001E1B] border border-[#B8E6D7] dark:border-[#00F5A0]/20 p-4">
                <h3 className="font-bold text-[#002420] dark:text-white">
                  Recording, Practice, Theory &amp; Guides
                </h3>
                <p className="mt-1.5 leading-relaxed">
                  Record voice memos with opt-in microphone access, test mics, generate tones and noise, use the metronome, guitar tuning reference, chord and key tools, lyrics formatter, duration calculators, and {AUDIO_GUIDES.length} original guides.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl rmb-glass p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-[#002420] dark:text-white">
              Local-First Privacy &amp; Honest Limits
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#1B544B] dark:text-[#D8F5EE]/85 list-disc pl-5">
              <li>
                Audio editing, conversion, analysis, and metadata parsing execute locally inside your browser using JavaScript and the Web Audio API—uploaded audio files stay on your device.
              </li>
              <li>
                Microphone access is strictly opt-in and only requested inside recording, mic test, and noise-level tools when you click Start.
              </li>
              <li>
                Saved tools, recent searches, theme mode, and practice logs are stored strictly in your browser&apos;s localStorage.
              </li>
              <li>
                This platform is strictly a tools and educational guides site—it does not host copyrighted music downloads or streaming catalogs.
              </li>
            </ul>
          </section>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold hover:brightness-110 transition-all"
            >
              <span>Explore {CATALOG_TOOLS.length} Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/guides"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full rmb-glass text-sm font-bold text-[#002420] dark:text-white hover:border-[#16E6E0] transition-colors"
            >
              Read Audio Guides
            </Link>
            <Link
              to="/about-founder"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full rmb-glass text-sm font-bold text-[#002420] dark:text-white hover:border-[#FF941F] transition-colors"
            >
              <User className="w-4 h-4 text-[#FF941F]" aria-hidden="true" />
              <span>About Founder</span>
            </Link>
            <a
              href={PARENT_NETWORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full rmb-glass text-sm font-bold text-[#007D58] dark:text-[#00F5A0] hover:border-[#00F5A0] transition-colors"
            >
              <span>RajToolBox.com</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Explore the RajToolBox Network (All 26 Websites) */}
      <div className="mt-16 pt-12 border-t border-[#CBECE0] dark:border-[#00F5A0]/15">
        <NetworkSection id="network" compactHeader />
        <p className="mt-5 text-xs text-[#4F7D74] dark:text-[#D8F5EE]/70">
          Listing covers all {RAJTOOLBOX_NETWORK.length} websites in the RajToolBox Network. Only verified URLs are linked.
        </p>
      </div>
    </div>
  );
}
