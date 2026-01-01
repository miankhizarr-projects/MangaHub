
// These values are now dynamic. They can be set via Settings or Environment.
export const getApiBaseUrl = () => localStorage.getItem('MANGA_API_BASE_URL') || '';
export const getCorsProxyUrl = () => localStorage.getItem('MANGA_CORS_PROXY_URL') || '';

// Default placeholders for instructions
export const DEFAULT_MANGA_API_DOCS = "https://github.com/consumet/consumet.api";
export const DEFAULT_GEMINI_DOCS = "https://ai.google.dev/";
