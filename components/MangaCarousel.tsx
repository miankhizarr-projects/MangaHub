import React, { useRef } from 'react';
import type { MangaSearchResult } from '../types';
import MangaCard from './MangaCard';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';

interface MangaCarouselProps {
  title: string;
  mangaList: MangaSearchResult[];
  onSelectManga: (id: string) => void;
}

const MangaCarousel: React.FC<MangaCarouselProps> = ({ title, mangaList, onSelectManga }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = current.offsetWidth * 0.8;
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-text-main">{title}</h2>
        <div className="hidden sm:flex gap-2">
          <button onClick={() => scroll('left')} className="bg-secondary p-2 rounded-full hover:bg-accent transition-colors" aria-label={`Scroll left in ${title}`}>
            <ChevronLeftIcon className="w-6 h-6" />
          </button>
          <button onClick={() => scroll('right')} className="bg-secondary p-2 rounded-full hover:bg-accent transition-colors" aria-label={`Scroll right in ${title}`}>
            <ChevronRightIcon className="w-6 h-6" />
          </button>
        </div>
      </div>
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide"
      >
        {mangaList.map((manga) => (
          <div key={manga.id} className="flex-shrink-0 w-36 sm:w-48">
             <MangaCard manga={manga} onSelectManga={onSelectManga} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default MangaCarousel;
