import React, { useRef, useState } from 'react';
import { useIsTouch } from '../hooks/useIsTouch';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export const Magnetic: React.FC<MagneticProps> = ({
  children,
  strength = 0.22,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isTouch = useIsTouch();
  const reducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const disabled = isTouch || reducedMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-10, Math.min(10, dx * strength)),
      y: Math.max(-8, Math.min(8, dy * strength)),
    });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
      style={
        disabled
          ? undefined
          : {
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
              transition:
                offset.x === 0 && offset.y === 0
                  ? 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
    >
      {children}
    </div>
  );
};
