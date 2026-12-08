import React, { useEffect } from 'react';
import CampusScene from './CampusScene';

/**
 * Hidden preview page (/hero-preview) for the animated campus scene, so it can be reviewed before
 * it replaces anything on Home. Not linked from the site and marked noindex.
 */
export default function HeroPreview() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <section aria-label="Animated campus preview" className="relative w-full">
      <div className="relative h-[100svh] min-h-[560px] w-full lg:min-h-[640px]">
        <CampusScene />
      </div>
    </section>
  );
}
