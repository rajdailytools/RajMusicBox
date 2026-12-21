import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { CATALOG_TOOLS } from '../data/tools';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';

export function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title="About RajMusicBox — Part of RajToolBox Network"
        description={`Learn about RajMusicBox, part of RajToolBox Network, founded and owned by Raj Singh Sengar. ${CATALOG_TOOLS.length} free browser-local music and audio tools across ${CATEGORIES.length} categories.`}
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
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
        <span className="font-semibold text-[#002420] dark:text-white">About Us</span>
      </nav>

      <header className="mb-9">
        <p className="text-xs font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0]">
          Part of RajToolBox Network
        </p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white">
          Create Music. Edit Audio.{' '}
          <span className="bg-gradient-to-r from-[#FF941F] to-[#FF6A00] bg-clip-text text-transparent">
            Sound Better.
          </span>
        </h1>
        <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
          RajMusicBox (<span className="font-mono text-sm">rajmusicbox.online</span>) is an
          international music, audio editing, and sound productivity tools platform—part of{' '}
          <strong className="text-[#002420] dark:text-white">RajToolBox Network</strong>,
          founded and owned by{' '}
          <strong className="text-[#002420] dark:text-white">Raj Singh Sengar</strong>.
        </p>
      </header>

      <div className="space-y-6">
        <section className="rounded-3xl rmb-glass p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#002420] dark:text-white">Our Mission</h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
            Whether you are converting audio, cutting MP3 clips, merging tracks, normalizing loudness,
            formatting song lyrics, estimating BPM or key, recording voice memos, or inspecting audio
            metadata, you should never need a paid subscription or heavy desktop installer.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
            RajMusicBox brings {CATALOG_TOOLS.length} practical tools across {CATEGORIES.length}{' '}
            focused categories and {COUNTRIES.length} regional hubs into one fast, local-first
            browser workspace with Dark Emerald Neon and Soft Mint Light modes.
          </p>
        </section>

        <section className="rounded-3xl rmb-glass p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#002420] dark:text-white mb-4">
            Who Uses RajMusicBox
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#1B544B] dark:text-[#D8F5EE]/85">
            <div className="rounded-2xl bg-[#E8F8F2] dark:bg-[#001E1B] border border-[#B8E6D7] dark:border-[#00F5A0]/20 p-4">
              <h3 className="font-bold text-[#002420] dark:text-white">
                Musicians, Singers &amp; Students
              </h3>
              <p className="mt-1.5 leading-relaxed">
                Practice with a drift-free metronome, tune guitars, format song lyrics, generate and
                transpose chords, explore scales, and log rehearsal sessions locally.
              </p>
            </div>
            <div className="rounded-2xl bg-[#E8F8F2] dark:bg-[#001E1B] border border-[#B8E6D7] dark:border-[#00F5A0]/20 p-4">
              <h3 className="font-bold text-[#002420] dark:text-white">
                Producers, DJs, Podcasters &amp; Engineers
              </h3>
              <p className="mt-1.5 leading-relaxed">
                Trim, cut, merge, fade, reverse, pitch-shift, normalize, and remove silence privately,
                analyze BPM/key and spectra, inspect ID3 metadata, and plan bitrates.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl rmb-glass p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#002420] dark:text-white">
            Privacy, Local Processing &amp; Accuracy Standards
          </h2>
          <ul className="space-y-2.5 text-sm sm:text-base text-[#1B544B] dark:text-[#D8F5EE]/85 list-disc pl-5">
            <li>
              All {CATALOG_TOOLS.length} tools execute directly inside your web browser using JavaScript
              and the Web Audio API—uploaded audio files never leave your device.
            </li>
            <li>
              Microphone access is strictly opt-in and only requested inside recording, mic test, and
              noise-level tools when you click Start.
            </li>
            <li>
              Saved favourites, recent searches, theme selection, practice logs, and optional region
              preference stay strictly in your browser&apos;s local storage.
            </li>
          </ul>
        </section>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold hover:brightness-110 transition-all"
          >
            <span>Explore All {CATALOG_TOOLS.length} Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full rmb-glass text-sm font-bold text-[#002420] dark:text-white hover:border-[#00F5A0] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
