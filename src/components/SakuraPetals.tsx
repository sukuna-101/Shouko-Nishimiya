import React from 'react';

interface SakuraPetalsProps {
  isTranquil: boolean;
}

const PETALS = [
  { id: 1, left: '6%', delay: '0s', duration: '18s', size: 14, opacity: 0.48 },
  { id: 2, left: '16%', delay: '-5s', duration: '22s', size: 11, opacity: 0.36 },
  { id: 3, left: '29%', delay: '-9s', duration: '20s', size: 15, opacity: 0.42 },
  { id: 4, left: '44%', delay: '-3s', duration: '25s', size: 12, opacity: 0.35 },
  { id: 5, left: '58%', delay: '-11s', duration: '19s', size: 16, opacity: 0.44 },
  { id: 6, left: '72%', delay: '-7s', duration: '23s', size: 12, opacity: 0.38 },
  { id: 7, left: '85%', delay: '-2s', duration: '21s', size: 14, opacity: 0.45 },
  { id: 8, left: '93%', delay: '-14s', duration: '24s', size: 10, opacity: 0.32 },
];

export const SakuraPetals: React.FC<SakuraPetalsProps> = ({ isTranquil }) => {
  const visiblePetals = isTranquil ? PETALS.slice(0, 3) : PETALS;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {visiblePetals.map((petal) => (
        <div
          key={petal.id}
          className="sakura-petal-fall absolute -top-8"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: isTranquil ? '32s' : petal.duration,
            opacity: isTranquil ? petal.opacity * 0.55 : petal.opacity,
          }}
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 24 24"
            fill="none"
            className="block"
          >
            <path
              d="M12 2C14.8 5.2 18.5 9.2 17.5 14.2C16.8 17.7 14.3 20.5 12 22C9.7 20.5 7.2 17.7 6.5 14.2C5.5 9.2 9.2 5.2 12 2Z"
              fill="#F8DCE7"
              stroke="#E9B8CC"
              strokeWidth="0.8"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};
