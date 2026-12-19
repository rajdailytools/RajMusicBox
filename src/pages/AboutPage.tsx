import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { CATALOG_TOOLS } from '../data/tools';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';

export function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <SeoHead
        title="About RajMusicBox — Part of RajToolBox Network"
        description="Learn about RajMusicBox, part of RajToolBox Network, founded and owned by Raj Singh Sengar. 36 free browser-local music and audio tools across 5 categories."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-[#6B5A86] dark:text-[#A99AC6] mb-6"
      >
        <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#C084FC]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#24133D] dark:text-[#F5F2FF]">About Us</span>
      </nav>

      <header className="mb-10">
        <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC]">
          Part of RajToolBox Network
        </p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
          Create Music. Edit Audio. Sound Better.
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
          RajMusicBox (<span className="font-mono text-sm">rajmusicbox.online</span>) is an
          international music, audio editing, and sound productivity platform—part of{' '}
          <strong className="text-[#24133D] dark:text-[#F5F2FF]">RajToolBox Network</strong>,
          founded and owned by{' '}
          <strong className="text-[#24133D] dark:text-[#F5F2FF]">Raj Singh Sengar</strong>.
        </p>
      </header>

      <div className="space-y-8">
        <section className="rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#24133D] dark:text-[#F5F2FF]">Our Mission</h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
            Whether you are trimming audio, converting files to lossless WAV, estimating BPM or
            musical key, generating chord progressions, recording voice memos, checking a
            microphone, or calculating sample rates and setlist lengths, you should never need a
            paid subscription or heavy desktop installer just to complete everyday audio tasks.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
            RajMusicBox brings {CATALOG_TOOLS.length} practical tools across {CATEGORIES.length}{' '}
            primary categories and {COUNTRIES.length} regional hubs into one fast, distraction-free
            browser workspace with full light and dark theme support.
          </p>
        </section>

        <section className="rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#24133D] dark:text-[#F5F2FF] mb-4">
            Who Uses RajMusicBox
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#52406E] dark:text-[#B9ADD2]">
            <div className="rounded-xl bg-[#F8F5FF] dark:bg-[#120C21] border border-[#E5DCFA] dark:border-[#2C204D] p-4">
              <h3 className="font-bold text-[#24133D] dark:text-[#F5F2FF]">
                Musicians, Singers &amp; Students
              </h3>
              <p className="mt-1.5 leading-relaxed">
                Practice with a drift-free Web Audio metronome, tune guitars with pure tones, build
                and transpose chord progressions, explore scales, and log rehearsal time locally.
              </p>
            </div>
            <div className="rounded-xl bg-[#F8F5FF] dark:bg-[#120C21] border border-[#E5DCFA] dark:border-[#2C204D] p-4">
              <h3 className="font-bold text-[#24133D] dark:text-[#F5F2FF]">
                Producers, DJs, Podcasters &amp; Engineers
              </h3>
              <p className="mt-1.5 leading-relaxed">
                Cut, trim, merge, compress, and convert audio files privately, analyze BPM/key and
                FFT spectra, detect silence, test microphones, and budget bitrate/PCM storage.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#24133D] dark:text-[#F5F2FF]">
            Privacy, Local Processing &amp; Accuracy Standards
          </h2>
          <ul className="space-y-2.5 text-sm sm:text-base text-[#52406E] dark:text-[#B9ADD2] list-disc pl-5">
            <li>
              All {CATALOG_TOOLS.length} primary tools execute directly inside your web browser
              using JavaScript and the Web Audio API—uploaded audio files stay on your device.
            </li>
            <li>
              Microphone access is strictly opt-in and only triggered inside recording, mic test,
              and noise-level tools when you press Start.
            </li>
            <li>
              We state realistic technical limits plainly: BPM and key detection rely on
              client-side signal heuristics, and browser codec support determines which compressed
              input formats decode natively.
            </li>
            <li>
              Practice logs, theme selection, and optional manual country preference stay strictly
              in your browser&apos;s local storage.
            </li>
          </ul>
        </section>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4C1D95] via-[#7C3AED] to-[#A855F7] text-white text-sm font-semibold hover:opacity-95 transition-opacity"
          >
            <span>Explore All {CATALOG_TOOLS.length} Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF] hover:border-[#7C3AED] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
