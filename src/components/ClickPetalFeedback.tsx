import React, { useEffect, useState } from 'react';

interface ClickBurst {
  id: number;
  x: number;
  y: number;
}

interface ClickPetalFeedbackProps {
  disabled: boolean;
}

export const ClickPetalFeedback: React.FC<ClickPetalFeedbackProps> = ({ disabled }) => {
  const [bursts, setBursts] = useState<ClickBurst[]>([]);

  useEffect(() => {
    if (disabled) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest('button, a')) return;
      const id = Date.now() + Math.random();
      setBursts((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 650);
    };

    window.addEventListener('click', handleClick, { passive: true });
    return () => window.removeEventListener('click', handleClick);
  }, [disabled]);

  if (disabled || bursts.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none"
    >
      {bursts.map((burst) => (
        <span
          key={burst.id}
          className="fixed -translate-x-1/2 -translate-y-1/2 animate-ping"
          style={{
            left: burst.x,
            top: burst.y,
            animationDuration: '650ms',
            animationIterationCount: 1,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C14.8 5.2 18.5 9.2 17.5 14.2C16.8 17.7 14.3 20.5 12 22C9.7 20.5 7.2 17.7 6.5 14.2C5.5 9.2 9.2 5.2 12 2Z"
              fill="#F8DCE7"
              stroke="#C98FA7"
              strokeWidth="1"
            />
          </svg>
        </span>
      ))}
    </div>
  );
};
