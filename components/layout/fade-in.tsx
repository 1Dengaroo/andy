'use client';

import { useEffect, useRef, useState } from 'react';

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  /** Above-the-fold content: rendered visible in the initial HTML, no reveal animation. */
  eager?: boolean;
}

export default function FadeIn({
  children,
  className = '',
  delay = 0,
  id,
  eager = false
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(eager);

  useEffect(() => {
    const el = ref.current;
    if (!el || eager) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  const state = isVisible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0';

  return (
    <div
      ref={ref}
      id={id}
      className={`${className} ${state} transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
