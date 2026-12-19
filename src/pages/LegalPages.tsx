import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        path={path}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: title, path },
        ]}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#6B5A86] dark:text-[#A99AC6] mb-6">
        <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#C084FC]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#24133D] dark:text-[#F5F2FF]">{title}</span>
      </nav>

      <header className="mb-10">
        <p className="text-xs font-mono text-[#6B5A86] dark:text-[#A99AC6]">{updatedLabel}</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
          {intro}
        </p>
      </header>

      <div className="rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] p-6 sm:p-8 space-y-8">
        {sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#24133D] dark:text-[#F5F2FF]">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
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
      intro="RajMusicBox (rajmusicbox.online) values your privacy. Most tools on this website perform all calculations and audio synthesis directly inside your browser without requiring user accounts."
      sections={[
        {
          heading: '1. Local Browser Processing, Audio Files & Storage',
          paragraphs: [
            'All 36 primary tools on RajMusicBox—including audio editing, format conversion, BPM/key analysis, waveform and spectrum visualization, chord tools, sound generators, and studio calculators—execute locally inside your browser using JavaScript and the Web Audio API. Audio files you select for editing or analysis are not uploaded to RajMusicBox servers.',
            'Recording and live diagnostic tools (Online Voice Recorder, Microphone Test, Audio Noise Level Analyzer) request microphone permission only after you click Start. Audio captured stays inside your browser session unless you choose to download it.',
            'Certain convenience features use browser localStorage on your device: Light/Dark theme selection, optional manual country preference, recently visited tools, and Practice Time Tracker history. You can clear this data at any time through tool controls or browser settings.',
          ],
        },
        {
          heading: '2. Information You Voluntarily Submit',
          paragraphs: [
            'If you choose to reach out through our Contact Us form, only the details you enter (such as your name, email address, and message) are used to understand and respond to your inquiry. We do not sell personal contact details.',
          ],
        },
        {
          heading: '3. Cookies & Future Advertising Disclosure',
          paragraphs: [
            'RajMusicBox is designed to keep advertising unobtrusive. If display banner advertising (such as Adsterra) is enabled in the future, advertising partners may use standard browser cookies or similar technologies in accordance with their own privacy policies to deliver and measure banner ads. You may manage or block cookies using your browser preferences at any time.',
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
      intro="By accessing and using RajMusicBox (rajmusicbox.online), you agree to the following terms governing use of our online music utilities, calculators, and educational guides."
      sections={[
        {
          heading: '1. Permitted Use',
          paragraphs: [
            'All tools on RajMusicBox are provided free of charge for personal, educational, studio, and rehearsal use. You may use the calculated outputs (such as BPM readings, delay times, key signatures, and file size estimates) freely in your musical projects.',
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
            'RajMusicBox (part of RajToolBox Network, founded and owned by Raj Singh Sengar), its original SVG logo, interface design, source code, and original written guides belong to RajMusicBox. Standard mathematical formulas, musical scales, and acoustic constants are public domain musical knowledge.',
          ],
        },
        {
          heading: '4. Service Availability',
          paragraphs: [
            'We strive to keep all calculators fast, accurate, and continuously available, but the platform is provided on an "as is" and "as available" basis without guarantees of uninterrupted uptime.',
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
      intro="The tools, formulas, and educational articles published on RajMusicBox (rajmusicbox.online) are provided for general musical, production, and educational reference."
      sections={[
        {
          heading: '1. Calculation & Technical Estimates',
          paragraphs: [
            'While we verify every music theory, tempo, pitch, and uncompressed PCM audio formula carefully, real-world hardware devices, DAW clocks, compressed audio codecs, and file system headers can introduce minor variances. Always verify mission-critical studio storage margins and broadcast timing specs inside your production software.',
          ],
        },
        {
          heading: '2. Audio Playback & Hearing Safety',
          paragraphs: [
            'Tools such as the Online Metronome, Frequency to Note Converter, Music Key Calculator, and Musical Interval Calculator generate synthesized tones using your browser’s Web Audio API. Please verify your device speaker or headphone volume before starting playback to protect your hearing and studio monitors.',
          ],
        },
        {
          heading: '3. Signal Analysis Estimates & Manual Theory Tools',
          paragraphs: [
            'Our BPM Finder and Key Finder perform genuine client-side audio signal analysis (onset autocorrelation and chromagram correlation). Complex mixes, live rubato, or percussive tracks can produce half/double-time or relative-key estimates—always verify critical sessions by ear or with our manual Tap Tempo BPM Counter and Music Key Calculator.',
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
      seoDescription="Learn how RajMusicBox handles non-intrusive banner placements, user experience protection, and transparent advertising standards."
      path="/advertising-policy"
      updatedLabel="Last updated: 2026"
      intro="RajMusicBox is committed to keeping all music tools free to access while preserving a calm, dependable, and trustworthy user experience for musicians and students."
      sections={[
        {
          heading: '1. Non-Intrusive Display Banners Only',
          paragraphs: [
            'To support ongoing hosting and tool development, RajMusicBox includes designated banner slots that may display standard advertisements (such as Adsterra banners) once configured. All ad placements are clearly separated from calculator controls and interactive buttons so they never cause accidental clicks or break mobile layouts.',
          ],
        },
        {
          heading: '2. Strict Prohibition of Disruptive Ad Formats',
          paragraphs: [
            'RajMusicBox strictly prohibits popunders, forced browser redirects, auto-playing audio ads that interfere with our metronome or tone generators, and deceptive or misleading "Download" buttons.',
          ],
        },
        {
          heading: '3. Editorial & Tool Independence',
          paragraphs: [
            'Advertising never influences our mathematical formulas, music theory explanations, or educational guides. All tools remain equally accessible regardless of ad visibility.',
          ],
        },
        {
          heading: '4. Reporting an Ad Issue',
          paragraphs: [
            'If you ever encounter a broken layout or inappropriate advertisement after banner placements are activated, please notify us through our Contact Us page so we can review and address it promptly.',
          ],
        },
      ]}
    />
  );
}
