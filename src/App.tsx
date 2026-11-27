import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BackToTopButton } from './components/BackToTopButton';
import { ClickPetalFeedback } from './components/ClickPetalFeedback';
import { EncyclopediaSection } from './components/EncyclopediaSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { SakuraPetals } from './components/SakuraPetals';
import { TimelineSection } from './components/TimelineSection';
import { UniverseSection } from './components/UniverseSection';
import type { EncyclopediaTab, NavSection, UniverseTab } from './types/shouko';
import { calculateReadingProgress } from './utils/siteLogic';

const THEME_STORAGE_KEY = 'shouko_theme_mode_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('inicio');
  const [encyclopediaTab, setEncyclopediaTab] = useState<EncyclopediaTab>('ficha');
  const [universeTab, setUniverseTab] = useState<UniverseTab>('relacionamentos');
  const [isTranquil, setIsTranquil] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // Ignore storage access errors
    }
    return false;
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage write errors
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      const progress = calculateReadingProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      setScrollProgress(progress);
      setShowBackToTop(window.scrollY > 360);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [activeSection, encyclopediaTab, universeTab]);

  const handleNavigate = (section: NavSection, subTab?: string) => {
    setActiveSection(section);
    if (section === 'enciclopedia' && subTab) {
      setEncyclopediaTab(subTab as EncyclopediaTab);
    }
    if (section === 'universo' && subTab) {
      setUniverseTab(subTab as UniverseTab);
    }
    window.scrollTo({ top: 0, behavior: isTranquil ? 'auto' : 'smooth' });
  };

  return (
    <div
      data-tranquil-mode={isTranquil ? 'true' : 'false'}
      data-theme={isDark ? 'dark' : 'light'}
      className={`min-h-screen flex flex-col relative transition-colors duration-300 text-[#51464C] dark:text-[#F5ECEF] ${
        isTranquil ? 'tranquil-canvas' : 'diary-canvas'
      }`}
    >
      <ReadingProgressBar progress={scrollProgress} />
      <SakuraPetals isTranquil={isTranquil} />
      <ClickPetalFeedback disabled={isTranquil} />

      <Header
        activeSection={activeSection}
        onNavigate={(section) => handleNavigate(section)}
        isTranquil={isTranquil}
        onToggleTranquil={() => setIsTranquil((prev) => !prev)}
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
      />

      {isTranquil && (
        <div
          role="status"
          className="relative z-10 mx-auto mt-4 max-w-6xl px-4 sm:px-6 lg:px-8 w-full"
        >
          <div className="rounded-2xl bg-[#FCEEF3]/55 dark:bg-[#2C2229]/85 border border-[#51464C]/10 dark:border-[#F8DCE7]/15 px-4 py-2.5 flex items-center justify-between gap-4 text-xs text-[#72646C] dark:text-[#C3B2BB]">
            <span>
              Modo <strong>Momento de tranquilidade</strong> ativo · Visual suavizado para leitura
              serena.
            </span>
            <button
              type="button"
              onClick={() => setIsTranquil(false)}
              className="font-medium text-[#51464C] dark:text-[#F5ECEF] hover:underline cursor-pointer shrink-0"
            >
              Desativar
            </button>
          </div>
        </div>
      )}

      <main className="relative z-10 flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={isTranquil ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={isTranquil ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeSection === 'inicio' && (
              <HeroSection onNavigate={handleNavigate} isTranquil={isTranquil} />
            )}

            {activeSection === 'enciclopedia' && (
              <EncyclopediaSection
                activeTab={encyclopediaTab}
                onChangeTab={setEncyclopediaTab}
                isTranquil={isTranquil}
              />
            )}

            {activeSection === 'historia' && <TimelineSection isTranquil={isTranquil} />}

            {activeSection === 'universo' && (
              <UniverseSection
                activeTab={universeTab}
                onChangeTab={setUniverseTab}
                isTranquil={isTranquil}
              />
            )}

            {activeSection === 'galeria' && <GallerySection isTranquil={isTranquil} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />
      <BackToTopButton visible={showBackToTop} isTranquil={isTranquil} />
    </div>
  );
}
