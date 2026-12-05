import { Building2, Check, Cpu, HeartPulse, Zap } from 'lucide-react';
import type { SdgGoalItem, SiteConfig } from '../config/siteConfig';

interface SustainabilitySectionProps {
  config: SiteConfig;
}

function renderGoalIcon(code: SdgGoalItem['code']) {
  switch (code) {
    case 'SDG 3':
      return <HeartPulse className="w-5 h-5" aria-hidden="true" />;
    case 'SDG 7':
      return <Zap className="w-5 h-5" aria-hidden="true" />;
    case 'SDG 9':
      return <Cpu className="w-5 h-5" aria-hidden="true" />;
    case 'SDG 11':
      return <Building2 className="w-5 h-5" aria-hidden="true" />;
  }
}

export function SustainabilitySection({ config }: SustainabilitySectionProps) {
  const { sustainability } = config;

  return (
    <section id="sustainability" className="scroll-mt-24 py-20 sm:py-28 bg-[#FAF6F0] border-t border-[#E3D7C7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C67A28] mb-3">
              {sustainability.kicker}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-medium text-[#261D17] tracking-tight leading-[1.15] mb-3"
              style={{ textWrap: 'balance' }}
            >
              {sustainability.heading}
            </h2>
            <p className="text-base text-[#5C4738] leading-relaxed">
              {sustainability.description}
            </p>
          </div>

          <p className="text-xs text-[#6F5D4F] max-w-sm leading-relaxed">
            {sustainability.summaryNote}
          </p>
        </div>

        {/* 2x2 Architectural SDG Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sustainability.goals.map((goal) => (
            <article
              key={goal.id}
              className="p-7 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#E3D7C7] flex flex-col justify-between gap-6 hover:-translate-y-0.5 transition-transform duration-200"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#EFE7DC] text-[#C67A28] flex items-center justify-center shrink-0">
                    {renderGoalIcon(goal.code)}
                  </div>

                  <p className="text-xs font-medium text-[#6F5D4F] tabular-nums">
                    <span className="font-semibold text-[#261D17]">{goal.code}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>Relevance: {goal.relevance}</span>
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[#261D17] mb-2">
                    {goal.title}
                  </h3>
                  <p className="text-sm text-[#5C4738] leading-relaxed">
                    {goal.contribution}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E3D7C7]/80">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#8C7562] mb-3">
                  Product Features
                </p>
                <ul className="space-y-2">
                  {goal.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#261D17]">
                      <Check className="w-4 h-4 text-[#C67A28] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
