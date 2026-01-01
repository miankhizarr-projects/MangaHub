
import React, { useState } from 'react';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { Cog6ToothIcon } from './icons/Cog6ToothIcon';

interface SetupViewProps {
  onComplete: () => void;
}

const SetupView: React.FC<SetupViewProps> = ({ onComplete }) => {
  const [mangaUrl, setMangaUrl] = useState('');
  const [proxyUrl, setProxyUrl] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (mangaUrl && proxyUrl) {
      localStorage.setItem('MANGA_API_BASE_URL', mangaUrl.replace(/\/$/, ''));
      localStorage.setItem('MANGA_CORS_PROXY_URL', proxyUrl.replace(/\/$/, ''));
      onComplete();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 animate-fade-in">
      <div className="text-center mb-12">
        <BookOpenIcon className="w-16 h-16 text-highlight mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-text-main mb-4">Welcome to Manga Hub</h1>
        <p className="text-text-muted text-lg max-w-2xl mx-auto">
          To protect your privacy and provide flexibility, please connect your own API providers. 
          Follow the instructions below to get started.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-secondary p-6 rounded-2xl shadow-sm border border-accent">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="bg-highlight text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">1</span>
            Manga API Provider
          </h2>
          <p className="text-sm text-text-muted mb-4">
            You need a backend that aggregates manga data. We recommend using the Consumet API.
          </p>
          <a 
            href="https://github.com/consumet/consumet.api" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-highlight hover:underline text-sm font-semibold"
          >
            Learn how to deploy →
          </a>
        </div>

        <div className="bg-secondary p-6 rounded-2xl shadow-sm border border-accent">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="bg-highlight text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">2</span>
            CORS Proxy
          </h2>
          <p className="text-sm text-text-muted mb-4">
            Manga images often have CORS restrictions. A proxy worker helps load them safely.
          </p>
          <a 
            href="https://developers.cloudflare.com/workers/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-highlight hover:underline text-sm font-semibold"
          >
            Deploy a Worker →
          </a>
        </div>
      </div>

      <form onSubmit={handleSave} className="bg-secondary p-8 rounded-2xl shadow-lg space-y-6">
        <div className="flex items-center gap-2 mb-4 border-b border-accent pb-2">
          <Cog6ToothIcon className="w-5 h-5 text-text-muted" />
          <h3 className="text-lg font-bold">Connection Settings</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Manga API Base URL</label>
            <input 
              type="url" 
              placeholder="https://your-api.vercel.app"
              required
              className="w-full bg-primary border border-accent rounded-lg px-4 py-2 focus:ring-2 focus:ring-highlight outline-none"
              value={mangaUrl}
              onChange={(e) => setMangaUrl(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">CORS Proxy URL</label>
            <input 
              type="url" 
              placeholder="https://your-proxy.workers.dev"
              required
              className="w-full bg-primary border border-accent rounded-lg px-4 py-2 focus:ring-2 focus:ring-highlight outline-none"
              value={proxyUrl}
              onChange={(e) => setProxyUrl(e.target.value)}
            />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-highlight text-white font-bold py-3 rounded-xl hover:bg-red-500 transition-colors shadow-lg"
        >
          Save & Connect
        </button>
      </form>
      
      <div className="mt-12 p-6 bg-accent/20 rounded-xl border border-accent">
        <h4 className="font-bold mb-2 flex items-center gap-2 text-highlight">
           Gemini AI Features
        </h4>
        <p className="text-sm text-text-muted">
          This app supports AI recommendations. Ensure you have <code>process.env.API_KEY</code> set in your deployment environment. 
          Get your key from the <a href="https://ai.google.dev" className="underline font-bold">Google AI Studio</a>.
        </p>
      </div>
    </div>
  );
};

export default SetupView;
