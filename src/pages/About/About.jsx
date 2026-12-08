import React from 'react';
import AboutBannerHero from './sections/AboutBannerHero';
import AboutIntro from './sections/AboutIntro';
import AboutBenefits from './sections/AboutBenefits';
import AboutPeople from './sections/AboutPeople';

/**
 * About Page
 * - Hero: lavender banner, "We Help Schools Run as One Connected Community"
 * - About Pappa.ai: photo + mission and vision, then four product facts
 * - Benefits: why schools love Pappa.ai (six cards)
 * - Who it's for: the five roles as portrait cards
 * (The testimonials section, AboutQuotes, is no longer shown; the file is kept.)
 * The previous version's sections (AboutHeroConnected, AboutSchoolDay, AboutRoles, AboutPrinciples,
 * AboutDemoCTA) are still in ./sections.
 */
export default function About() {
  return (
    <div className="w-full overflow-hidden bg-white font-sans transition-colors duration-200 dark:bg-[#0B0F19]">
      <AboutBannerHero />
      <AboutIntro />
      <AboutBenefits />
      <AboutPeople />
    </div>
  );
}
