
export interface MangaSearchResult {
  id: string;
  title: string;
  image: string;
  url?: string;
  headerForImage?: {
    Referer: string;
  };
}

export interface MangaChapter {
  id: string;
  title: string;
  chapter: string;
}

export interface MangaInfo {
  id:string;
  title: string;
  image: string;
  description: string;
  chapters: MangaChapter[];
  genres: string[];
  headerForImage?: {
    Referer: string;
  };
}

export interface MangaPage {
  page: number;
  img: string;
  headerForImage?: {
    Referer: string;
  };
}

export interface HomePageSection {
  title: string;
  manga: MangaSearchResult[];
}