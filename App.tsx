
import React, { useState, useCallback, useEffect } from 'react';
import SearchView from './components/SearchView';
import MangaInfoView from './components/MangaInfoView';
import MangaReaderView from './components/MangaReaderView';
import SetupView from './components/SetupView';
import AIAssistant from './components/AIAssistant';
import { getMangaInfo, searchManga } from './services/mangaService';
import type { MangaInfo, MangaSearchResult } from './types';
import Spinner from './components/Spinner';
import Header from './components/Header';
import Footer from './components/Footer';
import ErrorModal from './components/ErrorModal';
import { getApiBaseUrl } from './constants';

type View = 'search' | 'info' | 'reader' | 'setup';

const App: React.FC = () => {
  const [isConfigured, setIsConfigured] = useState(!!getApiBaseUrl());
  const [view, setView] = useState<View>(isConfigured ? 'search' : 'setup');
  const [selectedMangaId, setSelectedMangaId] = useState<string | null>(null);
  const [selectedMangaInfo, setSelectedMangaInfo] = useState<MangaInfo | null>(null);
  const [isMangaInfoLoading, setIsMangaInfoLoading] = useState(false);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);

  const [searchResults, setSearchResults] = useState<MangaSearchResult[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [globalError, setGlobalError] = useState<string | null>(null);

  const handleError = useCallback((error: unknown, defaultMessage: string) => {
    const message = (error as Error)?.message || defaultMessage;
    if (message.startsWith('HTTP error! status:')) {
        setGlobalError(defaultMessage);
    } else {
        setGlobalError(message);
    }
    console.error(defaultMessage, error);
  }, []);

  const clearGlobalError = () => setGlobalError(null);

  const handleSelectManga = useCallback((id: string) => {
    setSelectedMangaId(id);
    setView('info');
    window.scrollTo(0, 0);
  }, []);
  
  useEffect(() => {
    if (view === 'info' && selectedMangaId) {
      const fetchInfo = async () => {
        setIsMangaInfoLoading(true);
        setSelectedMangaInfo(null);
        try {
          const data = await getMangaInfo(selectedMangaId);
          setSelectedMangaInfo(data);
        } catch (error) {
          handleError(error, "Failed to fetch manga details. Please check your API settings.");
        } finally {
          setIsMangaInfoLoading(false);
        }
      };
      fetchInfo();
    }
  }, [view, selectedMangaId, handleError]);

  const handleSelectChapter = useCallback((id: string) => {
    setSelectedChapterId(id);
    setView('reader');
    window.scrollTo(0, 0);
  }, []);

  const handleBackToSearch = useCallback(() => {
    setView('search');
    setSelectedMangaId(null);
    setSelectedMangaInfo(null);
    setSelectedChapterId(null);
    setSearchResults(null);
    setSearchError(null);
  }, []);

  const handleBackToInfo = useCallback(() => {
    setView('info');
    setSelectedChapterId(null);
  }, []);
  
  const handleSearch = useCallback(async (query: string) => {
    if (!query.trim()) return;
    setIsSearching(true);
    setSearchError(null);
    setSearchResults(null);
    setView('search');
    try {
      const data = await searchManga(query);
       if (data.length === 0) {
        setSearchError("No results found.");
      }
      setSearchResults(data);
    } catch (err) {
      handleError(err, 'Failed to perform search. The API might be down.');
    } finally {
      setIsSearching(false);
    }
  }, [handleError]);

  const handleSetupComplete = () => {
    setIsConfigured(true);
    setView('search');
  };

  const renderContent = () => {
    if (!isConfigured || view === 'setup') {
        return <SetupView onComplete={handleSetupComplete} />;
    }

    switch (view) {
      case 'info':
        if (isMangaInfoLoading) return <Spinner />;
        if (!selectedMangaInfo) return null;
        return (
          <MangaInfoView
            info={selectedMangaInfo}
            onSelectChapter={handleSelectChapter}
            onBack={handleBackToSearch}
          />
        );
      case 'reader':
        if (!selectedChapterId || !selectedMangaInfo) return null;
        return (
          <MangaReaderView
            mangaInfo={selectedMangaInfo}
            initialChapterId={selectedChapterId}
            onBack={handleBackToInfo}
            onChapterSelect={handleSelectChapter}
            onError={handleError}
          />
        );
      case 'search':
      default:
        return <SearchView 
          onSelectManga={handleSelectManga} 
          searchResults={searchResults}
          isSearching={isSearching}
          searchError={searchError}
          onClearSearch={handleBackToSearch}
          onError={handleError}
        />;
    }
  };

  return (
    <div className="bg-primary min-h-screen text-text-main font-sans flex flex-col relative overflow-x-hidden">
      <Header 
        onSearch={handleSearch} 
        onNavigateHome={handleBackToSearch} 
        isHome={view === 'search' && !searchResults}
        onOpenSettings={() => setView('setup')}
      />
      <main className="container mx-auto p-4 md:p-8 flex-grow">{renderContent()}</main>
      <Footer />
      {globalError && <ErrorModal message={globalError} onClose={clearGlobalError} />}
      {isConfigured && <AIAssistant />}
    </div>
  );
};

export default App;
