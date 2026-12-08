import React, { lazy } from 'react';
import Home from './pages/Home/Home';

/*
 * Code splitting: Home is part of the main bundle (it's where most visitors land),
 * every other page is its own chunk, downloaded the first time it's needed.
 * prefetchRoutes() fetches those chunks in the background after the visitor's first
 * interaction, so later navigation still feels instant without competing with the
 * first page's loading.
 */
const loaders = {
  features: () => import('./pages/Features/Features'),
  about: () => import('./pages/About/About'),
  howItWorks: () => import('./pages/HowItWorks/HowItWorks'),
  faq: () => import('./pages/FAQ/FAQ'),
  contact: () => import('./pages/Contact/Contact'),
  privacy: () => import('./pages/PrivacyPolicy/PrivacyPolicy'),
  terms: () => import('./pages/Terms/TermsConditions'),
};

const Features = lazy(loaders.features);
const About = lazy(loaders.about);
const HowItWorks = lazy(loaders.howItWorks);
const FAQ = lazy(loaders.faq);
const Contact = lazy(loaders.contact);
const PrivacyPolicy = lazy(loaders.privacy);
const TermsConditions = lazy(loaders.terms);
// Hidden review page for the animated campus hero; not in the prefetch list or the navigation.
const HeroPreview = lazy(() => import('./pages/HeroPreview/HeroPreview'));

export function prefetchRoutes() {
  const EVENTS = ['pointerover', 'touchstart', 'scroll', 'keydown'];
  const run = () => {
    EVENTS.forEach((e) => window.removeEventListener(e, onFirstInteraction));
    const load = () => Object.values(loaders).forEach((l) => l().catch(() => {}));
    if ('requestIdleCallback' in window) window.requestIdleCallback(load, { timeout: 2000 });
    else setTimeout(load, 200);
  };
  function onFirstInteraction() {
    run();
  }
  EVENTS.forEach((e) => window.addEventListener(e, onFirstInteraction, { once: true, passive: true }));
}

export const routes = [
  {
    path: '/',
    element: <Home />,
    title: 'Home',
  },
  {
    path: '/features',
    element: <Features />,
    title: 'Features',
  },
  {
    path: '/about',
    element: <About />,
    title: 'About',
  },
  {
    path: '/how-it-works',
    element: <HowItWorks />,
    title: 'How It Works',
  },
  {
    path: '/faq',
    element: <FAQ />,
    title: 'FAQ',
  },
  {
    path: '/contact',
    element: <Contact />,
    title: 'Contact',
  },
  {
    path: '/privacy-policy',
    element: <PrivacyPolicy />,
    title: 'Privacy Policy',
  },
  {
    path: '/terms-and-conditions',
    element: <TermsConditions />,
    title: 'Terms & Conditions',
  },
  {
    path: '/hero-preview',
    element: <HeroPreview />,
    title: 'Hero Preview',
  },
];
