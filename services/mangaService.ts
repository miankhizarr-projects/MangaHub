
import { getApiBaseUrl, getCorsProxyUrl } from '../constants';
import type { MangaSearchResult, MangaInfo, MangaPage, HomePageSection } from '../types';

const fetchWithProxy = async <T,>(url: string): Promise<T> => {
  const proxyBase = getCorsProxyUrl();
  const apiBase = getApiBaseUrl();

  if (!proxyBase || !apiBase) {
    throw new Error("API Configuration Missing. Please set up your provider in Settings.");
  }

  const fullUrl = `${proxyBase}/${url}`;
  const response = await fetch(fullUrl);
  
  if (!response.ok) {
    try {
      const errorData = await response.json();
      if (errorData && errorData.message) {
        throw new Error(errorData.message);
      }
    } catch (e) {
      // JSON parsing failed
    }
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

export const searchManga = async (query: string): Promise<MangaSearchResult[]> => {
  if (!query) return [];
  const apiBase = getApiBaseUrl();
  const url = `${apiBase}/manga/mangahere/${encodeURIComponent(query)}`;
  const data = await fetchWithProxy<{ results: MangaSearchResult[] }>(url);
  return data.results || [];
};

export const getMangaInfo = async (mangaId: string): Promise<MangaInfo> => {
  const apiBase = getApiBaseUrl();
  const url = `${apiBase}/manga/mangahere/info?id=${encodeURIComponent(mangaId)}`;
  return fetchWithProxy<MangaInfo>(url);
};

export const getChapterPages = async (chapterId: string): Promise<MangaPage[]> => {
  const apiBase = getApiBaseUrl();
  const url = `${apiBase}/manga/mangahere/read?chapterId=${encodeURIComponent(chapterId)}`;
  const pages = await fetchWithProxy<MangaPage[]>(url);
  return pages || [];
};

const popularTitles = {
    "Trending Now": [
        "One Piece", 
        "Jujutsu Kaisen", 
        "Chainsaw Man", 
        "Blue Lock"
    ],
    "All-Time Popular": [
        "Naruto", 
        "Attack on Titan", 
        "Berserk"
    ]
};

export const getHomePageSections = async (): Promise<HomePageSection[]> => {
  const sections = Object.keys(popularTitles) as (keyof typeof popularTitles)[];

  const allSectionsPromises = sections.map(async (sectionTitle) => {
    const titles = popularTitles[sectionTitle];
    const mangaPromises = titles.map(title => 
      searchManga(title)
        .then(results => results[0])
        .catch(() => null)
    );
    
    const mangaResults = await Promise.all(mangaPromises);
    
    return {
      title: sectionTitle,
      manga: mangaResults.filter((r): r is MangaSearchResult => r !== null),
    };
  });

  return Promise.all(allSectionsPromises);
};
