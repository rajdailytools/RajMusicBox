import React from 'react';
import { ArrowUpRight, ExternalLink, ShieldAlert } from 'lucide-react';
import {
  PARENT_NETWORK_URL,
  RAJTOOLBOX_NETWORK,
} from '../data/network';
import { pickCardBorderClass } from './Circular3DIcon';

interface NetworkSectionProps {
  id?: string;
  compactHeader?: boolean;
}

export function NetworkSection({ id = 'network', compactHeader = false }: NetworkSectionProps) {
  return (
    <section id={id} aria-labelledby="rajtoolbox-network-heading" className="scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0]">
            Part of RajToolBox Network
          </p>
          <h2
            id="rajtoolbox-network-heading"
            className={`mt-1 font-extrabold tracking-tight text-[#002420] dark:text-white ${
              compactHeader ? 'text-2xl sm:text-3xl' : 'text-2xl sm:text-4xl'
            }`}
          >
            Explore the{' '}
            <span className="bg-gradient-to-r from-[#FF941F] to-[#FF6A00] bg-clip-text text-transparent">
              RajToolBox Network
            </span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#1B544B] dark:text-[#D8F5EE]/85 leading-relaxed">
            Discover all {RAJTOOLBOX_NETWORK.length} specialized online tool platforms across technology, music, education, health, finance, career, and everyday productivity.
          </p>
        </div>

        <a
          href={PARENT_NETWORK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-xs sm:text-sm font-extrabold shadow-[0_0_20px_rgba(0,245,160,0.35)] hover:brightness-110 transition-all whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <span>Visit RajToolBox.com</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4">
        {RAJTOOLBOX_NETWORK.map((site) => {
          const Icon = site.icon;
          const borderClass = pickCardBorderClass(site.variant);

          const inner = (
            <>
              <div className="flex items-start justify-between gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#E8F8F2] dark:bg-[#001E1B] border border-[#B8E6D7] dark:border-white/15 flex items-center justify-center text-[#007D58] dark:text-[#00F5A0] shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>

                {site.isCurrent ? (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#00F5A0]/20 text-[#005940] dark:text-[#00F5A0] border border-[#00F5A0]/40 whitespace-nowrap">
                    You&apos;re Here
                  </span>
                ) : site.url ? (
                  <ArrowUpRight
                    className="w-4 h-4 text-[#4F7D74] dark:text-[#D8F5EE]/60 group-hover:text-[#00F5A0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FF941F]/15 text-[#A65600] dark:text-[#FF941F] border border-[#FF941F]/35 whitespace-nowrap">
                    <ShieldAlert className="w-3 h-3" aria-hidden="true" />
                    Pending URL
                  </span>
                )}
              </div>

              <div className="mt-3.5 min-w-0 flex-1">
                <h3 className="text-sm sm:text-base font-extrabold text-[#002420] dark:text-white group-hover:text-[#007D58] dark:group-hover:text-[#00F5A0] transition-colors truncate">
                  {site.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/80 line-clamp-2">
                  {site.description}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#CBECE0] dark:border-white/10 flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-[#4F7D74] dark:text-[#D8F5EE]/70 truncate">
                  {site.category}
                </span>
                {site.url ? (
                  <span className="font-mono text-[#007D58] dark:text-[#16E6E0] truncate">
                    Visit →
                  </span>
                ) : (
                  <span className="font-mono text-[#A65600] dark:text-[#FF941F] truncate">
                    {site.unverifiedNote ?? 'Unavailable'}
                  </span>
                )}
              </div>
            </>
          );

          if (!site.url) {
            return (
              <div
                key={site.id}
                aria-label={`${site.name} — ${site.unverifiedNote ?? 'URL not verified'}`}
                className={`flex flex-col rounded-3xl p-4 sm:p-5 opacity-90 ${borderClass}`}
              >
                {inner}
              </div>
            );
          }

          return (
            <a
              key={site.id}
              href={site.url}
              target={site.isCurrent ? undefined : '_blank'}
              rel={site.isCurrent ? undefined : 'noopener noreferrer'}
              className={`group flex flex-col rounded-3xl p-4 sm:p-5 rmb-card-tilt ${borderClass} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F5A0]`}
            >
              {inner}
            </a>
          );
        })}
      </div>
    </section>
  );
}
