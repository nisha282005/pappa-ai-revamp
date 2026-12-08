import React, { Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'framer-motion';
import PageContainer from './components/layout/PageContainer';
import { ThemeProvider } from './context/ThemeContext';
import { routes, prefetchRoutes } from './routes';

/**
 * Shown for the moment a page's code is still downloading. It keeps the page's
 * height so the footer doesn't jump up and back down (no layout shift).
 */
function PageFallback() {
  return <div className="min-h-screen w-full bg-white dark:bg-[#0B0F19]" aria-busy="true" />;
}

export default function App() {
  // After the first page has loaded, fetch the other pages' code in the background
  // (it starts on the visitor's first scroll, tap, mouse move or key press).
  useEffect(() => {
    if (document.readyState === 'complete') prefetchRoutes();
    else window.addEventListener('load', prefetchRoutes, { once: true });
    return () => window.removeEventListener('load', prefetchRoutes);
  }, []);

  return (
    // Animations use the light `m` components with only the DOM animation features loaded
    // (smaller bundle than `motion`). strict: using `motion.` anywhere throws, so it can't
    // silently pull the full library back in.
    <LazyMotion features={domAnimation} strict>
      <ThemeProvider>
        <BrowserRouter>
          <PageContainer>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                {routes.map((route) => (
                  <Route key={route.path} path={route.path} element={route.element} />
                ))}
              </Routes>
            </Suspense>
          </PageContainer>
        </BrowserRouter>
      </ThemeProvider>
    </LazyMotion>
  );
}
