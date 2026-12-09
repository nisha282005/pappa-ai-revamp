import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Pages other than Home are split into their own chunks (see src/routes.jsx).
 * When a visitor lands directly on one of them, its chunk would only be requested
 * after the main bundle has run. This adds a tiny inline script to index.html that
 * starts downloading the current page's chunk straight away, in parallel.
 */
function preloadRouteChunk() {
  const PAGES = {
    '/features': 'src/pages/Features/Features.jsx',
    '/about': 'src/pages/About/About.jsx',
    '/how-it-works': 'src/pages/HowItWorks/HowItWorks.jsx',
    '/faq': 'src/pages/FAQ/FAQ.jsx',
    '/contact': 'src/pages/Contact/Contact.jsx',
  };
  return {
    name: 'preload-route-chunk',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const map = {};
        for (const chunk of Object.values(ctx.bundle)) {
          if (chunk.type !== 'chunk' || !chunk.facadeModuleId) continue;
          const id = chunk.facadeModuleId.replace(/\\/g, '/');
          for (const [route, file] of Object.entries(PAGES)) {
            if (id.endsWith(file)) map[route] = '/' + chunk.fileName;
          }
        }
        const script =
          `<script>(function(){var m=${JSON.stringify(map)};` +
          `var p=location.pathname.replace(/\\/+$/,'')||'/';var u=m[p];if(!u)return;` +
          `var l=document.createElement('link');l.rel='modulepreload';l.href=u;document.head.appendChild(l);})();</script>`;
        return html.replace('</head>', `  ${script}\n</head>`);
      },
    },
  };
}

/**
 * Early downloads for what the first screen needs, added to index.html at build time: the brand
 * font weights used above the fold, on every page. Without this the font is only found after the
 * CSS is parsed, and text can re-wrap when it swaps in (a layout shift).
 * On the Home page it also preloads the hero frame shown first (see the comment in the handler).
 */
function preloadAboveTheFold() {
  const FONT_WEIGHTS = ['500', '600', '700', '800'];
  return {
    name: 'preload-above-the-fold',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const fonts = Object.values(ctx.bundle)
          .filter((f) => f.type === 'asset' && /plus-jakarta-sans-latin-(\d+)-normal-[^/]*\.woff2$/.test(f.fileName))
          .filter((f) => FONT_WEIGHTS.includes(f.fileName.match(/latin-(\d+)-normal/)[1]))
          .map((f) => `<link rel="preload" href="/${f.fileName}" as="font" type="font/woff2" crossorigin>`);
        // Home only: the hero frame that is on screen first (the largest paint). It mirrors Hero.jsx:
        // the 9:16 files on phones and portrait tablets (same media query as Hero.jsx); the first frame (the video's poster), or the last
        // frame when reduced motion is on.
        const heroPreload =
          `<script>(function(){var p=location.pathname.replace(/\\/+$/,'')||'/';if(p!=='/')return;` +
          `var n=matchMedia('(max-width: 767px), (orientation: portrait) and (max-width: 1199px)').matches,s=matchMedia('(prefers-reduced-motion: reduce)').matches;` +
          `var l=document.createElement('link');l.rel='preload';l.as='image';l.fetchPriority='high';` +
          `l.href='/videos/hero/hero-film-'+(n?'916-':'1080-')+(s?'last':'first')+'.webp';document.head.appendChild(l);})();</script>`;
        return html.replace('</head>', `  ${fonts.join('\n  ')}\n  ${heroPreload}\n</head>`);
      },
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    preloadRouteChunk(),
    preloadAboveTheFold(),
  ],
  build: {
    // Modern browsers only (smaller output, no legacy transforms).
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // Libraries change far less often than the site's own code. Keeping them in
        // their own files means a site update doesn't make returning visitors
        // download React or the animation library again.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/.test(id)) return 'react';
          if (/[\\/]node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'motion';
          if (/[\\/]node_modules[\\/]lucide-react[\\/]/.test(id)) return 'icons';
          return undefined;
        },
      },
    },
  },
})
