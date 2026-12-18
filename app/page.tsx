'use client';

import { useState, useEffect } from 'react';
import WelcomeCard from '@/components/cards/welcome-card';
import AboutCard from '@/components/cards/about-card';
import SigdiffCard from '@/components/cards/sigdiff-card';
import CTACard from '@/components/cards/cta-card';
import RemesCard from '@/components/cards/remes-card';
import EvendayCard from '@/components/cards/evenday-card';
import RShortsCard from '@/components/cards/rshorts-card';
import ArchivedProjects from '@/components/cards/archived-projects';
import Controls from '@/components/layout/controls';
import FadeIn from '@/components/layout/fade-in';
import FooterCard from '@/components/cards/footer-card';

const D = 60;

const Page = () => {
  const [contentVisible, setContentVisible] = useState(true);
  const toggle = () => setContentVisible((v) => !v);

  useEffect(() => {
    document.body.style.overflow = contentVisible ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [contentVisible]);

  return (
    <div className="mb-8 mt-4 flex w-full flex-col items-center gap-3 px-2">
      <header className="w-full max-w-7xl">
        <FadeIn eager>
          <Controls contentVisible={contentVisible} onToggleContent={toggle} />
        </FadeIn>
      </header>

      <div
        style={{
          opacity: contentVisible ? 1 : 0,
          transform: contentVisible ? 'translateY(0)' : 'translateY(12px)',
          transition: 'opacity 0.35s ease-out, transform 0.35s ease-out',
          pointerEvents: contentVisible ? 'auto' : 'none'
        }}
        className="flex w-full flex-col items-center gap-3"
      >
        <main className="flex w-full flex-col items-center gap-3">
          {/* Row 1: About (photo) | Welcome */}
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-3 lg:grid-cols-3">
            <FadeIn eager className="order-2 lg:order-none lg:col-span-1" delay={D}>
              <AboutCard />
            </FadeIn>
            <FadeIn eager className="order-1 h-full lg:order-none lg:col-span-2">
              <WelcomeCard />
            </FadeIn>
          </div>

          {/* Row 2: Featured project cards — 2x2 bento from sm up, newest first */}
          <div
            id="projects"
            className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-3 sm:grid-cols-2"
          >
            <FadeIn>
              <EvendayCard />
            </FadeIn>
            <FadeIn delay={D}>
              <SigdiffCard />
            </FadeIn>
            <FadeIn delay={D * 2}>
              <RemesCard />
            </FadeIn>
            <FadeIn delay={D * 3}>
              <RShortsCard />
            </FadeIn>
          </div>

          {/* Row 3: Archived project cards — collapsed by default */}
          <FadeIn className="mx-auto w-full max-w-7xl">
            <ArchivedProjects />
          </FadeIn>

          {/* Row 4: CTA */}
          <FadeIn className="mx-auto w-full max-w-7xl">
            <div id="contact">
              <CTACard />
            </div>
          </FadeIn>
        </main>

        <FadeIn className="mx-auto w-full max-w-7xl">
          <FooterCard />
        </FadeIn>
      </div>
    </div>
  );
};

export default Page;
