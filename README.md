<div align="center">
<img width="1200" height="475" alt="MangaHubBanner" src="https://i.ibb.co/MxkCSK0w/Annotation-2025-10-26-055832.png" />
</div>

# 🌟 Overview
**MangaHub** is a premium, privacy-focused manga discovery and reading platform. It empowers users by allowing them to connect their own providers via a flexible configuration system. Specializing in high-performance reading experiences, it brings together content from top manga sources using the Consumet API architecture. Whether you're tracking the latest hits or diving into all-time classics, MangaHub is your ultimate companion for digital reading.

# ✨ Features
*   **🌍 Decentralized Connectivity:** No hardcoded endpoints. Connect your own Manga API provider and CORS proxy for ultimate control and privacy.
*   **🤖 AI Manga Buddy:** Powered by **Google Gemini**, featuring a real-time assistant that provides recommendations, character deep-dives, and plot summaries.
*   **🔍 Universal Search:** Intelligent search functionality to find titles instantly across your configured providers.
*   **📖 Advanced Reader:** A seamless reading experience with support for **Long Strip** and **Paginated** modes, plus custom zoom levels.
*   **📱 Mobile First:** Fully responsive design that looks stunning on desktops, tablets, and smartphones.
*   **🎨 Modern UI:** Sleek, high-performance interface with dark/light mode support, glass-morphism effects, and smooth transitions.

# 🛠️ Built With
| Category | Technology |
| :--- | :--- |
| **Frontend** | React 19, TypeScript |
| **Styling** | Tailwind CSS |
| **AI Engine** | Google Gemini API (@google/genai) |
| **Data Source** | Consumet API (Self-hosted or Public) |
| **Configuration** | LocalStorage Persistence |

# ⚙️ MangaHub API Configuration
```typescript
/**
 * 🔒 MangaHub API Configuration
 * -----------------------------
 * This app uses dynamic configuration to protect sensitive data.
 * You can set these via the in-app Setup View (Cog icon).
 *
 * 👉 Required Settings:
 * 1. MANGA_API_BASE_URL: Your Consumet-compatible API instance.
 * 2. MANGA_CORS_PROXY_URL: A Cloudflare Worker or similar proxy to bypass image CORS.
 * 3. process.env.API_KEY: Your Google Gemini API Key.
 *
 * 🌍 Useful Resources:
 * - Consumet API Docs: https://docs.consumet.org/
 * - Gemini API Key: https://ai.google.dev/
 * - Cloudflare Workers: `add proxy here`
 */
```

# 🚀 Run Locally
### Prerequisites: Node.js
1. **Clone the repository**
   ```bash
   git clone https://github.com/miankhizarr-projects/MangaHub.git
   cd MangaHub
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Environment Setup**
   *   Ensure your `API_KEY` for Gemini is available in your environment variables.
4. **Run the app**
   ```bash
   npm run dev
   ```

# 🌐 Deployment Options
### 🖤 Vercel
Host your own instance on Vercel
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmiankhizarr-projects%2FMangaHub)

### 💙 Render
[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

### 💚 Netlify
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/miankhizarr-projects/MangaHub)

# 📁 Project Structure
```text
├── components/          # Reusable UI components (Cards, Reader, AI assistant, Setup)
├── icons/               # Custom SVG icon components
├── services/            # API interaction logic (Manga fetchers)
├── types/               # TypeScript interfaces for API data and state
├── constants.ts         # Configuration getters and defaults
├── App.tsx              # Main application logic and routing
└── index.tsx            # React entry point
```

# 📜 License
Distributed under the MIT License. See `LICENSE` for more information.

# 🙌 Credits
*   Data architecture inspired by the **Consumet API**.
*   Built with ❤️ by **Mian Khizar**.

<div align="center">
<br/>
<a href="#-overview">⬆ Back to top</a>
</div>