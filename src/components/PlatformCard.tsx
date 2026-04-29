import type { Platform } from '../types';
import { categoryLabels, pricingLabels } from '../data/platforms';

interface PlatformCardProps {
  platform: Platform;
}

function getFaviconUrl(url: string): string {
  const domain = new URL(url).hostname;
  return `https://www.google.com/s2/favicons?domain=${domain}&size=32`;
}

export function PlatformCard({ platform }: PlatformCardProps) {
  const regionEmoji = platform.region === 'domestic' ? '🇨🇳' : '🌍';
  const faviconUrl = getFaviconUrl(platform.url);

  return (
    <a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white/80 backdrop-blur-sm rounded-2xl border border-orange-100 p-5 hover:shadow-lg hover:shadow-orange-100/50 hover:-translate-y-0.5 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
            <img
              src={faviconUrl}
              alt={`${platform.name} icon`}
              className="w-5 h-5"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
          <h3 className="text-base font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">
            {platform.name}
          </h3>
        </div>
        <span className="text-base opacity-60">{regionEmoji}</span>
      </div>

      <p className="text-sm text-gray-500 mb-4 line-clamp-2 leading-relaxed">
        {platform.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {platform.categories.map((cat) => (
          <span
            key={cat}
            className="inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-medium bg-orange-50 text-orange-600"
          >
            {categoryLabels[cat]}
          </span>
        ))}
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-medium ${
            platform.pricing === 'free'
              ? 'bg-mint-50 text-mint-600'
              : platform.pricing === 'paid'
              ? 'bg-peach-50 text-orange-600'
              : 'bg-lavender-50 text-purple-600'
          }`}
        >
          {pricingLabels[platform.pricing]}
        </span>
      </div>

      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-400">点击访问</span>
        <svg
          className="h-4 w-4 text-gray-400 group-hover:text-orange-500 transform group-hover:translate-x-0.5 transition-all"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </div>
    </a>
  );
}
