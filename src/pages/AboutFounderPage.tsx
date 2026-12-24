import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, ExternalLink, GraduationCap, Mail, Globe2, Wrench } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { NetworkSection } from '../components/NetworkSection';
import {
  FOUNDER_EMAIL,
  FOUNDER_NAME,
  FOUNDER_PHOTO_SRC,
  FOUNDER_QUALIFICATION,
  PARENT_NETWORK_URL,
} from '../data/network';

const SITE_ORIGIN = 'https://www.rajmusicbox.online';

export function AboutFounderPage() {
  const founderSchema: Record<string, unknown>[] = [
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_ORIGIN}/about-founder/#profilepage`,
      url: `${SITE_ORIGIN}/about-founder/`,
      name: 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics',
      description:
        'Meet Raj Singh Sengar, Founder of RajToolBox Network. Learn about his background, interests in technology, website development and digital platforms.',
      mainEntity: {
        '@id': `${SITE_ORIGIN}/about-founder/#person`,
      },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_ORIGIN}/about-founder/#person`,
      name: FOUNDER_NAME,
      jobTitle: 'Founder of RajToolBox Network',
      image: `${SITE_ORIGIN}${FOUNDER_PHOTO_SRC}`,
      url: `${SITE_ORIGIN}/about-founder/`,
      email: `mailto:${FOUNDER_EMAIL}`,
      alumniOf: undefined,
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: FOUNDER_QUALIFICATION,
      },
      knowsAbout: [
        'Website Development',
        'Web Technologies',
        'Digital Platform Development',
        'Technology Innovation',
      ],
      worksFor: {
        '@id': `${SITE_ORIGIN}/#organization`,
      },
      sameAs: [PARENT_NETWORK_URL, `${SITE_ORIGIN}/`],
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'RajToolBox Network',
      url: PARENT_NETWORK_URL,
      founder: {
        '@id': `${SITE_ORIGIN}/about-founder/#person`,
      },
      email: FOUNDER_EMAIL,
      sameAs: [PARENT_NETWORK_URL, `${SITE_ORIGIN}/`],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      name: 'RajMusicBox',
      url: `${SITE_ORIGIN}/`,
      publisher: {
        '@id': `${SITE_ORIGIN}/#organization`,
      },
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title="Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics"
        description="Meet Raj Singh Sengar, Founder of RajToolBox Network. Learn about his background, interests in technology, website development and digital platforms."
        path="/about-founder/"
        ogType="profile"
        ogImage={FOUNDER_PHOTO_SRC}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about/' },
          { name: 'About Founder', path: '/about-founder/' },
        ]}
        customGraph={founderSchema}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-[#1B544B] dark:text-[#D8F5EE]/75 mb-6"
      >
        <Link to="/" className="hover:text-[#007D58] dark:hover:text-[#00F5A0]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/about" className="hover:text-[#007D58] dark:hover:text-[#00F5A0]">
          About
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#002420] dark:text-white">About Founder</span>
      </nav>

      {/* Founder Profile Hero */}
      <section className="rounded-3xl rmb-glass p-6 sm:p-10 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-10 items-center">
          {/* Exact Uploaded Photograph */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-56 sm:w-64 aspect-[3/4] rounded-3xl overflow-hidden border-[3px] border-[#00F5A0] shadow-[0_0_32px_rgba(0,245,160,0.32)] bg-[#002B25]">
              <img
                src={FOUNDER_PHOTO_SRC}
                alt="Raj Singh Sengar, Founder of RajToolBox Network (B.Sc. Physics)"
                className="w-full h-full object-cover object-top"
                loading="eager"
              />
            </div>
          </div>

          {/* Founder Bio */}
          <div className="md:col-span-8 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0]">
              Founder of RajToolBox Network
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#002420] dark:text-white leading-tight">
              {FOUNDER_NAME}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E8F8F2] dark:bg-[#001E1B] border border-[#00C87A]/45 dark:border-[#00F5A0]/45 font-bold text-[#005940] dark:text-[#00F5A0]">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                {FOUNDER_QUALIFICATION}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E8F8F2] dark:bg-[#001E1B] border border-[#16E6E0]/45 font-bold text-[#00696E] dark:text-[#16E6E0]">
                <Globe2 className="w-4 h-4" aria-hidden="true" />
                RajToolBox Network
              </span>
            </div>

            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/90 pt-1">
              <p>
                Raj Singh Sengar is the founder of RajToolBox Network, a growing collection of digital platforms focused on practical online tools, technology and useful digital resources.
              </p>
              <p>
                His interests include website development, web technologies, digital platform development and technology innovation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PARENT_NETWORK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-xs sm:text-sm font-extrabold hover:brightness-110 transition-all"
              >
                <span>Visit RajToolBox Network</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${FOUNDER_EMAIL}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full rmb-glass text-xs sm:text-sm font-bold text-[#002420] dark:text-white hover:border-[#00F5A0] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FF941F]" aria-hidden="true" />
                <span>{FOUNDER_EMAIL}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Background & Areas of Interest */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
        <article className="rounded-3xl rmb-glass p-6 space-y-2.5">
          <GraduationCap className="w-6 h-6 text-[#00C87A] dark:text-[#00F5A0]" aria-hidden="true" />
          <h2 className="text-lg font-extrabold text-[#002420] dark:text-white">Education</h2>
          <p className="text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
            Holds a <strong>{FOUNDER_QUALIFICATION}</strong> degree.
          </p>
        </article>

        <article className="rounded-3xl rmb-glass p-6 space-y-2.5">
          <Wrench className="w-6 h-6 text-[#FF941F]" aria-hidden="true" />
          <h2 className="text-lg font-extrabold text-[#002420] dark:text-white">Areas of Interest</h2>
          <p className="text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
            Website development, web technologies, digital platform development, and technology innovation.
          </p>
        </article>

        <article className="rounded-3xl rmb-glass p-6 space-y-2.5">
          <Globe2 className="w-6 h-6 text-[#16E6E0]" aria-hidden="true" />
          <h2 className="text-lg font-extrabold text-[#002420] dark:text-white">RajMusicBox &amp; Network</h2>
          <p className="text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
            RajMusicBox is one of the dedicated platforms in the RajToolBox Network, focused on music tools, audio utilities, and educational guides.
          </p>
          <div className="pt-1 flex flex-wrap gap-3 text-xs font-bold">
            <Link to="/tools" className="text-[#007D58] dark:text-[#00F5A0] hover:underline inline-flex items-center gap-1">
              Tools <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link to="/guides" className="text-[#008A8F] dark:text-[#16E6E0] hover:underline inline-flex items-center gap-1">
              Guides <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link to="/contact" className="text-[#FF7A00] dark:text-[#FF941F] hover:underline inline-flex items-center gap-1">
              Contact <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </article>
      </section>

      {/* Explore the RajToolBox Network */}
      <div className="pt-10 border-t border-[#CBECE0] dark:border-[#00F5A0]/15">
        <NetworkSection id="network" compactHeader />
      </div>
    </div>
  );
}
