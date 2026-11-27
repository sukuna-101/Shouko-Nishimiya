import React, { useState } from 'react';
import { Flower2, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import type { NavSection } from '../types/shouko';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  isTranquil: boolean;
  onToggleTranquil: () => void;
  isDark: boolean;
  onToggleDark: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'enciclopedia', label: 'Enciclopédia' },
  { id: 'historia', label: 'História' },
  { id: 'universo', label: 'Universo' },
  { id: 'galeria', label: 'Galeria' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  isTranquil,
  onToggleTranquil,
  isDark,
  onToggleDark,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (section: NavSection) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#51464C]/10 dark:border-[#F8DCE7]/14 backdrop-blur-md transition-colors duration-300 ${
        isTranquil
          ? 'bg-[#FFFDFD]/95 dark:bg-[#181317]/95'
          : 'bg-[#FFFDFD]/88 dark:bg-[#181317]/88'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('inicio')}
          className="font-diary text-2xl font-semibold tracking-tight text-[#51464C] dark:text-[#F5ECEF] whitespace-nowrap shrink-0 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
        >
          Shouko
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7] ${
                  active
                    ? 'text-[#51464C] dark:text-[#F5ECEF] font-semibold'
                    : 'text-[#72646C] dark:text-[#C3B2BB] hover:text-[#51464C] dark:hover:text-[#F5ECEF]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#C98FA7] dark:bg-[#F8DCE7] transition-transform duration-200 origin-center ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme controls + mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleDark}
            aria-pressed={isDark}
            aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 bg-[#FFFDFD] dark:bg-[#231C21] text-[#51464C] dark:text-[#F5ECEF] border border-[#51464C]/12 dark:border-[#F8DCE7]/18 hover:bg-[#FCEEF3] dark:hover:bg-[#32262E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-[#F8DCE7] shrink-0" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#72646C] shrink-0" aria-hidden="true" />
            )}
            <span className="hidden lg:inline">{isDark ? 'Modo claro' : 'Modo escuro'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTranquil}
            aria-pressed={isTranquil}
            aria-label="Alternar modo Momento de tranquilidade"
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7] ${
              isTranquil
                ? 'bg-[#51464C] text-[#FFFDFD] dark:bg-[#F8DCE7] dark:text-[#231C21]'
                : 'bg-[#FCEEF3] dark:bg-[#2C2229] text-[#51464C] dark:text-[#F5ECEF] border border-[#51464C]/12 dark:border-[#F8DCE7]/18 hover:bg-[#F8DCE7] dark:hover:bg-[#3A2A34]'
            }`}
          >
            {isTranquil ? (
              <Flower2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Sparkles className="w-4 h-4 shrink-0 text-[#8F6578] dark:text-[#F8DCE7]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">Tranquilidade</span>
            <span className="sm:hidden">Sereno</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="md:hidden inline-flex items-center justify-center rounded-xl p-2 text-[#51464C] dark:text-[#F5ECEF] hover:bg-[#FCEEF3] dark:hover:bg-[#2C2229] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Menu móvel"
          className="md:hidden border-t border-[#51464C]/10 dark:border-[#F8DCE7]/14 bg-[#FFFDFD] dark:bg-[#181317] px-4 py-3 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`block w-full text-left rounded-xl px-4 py-2.5 text-sm font-medium cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#FCEEF3] dark:bg-[#2C2229] text-[#51464C] dark:text-[#F5ECEF] font-semibold'
                    : 'text-[#72646C] dark:text-[#C3B2BB] hover:bg-[#FCEEF3]/60 dark:hover:bg-[#2C2229]/60 hover:text-[#51464C] dark:hover:text-[#F5ECEF]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
