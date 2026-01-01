
import React from 'react';
import type { MangaSearchResult } from '../types';
// Fixed: Using getCorsProxyUrl instead of undefined CORS_PROXY_URL
import { getCorsProxyUrl } from '../constants';

interface MangaCardProps {
  manga: MangaSearchResult;
  onSelectManga: (id: string) => void;
}

const MangaCard: React.FC<MangaCardProps> = ({ manga, onSelectManga }) => {
  let proxiedImageUrl = '';
  if (manga.image) {
    const imageUrl = manga.image.startsWith('//') ? `https:${manga.image}` : manga.image;
    const referer = manga.headerForImage?.Referer;

    // Fixed: Using getCorsProxyUrl() function call
    // Pass the full image URL to the proxy, without stripping the protocol.
    let finalUrl = `${getCorsProxyUrl()}/${imageUrl}`;

    if (referer) {
      const headers = { Referer: referer };
      const headersQuery = `headers=${encodeURIComponent(JSON.stringify(headers))}`;
      // Append the headers query correctly, handling existing query parameters in the image URL.
      if (finalUrl.includes('?')) {
        finalUrl += `&${headersQuery}`;
      } else {
        finalUrl += `?${headersQuery}`;
      }
    }
    proxiedImageUrl = finalUrl;
  }

  const handleSelect = () => {
    // The search API returns an ID like "/manga/manga-slug/c001/".
    // The info endpoint needs just the "manga-slug".
    // We split the path and take the second non-empty part.
    const pathSegments = manga.id.split('/').filter(Boolean); // e.g., ['manga', 'manga-slug', 'c001']
    if (pathSegments.length >= 2 && pathSegments[0] === 'manga') {
      const mangaSlug = pathSegments[1];
      onSelectManga(mangaSlug);
    } else {
      console.warn(`Could not parse manga slug from ID: "${manga.id}". Using the raw ID as a fallback.`);
      onSelectManga(manga.id);
    }
  };

  return (
    <div
      className="bg-secondary rounded-lg overflow-hidden shadow-lg cursor-pointer transform hover:-translate-y-2 transition-transform duration-300 group"
      onClick={handleSelect}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => e.key === 'Enter' && handleSelect()}
      aria-label={`Select ${manga.title}`}
    >
      <div className="aspect-[2/3] w-full">
         <img 
          src={proxiedImageUrl}
          alt={manga.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-3">
        <h3 className="text-sm font-semibold text-text-main truncate group-hover:text-highlight transition-colors">{manga.title}</h3>
      </div>
    </div>
  );
};

export default MangaCard;
