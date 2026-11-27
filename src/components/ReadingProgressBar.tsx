import React from 'react';

interface ReadingProgressBarProps {
  progress: number;
}

export const ReadingProgressBar: React.FC<ReadingProgressBarProps> = ({ progress }) => {
  return (
    <div
      role="progressbar"
      aria-label="Progresso de leitura da página"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-[#FCEEF3]/70 dark:bg-[#2C2229]/80 pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#F8DCE7] via-[#DCECF7] to-[#EAE1F5] transition-[transform] duration-150 ease-out origin-left"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
};
