import React, { useState, useEffect } from 'react';
import { getHomePageSections, searchManga } from '../services/mangaService';
import type { MangaSearchResult, HomePageSection } from '../types';
import MangaCard from './MangaCard';
import Spinner from './Spinner';
import HeroCarousel from './HeroCarousel';
import MangaCarousel from './MangaCarousel';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';

interface SearchViewProps {
  onSelectManga: (id: string) => void;
  searchResults: MangaSearchResult[] | null;
  isSearching: boolean;
  searchError: string | null;
  onClearSearch: () => void;
  onError: (error: unknown, defaultMessage: string) => void;
}

const SearchView: React.FC<SearchViewProps> = ({ onSelectManga, searchResults, isSearching, searchError, onClearSearch, onError }) => {
  const [homePageData, setHomePageData] = useState<HomePageSection[]>([]);
  const [isHomePageLoading, setIsHomePageLoading] = useState(true);

  useEffect(() => {
    // Fetch home page data only if there's no active search
    if (!searchResults) {
      const fetchData = async () => {
        setIsHomePageLoading(true);
        try {
          const data = await getHomePageSections();
          setHomePageData(data);
        } catch (error) {
          onError(error, "Failed to load home page content. The API might be unavailable.");
        } finally {
          setIsHomePageLoading(false);
        }
      };
      fetchData();
    }
  }, [searchResults, onError]);

  if (isSearching || (isHomePageLoading && !searchResults)) {
    return <Spinner />;
  }

  if (searchResults) {
    return (
      <div className="animate-fade-in">
        <button
          onClick={onClearSearch}
          className="mb-6 flex items-center gap-2 text-text-muted hover:text-highlight transition-colors"
        >
          <ArrowLeftIcon className="w-5 h-5" />
          Back to Home
        </button>
        <h2 className="text-2xl font-bold mb-6">Search Results</h2>
        {searchResults.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {searchResults.map((manga) => (
              <MangaCard key={manga.id} manga={manga} onSelectManga={onSelectManga} />
            ))}
          </div>
        ) : (
          <p className="text-center text-text-muted py-10">{searchError || "No manga found."}</p>
        )}
      </div>
    );
  }

  const trendingManga = homePageData.find(s => s.title === "Trending Now")?.manga || [];

  return (
    <div className="animate-fade-in space-y-12">
      {trendingManga.length > 0 && <HeroCarousel mangaList={trendingManga.slice(0, 5)} onSelectManga={onSelectManga} />}
      
      <div className="space-y-10">
        {homePageData.map(section => (
          section.manga.length > 0 && (
            <MangaCarousel 
              key={section.title} 
              title={section.title} 
              mangaList={section.manga} 
              onSelectManga={onSelectManga} 
            />
          )
        ))}
      </div>
    </div>
  );
};

export default SearchView;