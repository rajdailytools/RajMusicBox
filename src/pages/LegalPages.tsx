import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { CATALOG_TOOLS } from '../data/tools';

interface PolicySection {
  heading: string;
  paragraphs: string[];
}

interface PolicyPageShellProps {
  title: string;
  seoTitle: string;
  seoDescription: string;
  path: string;
  updatedLabel: string;
  intro: string;
  sections: PolicySection[];
}

function PolicyPageShell({
  title,
  seoTitle,
  seoDescription,
  path,
  updatedLabel,
  intro,
  sections,
}: PolicyPageShellProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        path={path}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: title, path },
        ]}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#1B544B] dark:text-[#D8F5EE]/75 mb-6">
        <Link to="/" className="hover:text-[#007D58] dark:hover:text-[#00F5A0]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#002420] dark:text-white">{title}</span>
      </nav>

      <header className="mb-9">
        <p className="text-xs font-mono text-[#007D58] dark:text-[#00F5A0]">{updatedLabel}</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
          {intro}
        </p>
      </header>

      <div className="rounded-3xl rmb-glass p-6 sm:p-8 space-y-7">
        {sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#002420] dark:text-white">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <PolicyPageShell
      title="Privacy Policy"
      seoTitle="Privacy Policy — RajMusicBox"
      seoDescription="Read the RajMusicBox Privacy Policy to understand how our browser-based music tools handle local storage, privacy, and third-party services."
      path="/privacy-policy"
      updatedLabel="Last updated: 2026"
      intro="RajMusicBox (rajmusicbox.online) values your privacy. All tools on this website perform calculations and audio processing directly inside your browser without requiring user accounts."
      sections={[
        {
          heading: '1. Local Browser Processing, Audio Files & Storage',
          paragraphs: [
            `All ${CATALOG_TOOLS.length} primary tools on RajMusicBox—including audio editing, format conversion, fade/silence/reverse/pitch/normalize utilities, metadata inspection, BPM/key analysis, waveform and spectrum visualization, chord tools, lyrics formatting, sound generators, and studio calculators—execute locally inside your browser using JavaScript and the Web Audio API. Audio files you select for editing or analysis are not uploaded to RajMusicBox servers.`,
            'Recording and live diagnostic tools (Online Voice Recorder, Microphone Test, Audio Noise Level Analyzer) request microphone permission only after you click Start. Audio captured stays inside your browser session unless you choose to download it.',
            'Certain convenience features use browser localStorage on your device: Dark/Light theme selection, saved favourite tools, recent searches, optional manual country preference, recently visited tools, and Practice Time Tracker history. You can clear this data at any time.',
          ],
        },
        {
          heading: '2. Information You Voluntarily Submit',
          paragraphs: [
            'If you choose to reach out through our Contact Us form, only the details you enter (such as your name, email address, and message) are used to understand and respond to your inquiry. We do not sell personal contact details.',
          ],
        },
        {
          heading: '3. Cookies & Advertising Disclosure',
          paragraphs: [
            'RajMusicBox displays third-party advertising banners and scripts (such as Adsterra, Monetag, and HilltopAds) to keep all tools free. Advertising partners may use standard browser cookies or similar technologies in accordance with their own privacy policies to deliver and measure ads. You may manage or block cookies using your browser preferences at any time.',
          ],
        },
        {
          heading: '4. Children’s Privacy',
          paragraphs: [
            'RajMusicBox provides general educational music calculators suitable for learners of all ages and does not knowingly collect personal registration data from children.',
          ],
        },
        {
          heading: '5. Policy Updates',
          paragraphs: [
            'We may update this Privacy Policy periodically as we add new music utilities or update third-party integrations. Any changes will be posted directly on this page.',
          ],
        },
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <PolicyPageShell
      title="Terms and Conditions"
      seoTitle="Terms and Conditions — RajMusicBox"
      seoDescription="Review the Terms and Conditions governing your use of the online music calculators and audio tools on RajMusicBox."
      path="/terms-and-conditions"
      updatedLabel="Last updated: 2026"
      intro="By accessing and using RajMusicBox (rajmusicbox.online), you agree to the following terms governing use of our online music utilities, audio processors, and calculators."
      sections={[
        {
          heading: '1. Permitted Use',
          paragraphs: [
            'All tools on RajMusicBox are provided free of charge for personal, educational, studio, and rehearsal use. You may use the processed audio exports and calculated outputs freely in your musical projects.',
          ],
        },
        {
          heading: '2. Acceptable Conduct',
          paragraphs: [
            'You agree not to attempt to disrupt website availability, scrape or mirror the platform in an abusive manner, inject malicious scripts, or misrepresent RajMusicBox branding as your own.',
          ],
        },
        {
          heading: '3. Intellectual Property',
          paragraphs: [
            'RajMusicBox (part of RajToolBox Network, founded and owned by Raj Singh Sengar), its original SVG logo, interface design, and source code belong to RajMusicBox. Standard mathematical formulas, musical scales, and acoustic constants are public domain musical knowledge.',
          ],
        },
        {
          heading: '4. Service Availability',
          paragraphs: [
            'We strive to keep all tools fast, accurate, and continuously available, but the platform is provided on an "as is" and "as available" basis without guarantees of uninterrupted uptime.',
          ],
        },
        {
          heading: '5. Changes to These Terms',
          paragraphs: [
            'RajMusicBox may revise these Terms and Conditions as the platform grows. Continued use of the website after updates constitutes acceptance of the revised terms.',
          ],
        },
      ]}
    />
  );
}

export function DisclaimerPage() {
  return (
    <PolicyPageShell
      title="Disclaimer"
      seoTitle="Disclaimer — RajMusicBox"
      seoDescription="Important information regarding calculation accuracy, audio playback volume safety, and educational use on RajMusicBox."
      path="/disclaimer"
      updatedLabel="Last updated: 2026"
      intro="The tools and formulas published on RajMusicBox (rajmusicbox.online) are provided for general musical, audio production, and educational reference."
      sections={[
        {
          heading: '1. Calculation & Technical Estimates',
          paragraphs: [
            'While we verify every music theory, tempo, pitch, and uncompressed PCM audio formula carefully, real-world hardware devices, DAW clocks, compressed audio codecs, and file system headers can introduce minor variances. Always verify mission-critical studio specs inside your production software.',
          ],
        },
        {
          heading: '2. Audio Playback & Hearing Safety',
          paragraphs: [
            'Tools such as the Online Metronome, Tone Generator, Sound Wave Generator, and Frequency Converter generate synthesized audio via the Web Audio API. Please check your device speaker or headphone volume before playback to protect your hearing and studio monitors.',
          ],
        },
        {
          heading: '3. Signal Analysis Estimates & Manual Theory Tools',
          paragraphs: [
            'Our BPM Finder and Key Finder perform genuine client-side audio signal analysis. Complex mixes, live rubato, or percussive tracks can produce half/double-time or relative-key estimates—always verify critical sessions by ear or with our manual Tap Tempo BPM Counter and Music Key Calculator.',
          ],
        },
        {
          heading: '4. External Links',
          paragraphs: [
            'If RajMusicBox references external resources, we are not responsible for the content, availability, or privacy practices of third-party websites.',
          ],
        },
      ]}
    />
  );
}

export function AdvertisingPolicyPage() {
  return (
    <PolicyPageShell
      title="Advertising Policy"
      seoTitle="Advertising Policy — RajMusicBox"
      seoDescription="Learn how RajMusicBox handles advertising placements, user experience protection, and transparent advertising standards."
      path="/advertising-policy"
      updatedLabel="Last updated: 2026"
      intro="RajMusicBox is committed to keeping all music tools free to access while preserving a clear, dependable, and trustworthy user experience."
      sections={[
        {
          heading: '1. Clearly Separated Display Placements',
          paragraphs: [
            'To support ongoing hosting and tool development, RajMusicBox includes clearly separated advertising placements (such as Adsterra, Monetag, and HilltopAds). Slots are positioned away from core audio controls and download buttons to prevent accidental clicks.',
          ],
        },
        {
          heading: '2. Audio Tool Protection',
          paragraphs: [
            'Advertising never influences our audio DSP processing, mathematical formulas, or music theory calculations. All tools remain free and equally accessible across devices.',
          ],
        },
        {
          heading: '3. Reporting an Ad Issue',
          paragraphs: [
            'If you ever encounter a broken layout or inappropriate advertisement, please notify us through our Contact Us page so we can review and address it promptly.',
          ],
        },
      ]}
    />
  );
}
