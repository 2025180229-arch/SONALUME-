import { Bluetooth, Check, LampDesk, Layers, Minimize2, ShieldCheck, Waves, X } from 'lucide-react';
import type { SiteConfig } from '../config/siteConfig';

interface WhyChooseSectionProps {
  config: SiteConfig;
}

const ICONS = [Layers, Minimize2, Bluetooth, Waves, LampDesk, ShieldCheck];

export function WhyChooseSection({ config }: WhyChooseSectionProps) {
  const { whyChoose } = config;

  return (
    <section id="why-sonalume" className="py-20 sm:py-28 bg-[#F3ECE1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C67A28] mb-3">
            {whyChoose.kicker}
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-medium text-[#261D17] tracking-tight leading-[1.15] mb-4"
            style={{ textWrap: 'balance' }}
          >
            {whyChoose.heading}
          </h2>
          <p className="text-base text-[#5C4738] leading-relaxed">
            {whyChoose.description}
          </p>
        </div>

        {/* Problem & Solution Two-Column Contrast */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-7 sm:p-8 rounded-2xl bg-[#FAF6F0] border border-[#E3D7C7] space-y-4">
            <h3 className="font-display text-xl font-medium text-[#261D17]">
              {whyChoose.problemTitle}
            </h3>
            <ul className="space-y-3">
              {whyChoose.problemPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#5C4738] leading-relaxed">
                  <X className="w-4 h-4 text-[#A63A2B] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 sm:p-8 rounded-2xl bg-[#261D17] text-[#FAF6F0] flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#E5A95E]">
                One Screen-Free Device
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-medium text-[#FAF6F0]">
                {whyChoose.solutionTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#EDE5D8]/90 leading-relaxed">
                {whyChoose.solutionSummary}
              </p>
            </div>
            <div>
              <a
                href="#shop"
                className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#C67A28] hover:bg-[#B46C1F] text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                Shop Early Bird — RM 99.90
              </a>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="rounded-3xl bg-[#FFFFFF] border border-[#E3D7C7] overflow-hidden">
          <div className="px-6 sm:px-8 py-5 border-b border-[#E3D7C7] bg-[#FAF6F0]">
            <h3 className="font-display text-xl sm:text-2xl font-medium text-[#261D17]">
              {whyChoose.comparisonHeading}
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E3D7C7] text-xs uppercase tracking-wider text-[#6F5D4F]">
                  <th className="py-4 px-6 font-semibold">Feature</th>
                  <th className="py-4 px-6 font-semibold text-[#C67A28]">SONALUME ECLIPSE</th>
                  <th className="py-4 px-6 font-semibold">
                    Buying Separate Devices (Lamp + Speaker + Phone)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3D7C7] text-sm">
                {whyChoose.comparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#FAF6F0]/60 transition-colors">
                    <td className="py-4 px-6 font-semibold text-[#261D17]">{row.feature}</td>
                    <td className="py-4 px-6 text-[#261D17]">
                      <span className="inline-flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#C67A28] shrink-0" aria-hidden="true" />
                        <span>{row.sonalume}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-[#6F5D4F]">
                      <span className="inline-flex items-center gap-2">
                        <X className="w-4 h-4 text-[#A63A2B] shrink-0" aria-hidden="true" />
                        <span>{row.separate}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 6 Core Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChoose.reasons.map((reason, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={reason.id}
                className="p-7 rounded-2xl bg-[#FAF6F0] border border-[#E3D7C7] hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EFE7DC] text-[#C67A28] flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-medium text-[#261D17] mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-[#5C4738] leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
