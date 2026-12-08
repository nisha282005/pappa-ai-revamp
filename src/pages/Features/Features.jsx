import React from 'react';
import FeaturesIntro from './sections/FeaturesIntro';
import FeatureMoments from './sections/FeatureMoments';
import FeaturesDemo from './sections/FeaturesDemo';

/**
 * Features page: the existing hero, then three real school moments (challenge -> with Pappa.ai)
 * and the "See Pappa.ai in Action" book-a-demo section.
 * The previous sections (FeatureNav, Academics, Fees, Safety, Communication, PeopleOperations,
 * Institution, FeaturesCTA) are still in ./sections.
 */
export default function Features() {
  return (
    <div className="w-full bg-[#FFFFFF] dark:bg-[#0B0F19] transition-colors duration-200">
      <FeaturesIntro />
      <FeatureMoments />
      <FeaturesDemo />
    </div>
  );
}
