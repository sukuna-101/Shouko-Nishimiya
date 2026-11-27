import React from 'react';
import { ArrowUp } from 'lucide-react';

interface BackToTopButtonProps {
  visible: boolean;
  isTranquil: boolean;
}

export const BackToTopButton: React.FC<BackToTopButtonProps> = ({ visible, isTranquil }) => {
  if (!visible) return null;

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: isTranquil ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Voltar ao topo da página"
      className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFDFD]/95 dark:bg-[#231C21]/95 border border-[#51464C]/15 dark:border-[#F8DCE7]/20 text-[#51464C] dark:text-[#F5ECEF] diary-shadow hover:bg-[#FCEEF3] dark:hover:bg-[#3A2A34] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
};
