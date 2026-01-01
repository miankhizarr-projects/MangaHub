
import React, { useState, useEffect, useCallback } from 'react';
import type { MangaSearchResult } from '../types';
// Fixed: Using getCorsProxyUrl instead of undefined CORS_PROXY_URL
import { getCorsProxyUrl } from '../constants';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';

interface HeroCarouselProps {
  mangaList: MangaSearchResult[];
  onSelectManga: (id: string) => void;
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({ mangaList, onSelectManga }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSelect = (manga: MangaSearchResult) => {
    const pathSegments = manga.id.split('/').filter(Boolean);
    if (pathSegments.length >= 2 && pathSegments[0] === 'manga') {
      const mangaSlug = pathSegments[1];
      onSelectManga(mangaSlug);
    } else {
      onSelectManga(manga.id);
    }
  };

  const goToPrevious = useCallback(() => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? mangaList.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  }, [currentIndex, mangaList.length]);

  const goToNext = useCallback(() => {
    const isLastSlide = currentIndex === mangaList.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  }, [currentIndex, mangaList.length]);

  useEffect(() => {
    const timer = setTimeout(() => {
      goToNext();
    }, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex, goToNext]);

  if (!mangaList || mangaList.length === 0) {
    return null;
  }

  const currentManga = mangaList[currentIndex];
  let proxiedImageUrl = '';
  if (currentManga.image) {
    const imageUrl = currentManga.image.startsWith('//') ? `https:${currentManga.image}` : currentManga.image;
    const referer = currentManga.headerForImage?.Referer;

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
    <div className="relative w-full aspect-[2/1] md:aspect-[3/1] rounded-xl overflow-hidden shadow-2xl group">
      {/* Background Image & Gradient */}
      <div 
        style={{ backgroundImage: `url(${proxiedImageUrl})` }} 
        className="w-full h-full bg-cover bg-center transition-transform duration-500 ease-in-out transform group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 p-6 md:p-10 text-white">
        <h2 className="text-2xl md:text-4xl font-bold mb-2 drop-shadow-lg">{currentManga.title}</h2>
        <button 
          onClick={() => handleSelect(currentManga)}
          className="mt-2 bg-highlight text-white font-bold py-2 px-6 rounded-lg hover:bg-red-500 transition-colors"
        >
          Read Now
        </button>
      </div>

      {/* Controls */}
      <button onClick={goToPrevious} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/60 p-2 rounded-full transition-opacity opacity-0 group-hover:opacity-100">
        <ChevronLeftIcon className="w-6 h-6" />
      </button>
      <button onClick={goToNext} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/60 p-2 rounded-full transition-opacity opacity-0 group-hover:opacity-100">
        <ChevronRightIcon className="w-6 h-6" />
      </button>
      
      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {mangaList.map((_, index) => (
          <div 
            key={index} 
            className={`w-2 h-2 rounded-full transition-all ${currentIndex === index ? 'bg-white' : 'bg-white/50'}`} 
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
