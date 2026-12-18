'use client';

import { Card, CardContent } from '../ui/card';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { ProjectModal, useHashModal } from './project-modal';
import {
  EVENDAY_DOT,
  EVENDAY_EDGE,
  EVENDAY_INK,
  EVENDAY_INK_SECONDARY,
  EVENDAY_PAPER,
  EVENDAY_THEME,
  EVENDAY_WASH,
  MockEvendayToday,
  SunArc
} from './evenday-demos';

function EvendayCard() {
  const [open, setOpen] = useHashModal('evenday');

  return (
    <>
      <Card
        id="evenday"
        role="button"
        aria-haspopup="dialog"
        className={`group relative aspect-[5/2] cursor-pointer overflow-hidden !border-0 lg:aspect-[3/1] ${EVENDAY_THEME}`}
        tabIndex={0}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {/* Daylight paper / dusk canvas base */}
        <div className="absolute inset-0" style={{ backgroundColor: EVENDAY_PAPER }} />

        {/* Sunrise top wash */}
        <div aria-hidden className="absolute inset-0" style={{ background: EVENDAY_WASH }} />

        {/* Fine dot grid, fading toward the bottom */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, ${EVENDAY_DOT} 1px, transparent 1px)`,
            backgroundSize: '18px 18px',
            maskImage: 'linear-gradient(to bottom, black 0%, transparent 85%)'
          }}
        />

        {/* Amber sunrise glow behind the gauge, intensifies on hover */}
        <div
          aria-hidden
          className="absolute -right-8 top-1/2 h-56 w-80 -translate-y-1/2 rounded-full opacity-70 blur-3xl transition-opacity duration-700 group-hover:opacity-100 motion-reduce:transition-none"
          style={{
            background: 'radial-gradient(circle, var(--ev-wash-a) 0%, transparent 70%)'
          }}
        />

        {/* SunArc gauge preview (right side) */}
        <div
          aria-hidden="true"
          className="absolute right-4 top-3 w-24 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:right-5 lg:right-[7%] lg:top-1/2 lg:w-36 lg:-translate-y-1/2"
        >
          <span
            className="block whitespace-nowrap text-center text-[10px] leading-none"
            style={{ color: EVENDAY_INK_SECONDARY }}
          >
            You can spend today
          </span>
          <div className="relative mt-2">
            <SunArc fraction={0.62} className="w-full" />
            <span
              className="absolute inset-x-0 bottom-0 text-center text-lg font-bold leading-none tracking-tight lg:text-xl"
              style={{ color: EVENDAY_INK, fontFamily: 'var(--font-space-grotesk)' }}
            >
              $81<span className="text-xs lg:text-sm">.96</span>
            </span>
          </div>
        </div>

        {/* Hairline edge so the light card reads against light themes */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ boxShadow: `inset 0 0 0 1px ${EVENDAY_EDGE}` }}
        />

        <CardContent className="relative z-10 flex h-full w-full flex-col justify-end p-5">
          <div className="flex items-end justify-between">
            <div>
              <span
                className="mb-1 block font-mono text-[0.6rem] uppercase tracking-widest"
                style={{ color: EVENDAY_INK_SECONDARY }}
              >
                Daily Budgeting PWA
              </span>
              <div className="flex items-center gap-2">
                <Image
                  src="/logos/evenday-logo.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="rounded-sm"
                />
                <span
                  className="text-xl font-bold tracking-tight sm:text-2xl"
                  style={{ color: EVENDAY_INK, fontFamily: 'var(--font-space-grotesk)' }}
                >
                  Evenday
                </span>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
              style={{ color: EVENDAY_INK_SECONDARY }}
            />
          </div>
        </CardContent>
      </Card>

      <ProjectModal
        open={open}
        onOpenChange={setOpen}
        triggerId="evenday"
        closeClassName="text-black dark:text-white"
        className="sm:!max-w-2xl"
        previewClassName=""
        preview={
          <div
            className={`relative h-full w-full p-3 sm:p-5 sm:pb-4 ${EVENDAY_THEME}`}
            style={{ backgroundColor: EVENDAY_PAPER }}
          >
            <MockEvendayToday />
          </div>
        }
        logo={
          <Image
            src="/logos/evenday-logo.svg"
            alt="Evenday"
            width={20}
            height={20}
            className="rounded-lg"
          />
        }
        title="Evenday"
        subtitle="One number. Every day."
        link={{ label: 'evenday-app.vercel.app', href: 'https://evenday-app.vercel.app' }}
      >
        <p>
          A local-first daily budgeting PWA that answers one question: what can you spend today? No
          accounts or bank links, works offline. Try the one-click Sample Plan on the landing page.
        </p>
        <p>
          Built with Next.js App Router, TypeScript, Tailwind, shadcn/ui, and IndexedDB (Dexie),
          with JSON/CSV export and restore. Includes an animated SunArc gauge, spending pace charts,
          an expandable breakdown of today&apos;s number, fast expense logging, History search,
          keyboard shortcuts, and a light/dark WCAG 2.2 AA design system.
        </p>
      </ProjectModal>
    </>
  );
}

export default EvendayCard;
