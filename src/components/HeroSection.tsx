import { ArrowRight, PlayCircle } from 'lucide-react';
import type { SiteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  config: SiteConfig;
}

export function HeroSection({ config }: HeroSectionProps) {
  const { hero, brand } = config;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#221913] text-[#FAF6F0]"
    >
      {/* Background photography with measured contrast scrim */}
      <div className="absolute inset-0">
        <ResilientImage
          src={hero.heroImage}
          alt={hero.heroImageAlt}
          fallbackLabel={brand.name}
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1E1610]/88 via-[#1E1610]/58 to-[#1E1610]/18"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1E1610]/70 via-transparent to-[#1E1610]/25"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36 min-h-[560px] lg:min-h-[660px] flex items-center">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#E5A95E] mb-4">
            {hero.kicker}
          </p>

          <h1
            className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.08] tracking-tight text-[#FAF6F0] mb-6"
            style={{ textWrap: 'balance' }}
          >
            {hero.headline}
          </h1>

          <p className="text-base sm:text-lg text-[#EDE5D8]/90 leading-relaxed max-w-xl mb-9">
            {hero.intro}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#shop"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C67A28] hover:bg-[#B46C1F] text-white text-sm font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#features"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF6F0]/12 hover:bg-[#FAF6F0]/22 border border-[#FAF6F0]/30 text-[#FAF6F0] text-sm font-medium backdrop-blur-sm transition-colors whitespace-nowrap shrink-0"
            >
              <PlayCircle className="w-4 h-4 text-[#E5A95E]" aria-hidden="true" />
              <span>{hero.secondaryCta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
