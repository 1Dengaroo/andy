'use client';

import { Card, CardContent } from '../ui/card';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { ProjectModal, useHashModal } from './project-modal';
import {
  EVENDAY_CANVAS,
  EVENDAY_CLAY,
  EVENDAY_INK,
  EVENDAY_INK_SECONDARY,
  EVENDAY_LINE,
  EVENDAY_PANEL,
  EVENDAY_THEME,
  EvendayAheadPill,
  EvendayAmount,
  EvendayGauge,
  MockEvendayToday
} from './evenday-demos';

function EvendayCard() {
  const [open, setOpen] = useHashModal('evenday');

  return (
    <>
      <Card
        id="evenday"
        role="button"
        aria-haspopup="dialog"
        className={`group relative aspect-[5/2] cursor-pointer overflow-hidden !border-0 ${EVENDAY_THEME}`}
        tabIndex={0}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {/* Warm alabaster / charcoal canvas */}
        <div className="absolute inset-0" style={{ backgroundColor: EVENDAY_CANVAS }} />

        {/* Clay glow behind the panel, intensifies on hover */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
          style={{
            background: 'radial-gradient(ellipse 70% 110% at 100% 0%, var(--ev-glow), transparent)'
          }}
        />

        {/* Mini "You can spend today" panel. Sized to clear the title (left) and arrow (below)
            at the narrowest grid width, ~306x122. */}
        <div
          aria-hidden="true"
          className="absolute right-3 top-2.5 w-5/12 max-w-48 rounded-lg p-2 transition-transform duration-500 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 xl:top-3"
          style={{ ...EVENDAY_PANEL, color: EVENDAY_INK }}
        >
          <span
            className="block whitespace-nowrap text-[10px] leading-none"
            style={{ color: EVENDAY_INK_SECONDARY }}
          >
            You can spend today
          </span>
          <div className="mt-1.5 flex items-end justify-between">
            <div>
              <EvendayAmount className="text-base xl:text-xl xl:leading-none" />
              <EvendayAheadPill className="mt-1.5 px-1.5" />
            </div>
            <EvendayGauge className="mb-0.5 w-9 shrink-0 xl:w-12" />
          </div>
        </div>

        {/* Hairline edge so the light card reads against light themes */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ boxShadow: `inset 0 0 0 1px ${EVENDAY_LINE}` }}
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
                <Image src="/logos/evenday-logo.svg" alt="" width={20} height={20} />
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
              style={{ color: EVENDAY_CLAY }}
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
          <div className={EVENDAY_THEME}>
            <MockEvendayToday />
          </div>
        }
        logo={<Image src="/logos/evenday-logo.svg" alt="Evenday" width={20} height={20} />}
        title="Evenday"
        subtitle="What can you spend today?"
        link={{ label: 'evenday-app.vercel.app', href: 'https://evenday-app.vercel.app' }}
      >
        <p>
          A local-first daily budgeting PWA with rollover: no accounts, no bank links, works
          offline, JSON backup and restore. The landing page preview reacts live to your monthly
          income.
        </p>
        <p>
          The full-width workspace (Today, Plan, History, Settings) has a sidebar month strip,
          quick-add bar, runway projection, top categories, and upcoming bills set aside, in Warm
          Terracotta or Studio Emerald. Built with Next.js App Router, TypeScript, Tailwind,
          shadcn/ui, and IndexedDB.
        </p>
      </ProjectModal>
    </>
  );
}

export default EvendayCard;
