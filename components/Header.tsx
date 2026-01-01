
import React, { useState } from 'react';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { SearchIcon } from './icons/SearchIcon';
import { Cog6ToothIcon } from './icons/Cog6ToothIcon';
import ThemeToggleButton from './ThemeToggleButton';

interface HeaderProps {
  onSearch: (query: string) => void;
  onNavigateHome: () => void;
  isHome: boolean;
  onOpenSettings: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch, onNavigateHome, isHome, onOpenSettings }) => {
  const [query, setQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
    }
  };

  return (
    <header className="bg-secondary shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={onNavigateHome}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && onNavigateHome()}
            aria-label="Go to home page"
          >
            <BookOpenIcon className="w-8 h-8 text-highlight" />
            <h1 className="text-xl font-bold text-text-main hidden sm:block">Manga Hub</h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 bg-primary rounded-lg px-2 group focus-within:ring-2 focus-within:ring-highlight">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="bg-transparent focus:outline-none text-text-main px-2 py-1.5 w-32 sm:w-48 transition-all text-sm sm:text-base"
                aria-label="Search for manga"
              />
              <button type="submit" className="text-text-muted hover:text-text-main p-1" aria-label="Submit search">
                <SearchIcon className="w-5 h-5" />
              </button>
            </form>
            <button 
              onClick={onOpenSettings}
              className="p-2 rounded-full bg-primary hover:bg-accent text-text-muted transition-colors"
              aria-label="Open Settings"
            >
              <Cog6ToothIcon className="w-6 h-6" />
            </button>
            <ThemeToggleButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
