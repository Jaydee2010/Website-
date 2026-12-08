import React from 'react';
import { useReveal } from '../hooks/useReveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
  as?: 'div' | 'article' | 'li' | 'section';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delayMs = 0,
  className = '',
  as: Tag = 'div',
}) => {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const reducedMotion = useReducedMotion();

  const style: React.CSSProperties = reducedMotion
    ? {}
    : {
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 24px, 0)',
        transition: `opacity 750ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 750ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
      };

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      style={style}
      className={className}
    >
      {children}
    </Tag>
  );
};
