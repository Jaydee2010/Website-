import { useEffect, useState } from 'react';

export interface ScrollState {
  progress: number;
  isScrolled: boolean;
}

export function useScrollProgress(scrollThreshold = 80): ScrollState {
  const [state, setState] = useState<ScrollState>({
    progress: 0,
    isScrolled: false,
  });

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      const isScrolled = scrollTop > scrollThreshold;

      setState((prev) => {
        if (
          Math.abs(prev.progress - progress) < 0.002 &&
          prev.isScrolled === isScrolled
        ) {
          return prev;
        }
        return { progress, isScrolled };
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [scrollThreshold]);

  return state;
}
