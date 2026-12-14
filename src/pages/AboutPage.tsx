import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { TOOLS } from '../data/tools';
import { CATEGORIES } from '../data/categories';

export function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <SeoHead
        title="About RajMusicBox — Smart Music Tools for Everyone"
        description="Learn about RajMusicBox, our mission to provide fast, accurate, free online music calculators, rhythm tools, and audio engineering utilities."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#737373] dark:text-[#A1A1AA] mb-6">
        <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#171717] dark:text-[#F5F5F7]">About Us</span>
      </nav>

      <header className="mb-10">
        <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">About RajMusicBox</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
          Smart Music Tools for Everyone
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
          RajMusicBox (<span className="font-mono text-sm">rajmusicbox.online</span>) is an independent online platform dedicated to clean, accurate, browser-based music calculators, rhythm instruments, and audio engineering utilities.
        </p>
      </header>

      <div className="space-y-8">
        <section className="rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">Our Mission</h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
            Whether you are rehearsing scales with a metronome, tapping the tempo of a live groove, computing dotted-eighth delay times inside a DAW, looking up diatonic triads, or estimating uncompressed WAV storage before a multitrack recording session, you should never have to fight slow pages, paywalls, or cluttered downloads just to get a reliable answer.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
            RajMusicBox brings those daily music workflows together under one consistent, distraction-free interface—built to load quickly on phones, tablets, laptops, and studio monitors in both light and dark modes.
          </p>
        </section>

        <section className="rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#171717] dark:text-[#F5F5F7] mb-4">
            Who Uses RajMusicBox
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#525252] dark:text-[#A1A1AA]">
            <div className="rounded-xl bg-[#FAF8F2] dark:bg-[#121217] border border-[#EFECE5] dark:border-[#252530] p-4">
              <h3 className="font-bold text-[#171717] dark:text-[#F5F5F7]">
                Musicians, Singers &amp; Students
              </h3>
              <p className="mt-1.5 leading-relaxed">
                Practice with a drift-free Web Audio metronome, log daily rehearsal progress locally, and study musical keys and intervals with clear theory explanations.
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF8F2] dark:bg-[#121217] border border-[#EFECE5] dark:border-[#252530] p-4">
              <h3 className="font-bold text-[#171717] dark:text-[#F5F5F7]">
                Producers, DJs &amp; Audio Engineers
              </h3>
              <p className="mt-1.5 leading-relaxed">
                Measure live BPMs, convert tempo to delay milliseconds and LFO Hertz, calculate arrangement lengths from bar counts, and budget WAV disk space accurately.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
            Our Standards for Accuracy &amp; Transparency
          </h2>
          <ul className="space-y-2.5 text-sm sm:text-base text-[#525252] dark:text-[#A1A1AA] list-disc pl-5">
            <li>
              Every calculator explains the exact underlying formula and shows practical music examples so you can verify results yourself.
            </li>
            <li>
              All {TOOLS.length} tools across {CATEGORIES.length} categories execute directly in your browser using native JavaScript math and the Web Audio API.
            </li>
            <li>
              We clearly disclose when tools operate manually (such as our Music Key Calculator) and never make exaggerated claims about automated audio analysis.
            </li>
            <li>
              We respect user privacy: practice logs and preferences stay inside your browser&apos;s local storage rather than remote accounts.
            </li>
          </ul>
        </section>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white text-sm font-semibold hover:opacity-95 transition-opacity"
          >
            <span>Explore All Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
