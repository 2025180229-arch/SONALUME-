import { Star } from 'lucide-react';
import type { SiteConfig } from '../config/siteConfig';

interface ReviewsSectionProps {
  config: SiteConfig;
}

export function ReviewsSection({ config }: ReviewsSectionProps) {
  const { reviews } = config;

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C67A28] mb-3">
            {reviews.kicker}
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-medium text-[#261D17] tracking-tight leading-[1.15] mb-3"
            style={{ textWrap: 'balance' }}
          >
            {reviews.heading}
          </h2>
          <p className="text-base text-[#5C4738] leading-relaxed">
            {reviews.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.items.map((review) => (
            <article
              key={review.id}
              className="p-7 rounded-2xl bg-[#FFFFFF] border border-[#E3D7C7] flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-1 mb-5" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className={`w-4 h-4 ${
                        starIdx < review.rating
                          ? 'fill-[#C67A28] text-[#C67A28]'
                          : 'text-[#E3D7C7]'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="text-sm sm:text-[15px] text-[#261D17] leading-relaxed">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="flex items-center gap-3.5 pt-5 border-t border-[#E3D7C7]/80">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold text-[#261D17] shrink-0"
                  style={{ backgroundColor: review.avatarBg }}
                  aria-hidden="true"
                >
                  {review.avatarInitials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#261D17] truncate">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#6F5D4F] truncate">
                    {review.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
