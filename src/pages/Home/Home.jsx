import React from 'react';
import Hero from './sections/Hero';
import SchoolDayBenefits from './sections/SchoolDayBenefits';
import ConnectedPlatform from './sections/ConnectedPlatform';
import OnEveryScreen from './sections/OnEveryScreen';
import SchoolCommunity from './sections/SchoolCommunity';
import OneAccount from './sections/OneAccount';
import Testimonials from './sections/Testimonials';

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <SchoolDayBenefits />
      {/* Section 03 replaces the earlier "What's Inside" cards (WhatsInside.jsx is kept). */}
      <ConnectedPlatform />
      <OnEveryScreen />
      <SchoolCommunity />
      <OneAccount />
      <Testimonials />
    </div>
  );
}
