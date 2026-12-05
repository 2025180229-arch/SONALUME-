import { useState } from 'react';
import { ArrowUpRight, Share2 } from 'lucide-react';
import type { SiteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { SocialPlatformIcon } from './SocialIcons';

interface SocialGallerySectionProps {
  config: SiteConfig;
}

export function SocialGallerySection({ config }: SocialGallerySectionProps) {
  const { social, brand, product } = config;
  const [shareText, setShareText] = useState<string | null>(null);

  const handleShareBrand = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name.includes(brand.name) ? product.name : `${brand.name} — ${product.name}`,
          text: brand.slogan,
          url: shareUrl,
        });
        setShareText('Shared');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setShareText('Link copied');
      }
    } catch {
      setShareText('Ready to share');
    }
    window.setTimeout(() => setShareText(null), 2400);
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FFFFFF] border-t border-[#E3D7C7]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C67A28] mb-3">
              {social.kicker}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-medium text-[#261D17] tracking-tight leading-[1.15] mb-3"
              style={{ textWrap: 'balance' }}
            >
              {social.heading}
            </h2>
            <p className="text-base text-[#5C4738] leading-relaxed">
              {social.description}
            </p>
          </div>

          <button
            type="button"
            onClick={handleShareBrand}
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-2.5 rounded-full border border-[#E3D7C7] bg-[#FAF6F0] hover:bg-[#EFE7DC] text-xs font-semibold text-[#261D17] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-[#C67A28]" aria-hidden="true" />
            <span>{shareText ?? 'Share Product'}</span>
          </button>
        </div>

        {/* Product Films (Launch Teaser & Unboxing) */}
        {social.videos && social.videos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {social.videos.map((video) => (
              <div
                key={video.id}
                className="rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#E3D7C7] flex flex-col"
              >
                <div className="aspect-video bg-[#1E1610]">
                  <video
                    src={video.src}
                    poster={video.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  >
                    Your browser does not support embedded video playback.
                  </video>
                </div>
                <div className="px-5 py-4 border-t border-[#E3D7C7]/70">
                  <p className="font-display text-lg font-medium text-[#261D17]">{video.title}</p>
                  <p className="text-xs sm:text-sm text-[#5C4738] mt-1 leading-relaxed">
                    {video.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Featured Campaign Lookbook (2-column edge-to-edge showcase) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {social.gallery.slice(0, 4).map((post) => (
            <figure
              key={post.id}
              className="group relative rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#E3D7C7]"
            >
              <ResilientImage
                src={post.image}
                alt={post.alt}
                fallbackLabel={post.caption}
                className="w-full h-auto block group-hover:scale-[1.015] transition-transform duration-300"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#1E1610]/90 via-[#1E1610]/55 to-transparent text-[#FAF6F0] opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
                <p className="text-xs sm:text-sm font-medium leading-snug">{post.caption}</p>
                <p className="text-[11px] text-[#E5A95E] mt-0.5">{post.handle}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Studio & Lifestyle Detail Row */}
        {social.gallery.length > 4 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            {social.gallery.slice(4).map((post) => (
              <figure
                key={post.id}
                className="group relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F3ECE1] border border-[#E3D7C7]"
              >
                <ResilientImage
                  src={post.image}
                  alt={post.alt}
                  fallbackLabel={post.caption}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#1E1610]/85 via-[#1E1610]/45 to-transparent text-[#FAF6F0] opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
                  <p className="text-xs sm:text-sm font-medium leading-snug">{post.caption}</p>
                  <p className="text-[11px] text-[#E5A95E] mt-0.5">{post.handle}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {/* Follow Us Social Links Strip */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#FAF6F0] border border-[#E3D7C7] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-medium text-[#261D17]">
              {social.followHeading}
            </h3>
            <p className="text-sm text-[#5C4738] mt-1">
              Connect with {brand.name} across social platforms—every URL can be updated in site configuration.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {social.links.map((item) => (
              <a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFFFFF] border border-[#E3D7C7] hover:border-[#C67A28] text-xs font-medium text-[#261D17] transition-colors whitespace-nowrap shrink-0"
              >
                <SocialPlatformIcon platform={item.platform} className="w-4 h-4 text-[#C67A28]" />
                <span>{item.label}</span>
                <span className="text-[#8C7562] hidden sm:inline">{item.handle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8C7562]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
