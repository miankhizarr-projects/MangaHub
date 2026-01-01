import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { getChapterPages } from '../services/mangaService';
import type { MangaPage, MangaInfo } from '../types';
import Spinner from './Spinner';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
// Fixed: Using getCorsProxyUrl instead of undefined CORS_PROXY_URL
import { getCorsProxyUrl } from '../constants';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';
import { MenuIcon } from './icons/MenuIcon';
import { XMarkIcon } from './icons/XMarkIcon';
import { ZoomInIcon } from './icons/ZoomInIcon';
import { ZoomOutIcon } from './icons/ZoomOutIcon';

type ReadingMode = 'scroll' | 'paginated';

interface MangaReaderViewProps {
  mangaInfo: MangaInfo;
  initialChapterId: string;
  onBack: () => void;
  onChapterSelect: (chapterId: string) => void;
  onError: (error: unknown, defaultMessage: string) => void;
}

const MangaReaderView: React.FC<MangaReaderViewProps> = ({ mangaInfo, initialChapterId, onBack, onChapterSelect, onError }) => {
  const [currentChapterId, setCurrentChapterId] = useState(initialChapterId);
  const [pages, setPages] = useState<MangaPage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorOccurred, setErrorOccurred] = useState(false);

  const [readingMode, setReadingMode] = useState<ReadingMode>('scroll');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [currentPage, setCurrentPage] = useState(0); // For paginated mode
  const [visiblePageInScrollMode, setVisiblePageInScrollMode] = useState(1); // For scroll mode counter
  const [showEndChapterButtons, setShowEndChapterButtons] = useState(false); // For end-of-chapter actions
  const pageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);


  const getProxiedPageUrl = (page: MangaPage): string => {
    if (!page.img) return '';
    // Fixed: Using getCorsProxyUrl() function call
    // Correctly format the URL for the proxy by stripping the protocol.
    let finalUrl = `${getCorsProxyUrl()}/${page.img.replace(/^https?:\/\//, '')}`;
    const referer = page.headerForImage?.Referer;
    if (referer) {
      const headers = { Referer: referer };
      const headersQuery = `headers=${encodeURIComponent(JSON.stringify(headers))}`;
      if (finalUrl.includes('?')) {
        finalUrl += `&${headersQuery}`;
      } else {
        finalUrl += `?${headersQuery}`;
      }
    }
    return finalUrl;
  };

  const currentChapterIndex = useMemo(() => {
    return mangaInfo.chapters.findIndex(c => c.id === currentChapterId);
  }, [mangaInfo.chapters, currentChapterId]);

  const currentChapter = useMemo(() => {
    return mangaInfo.chapters[currentChapterIndex];
  }, [mangaInfo.chapters, currentChapterIndex]);

  const hasPrevChapter = currentChapterIndex > 0;
  const hasNextChapter = currentChapterIndex < mangaInfo.chapters.length - 1;

  useEffect(() => {
    const fetchPages = async () => {
      if (!currentChapterId) return;
      setIsLoading(true);
      setErrorOccurred(false);
      setPages([]);
      setCurrentPage(0);
      setVisiblePageInScrollMode(1);
      window.scrollTo(0, 0);
      try {
        const data = await getChapterPages(currentChapterId);
        setPages(data);
      } catch (err) {
        setErrorOccurred(true);
        onError(err, 'Failed to load chapter pages. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchPages();
  }, [currentChapterId, onError]);
  
    // Effect for IntersectionObserver (page counter in scroll mode)
  useEffect(() => {
    if (readingMode !== 'scroll' || pages.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersectingEntry = entries.find(entry => entry.isIntersecting);
        if (intersectingEntry) {
          const pageNum = parseInt(intersectingEntry.target.getAttribute('data-page') || '1', 10);
          setVisiblePageInScrollMode(pageNum);
        }
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 } // Trigger when page is in the middle of the viewport
    );

    pageRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => {
      pageRefs.current.forEach(ref => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [pages, readingMode]);

  // Effect for scroll listener (end-of-chapter buttons)
  useEffect(() => {
    if (readingMode !== 'scroll') {
      setShowEndChapterButtons(false);
      return;
    }

    const handleScroll = () => {
      // Show buttons when user is within 300px of the bottom
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 300;
      setShowEndChapterButtons(isAtBottom);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [readingMode, pages]);

  const handleNextPage = useCallback(() => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(p => p + 1);
    }
  }, [currentPage, pages.length]);

  const handlePrevPage = useCallback(() => {
    if (currentPage > 0) {
      setCurrentPage(p => p - 1);
    }
  }, [currentPage]);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if(readingMode !== 'paginated') return;
        if (e.key === 'ArrowRight') {
            handleNextPage();
        } else if (e.key === 'ArrowLeft') {
            handlePrevPage();
        }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNextPage, handlePrevPage, readingMode]);

  const handleChapterSwitch = (chapterId: string) => {
    onChapterSelect(chapterId);
    setCurrentChapterId(chapterId);
  }

  const handlePrevChapter = () => {
    if (hasPrevChapter) {
      handleChapterSwitch(mangaInfo.chapters[currentChapterIndex - 1].id);
    }
  };

  const handleNextChapter = () => {
    if (hasNextChapter) {
      handleChapterSwitch(mangaInfo.chapters[currentChapterIndex + 1].id);
    }
  };

  const handleChapterSelectFromSidebar = (chapterId: string) => {
    handleChapterSwitch(chapterId);
    setIsSidebarOpen(false);
  }

  pageRefs.current = [];

  const renderPaginationControls = () => (
    <>
        <button onClick={handlePrevPage} disabled={currentPage === 0} className="absolute left-0 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 hover:bg-opacity-60 text-white p-2 rounded-full disabled:opacity-0 transition-opacity z-10 m-4">
            <ChevronLeftIcon className="w-8 h-8"/>
        </button>
        <button onClick={handleNextPage} disabled={currentPage === pages.length - 1} className="absolute right-0 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 hover:bg-opacity-60 text-white p-2 rounded-full disabled:opacity-0 transition-opacity z-10 m-4">
            <ChevronRightIcon className="w-8 h-8"/>
        </button>
    </>
  );

  return (
    <div className="animate-fade-in">
      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-80 bg-secondary shadow-lg z-[60] transform transition-transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex justify-between items-center p-4 border-b border-accent">
              <h3 className="text-lg font-bold">Chapters</h3>
              <button onClick={() => setIsSidebarOpen(false)}><XMarkIcon className="w-6 h-6"/></button>
          </div>
          <ul className="overflow-y-auto h-[calc(100%-4rem)] p-2">
              {mangaInfo.chapters.map(chapter => (
                  <li key={chapter.id}>
                      <button 
                        onClick={() => handleChapterSelectFromSidebar(chapter.id)}
                        className={`w-full text-left p-3 rounded-md text-sm transition-colors ${chapter.id === currentChapterId ? 'bg-highlight text-white' : 'hover:bg-accent'}`}
                      >
                          {chapter.title}
                      </button>
                  </li>
              ))}
          </ul>
      </div>
      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black bg-opacity-50 z-50"></div>}

      {/* Header */}
      <div className="sticky top-16 bg-primary py-2 z-30 mb-4 border-b border-accent">
        <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2">
                <button onClick={() => setIsSidebarOpen(true)} className="p-2 rounded-md hover:bg-accent"><MenuIcon className="w-6 h-6"/></button>
                <button onClick={onBack} className="flex items-center gap-2 text-text-muted hover:text-highlight transition-colors">
                    <ArrowLeftIcon className="w-5 h-5" />
                    <span className="hidden sm:inline">Info</span>
                </button>
            </div>
            
            <div className="flex-grow flex justify-center items-center gap-2 px-4 order-last sm:order-none w-full sm:w-auto">
              <button onClick={handlePrevChapter} disabled={!hasPrevChapter} className="p-2 rounded-full hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                <ChevronLeftIcon className="w-6 h-6"/>
              </button>
              <div className="text-center flex-shrink min-w-0">
                <h2 className="text-base sm:text-lg font-bold truncate text-text-main">{mangaInfo.title}</h2>
                <p className="text-xs sm:text-sm text-text-muted truncate">{currentChapter?.title}</p>
              </div>
              <button onClick={handleNextChapter} disabled={!hasNextChapter} className="p-2 rounded-full hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                <ChevronRightIcon className="w-6 h-6"/>
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-secondary p-1 rounded-lg">
                  <button onClick={() => setReadingMode('scroll')} className={`px-3 py-1 text-sm rounded-md ${readingMode === 'scroll' ? 'bg-highlight text-white' : ''}`}>Long Strip</button>
                  <button onClick={() => setReadingMode('paginated')} className={`px-3 py-1 text-sm rounded-md ${readingMode === 'paginated' ? 'bg-highlight text-white' : ''}`}>Paginated</button>
              </div>
              <div className="flex items-center gap-2 bg-secondary p-1 rounded-lg">
                  <button onClick={() => setZoomLevel(z => Math.max(0.5, z - 0.1))} className="p-1"><ZoomOutIcon className="w-5 h-5"/></button>
                  <span className="text-sm font-semibold w-16 text-center tabular-nums">
                    {pages.length > 0 ? (
                      readingMode === 'paginated' 
                      ? `${currentPage + 1} / ${pages.length}`
                      : `${visiblePageInScrollMode} / ${pages.length}`
                    ) : `0 / 0`}
                  </span>
                  <button onClick={() => setZoomLevel(z => Math.min(3, z + 0.1))} className="p-1"><ZoomInIcon className="w-5 h-5"/></button>
              </div>
            </div>
        </div>
      </div>

      {isLoading && <Spinner />}
      
      {!isLoading && !errorOccurred && pages.length === 0 && (
          <p className="text-center text-text-muted py-10">No pages found for this chapter.</p>
      )}

      {/* Content */}
      {readingMode === 'scroll' && (
        <div className="flex flex-col items-center gap-2">
            {pages.map((page, index) => (
              <img
                ref={el => { pageRefs.current[index] = el; }}
                key={page.page}
                data-page={page.page}
                src={getProxiedPageUrl(page)}
                alt={`Page ${page.page}`}
                className="max-w-full h-auto rounded-md shadow-md bg-secondary"
                style={{ transform: `scale(${zoomLevel})` }}
                loading="lazy"
              />
            ))}
             {showEndChapterButtons && (
                <div className="my-10 text-center animate-fade-in space-y-4 p-4 rounded-lg bg-secondary">
                    <p className="text-text-muted font-semibold">You've reached the end of the chapter.</p>
                    <div className="flex gap-4 justify-center">
                        <button 
                          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
                          className="bg-accent text-text-main font-bold py-2 px-6 rounded-lg hover:bg-opacity-80 transition-colors"
                        >
                            Go to Top
                        </button>
                        <button 
                          onClick={handleNextChapter}
                          disabled={!hasNextChapter}
                          className="bg-highlight text-white font-bold py-2 px-6 rounded-lg hover:bg-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next Chapter
                        </button>
                    </div>
                </div>
            )}
        </div>
      )}

      {readingMode === 'paginated' && pages.length > 0 && (
          <div className="relative flex justify-center items-start overflow-auto">
              {renderPaginationControls()}
              <div className="flex justify-center" style={{ transform: `scale(${zoomLevel})` }}>
                  <img
                    src={getProxiedPageUrl(pages[currentPage])}
                    alt={`Page ${pages[currentPage].page}`}
                    className="max-w-full h-auto rounded-md shadow-md bg-secondary"
                    loading="lazy"
                  />
              </div>
          </div>
      )}
    </div>
  );
};

export default MangaReaderView;
