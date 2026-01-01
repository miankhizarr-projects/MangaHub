
import React from 'react';
import type { MangaInfo } from '../types';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
// Fixed: Using getCorsProxyUrl instead of undefined CORS_PROXY_URL
import { getCorsProxyUrl } from '../constants';

interface MangaInfoViewProps {
  info: MangaInfo;
  onSelectChapter: (chapterId: string) => void;
  onBack: () => void;
}

const MangaInfoView: React.FC<MangaInfoViewProps> = ({ info, onSelectChapter, onBack }) => {

  let proxiedImageUrl = '';
  if (info?.image) {
      const imageUrl = info.image.startsWith('//') ? `https:${info.image}` : info.image;
      const referer = info.headerForImage?.Referer;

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

  return (
    <div className="animate-fade-in">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-text-muted hover:text-highlight transition-colors"
      >
        <ArrowLeftIcon className="w-5 h-5" />
        Back to Home
      </button>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/3 lg:w-1/4 flex-shrink-0">
          <img 
            src={proxiedImageUrl} 
            alt={info.title} 
            className="w-full rounded-lg shadow-lg object-cover"
          />
        </div>
        <div className="md:w-2/3 lg:w-3/4">
          <h2 className="text-3xl font-bold text-text-main mb-2">{info.title}</h2>
          {info.genres && info.genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                  {info.genres.map(genre => (
                      <span key={genre} className="bg-accent text-text-main text-xs font-semibold px-2.5 py-1 rounded-full">
                          {genre}
                      </span>
                  ))}
              </div>
          )}
          <p className="text-text-muted mb-6">{info.description}</p>
          
          <h3 className="text-2xl font-semibold text-text-main mb-4 border-b-2 border-accent pb-2">Chapters</h3>
          <div className="max-h-96 overflow-y-auto pr-2">
              <ul className="space-y-2">
                  {info.chapters && info.chapters.length > 0 ? (
                      info.chapters.map(chapter => (
                          <li key={chapter.id}>
                              <button
                                  onClick={() => onSelectChapter(chapter.id)}
                                  className="w-full text-left p-3 bg-secondary rounded-lg hover:bg-highlight hover:text-white transition-colors"
                              >
                                  {chapter.title}
                              </button>
                          </li>
                      ))
                  ) : (
                      <p className="text-text-muted">No chapters found.</p>
                  )}
              </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MangaInfoView;
