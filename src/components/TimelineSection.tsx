import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { TIMELINE_CHAPTERS } from '../data/shoukoData';
import { toggleRevealedChapter } from '../utils/siteLogic';
import { ResilientImage } from './ResilientImage';

interface TimelineSectionProps {
  isTranquil: boolean;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({ isTranquil }) => {
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const spoilerChapterIds = TIMELINE_CHAPTERS.filter((c) => c.hasSpoiler).map((c) => c.id);
  const allSpoilersRevealed = spoilerChapterIds.every((id) => revealedIds.includes(id));

  const handleToggleChapter = (id: string) => {
    setRevealedIds((prev) => toggleRevealedChapter(prev, id));
  };

  const handleToggleAllSpoilers = () => {
    if (allSpoilersRevealed) {
      setRevealedIds([]);
    } else {
      setRevealedIds(spoilerChapterIds);
    }
  };

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(`timeline-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: isTranquil ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section aria-labelledby="timeline-title" className="space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#51464C]/10 dark:border-[#F8DCE7]/14 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs tracking-[0.15em] uppercase text-[#72646C] dark:text-[#C3B2BB]">
            Trajetória Completa · Linha do Tempo Interativa
          </p>
          <h1
            id="timeline-title"
            className="font-diary text-4xl sm:text-5xl font-semibold text-[#51464C] dark:text-[#F5ECEF] text-balance"
          >
            Da infância silenciosa ao florescer da primavera
          </h1>
          <p className="text-base text-[#72646C] dark:text-[#C3B2BB] leading-relaxed">
            Dez capítulos que acompanham cada fase da vida de Shouko Nishimiya. Os momentos mais
            decisivos da segunda metade da obra ficam protegidos por avisos de spoiler até você
            escolher lê-los.
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleAllSpoilers}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#FCEEF3] dark:bg-[#2C2229] border border-[#51464C]/12 dark:border-[#F8DCE7]/18 px-4 py-2.5 text-sm font-medium text-[#51464C] dark:text-[#F5ECEF] hover:bg-[#F8DCE7] dark:hover:bg-[#3A2A34] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-end focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
        >
          {allSpoilersRevealed ? (
            <>
              <EyeOff className="w-4 h-4" aria-hidden="true" />
              <span>Ocultar avisos de spoiler</span>
            </>
          ) : (
            <>
              <Eye className="w-4 h-4" aria-hidden="true" />
              <span>Revelar todos os capítulos</span>
            </>
          )}
        </button>
      </div>

      {/* Chapter quick index */}
      <nav aria-label="Índice rápido dos capítulos" className="flex flex-wrap gap-2">
        {TIMELINE_CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => scrollToChapter(ch.id)}
            className="rounded-xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 px-3 py-1.5 text-xs font-medium text-[#51464C] dark:text-[#F5ECEF] hover:bg-[#FCEEF3] dark:hover:bg-[#31252D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {ch.number} · {ch.title}
          </button>
        ))}
      </nav>

      {/* Interactive Timeline */}
      <div className="relative space-y-6 before:hidden md:before:block md:before:absolute md:before:left-6 md:before:top-4 md:before:bottom-4 md:before:w-[1px] md:before:bg-[#51464C]/15 dark:md:before:bg-[#F8DCE7]/15">
        {TIMELINE_CHAPTERS.map((chapter, idx) => {
          const isLocked = chapter.hasSpoiler && !revealedIds.includes(chapter.id);
          const surfaceTint = {
            sakura: 'bg-[#FCEEF3]/45 dark:bg-[#2A2027]',
            sky: 'bg-[#DCECF7]/40 dark:bg-[#1F2730]',
            lilac: 'bg-[#EAE1F5]/45 dark:bg-[#272131]',
            peach: 'bg-[#F9E3D5]/45 dark:bg-[#2F2421]',
          }[chapter.accentColor];

          return (
            <motion.article
              key={chapter.id}
              id={`timeline-${chapter.id}`}
              initial={isTranquil ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="relative md:pl-16 scroll-mt-24"
            >
              {/* Timeline marker */}
              <div
                aria-hidden="true"
                className="hidden md:flex absolute left-3 top-7 h-6 w-6 items-center justify-center rounded-full bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/25 dark:border-[#F8DCE7]/30 text-[11px] font-medium text-[#51464C] dark:text-[#F5ECEF] tabular-nums"
              >
                {idx + 1}
              </div>

              <div
                className={`rounded-3xl border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 sm:p-8 diary-shadow ${surfaceTint}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#72646C] dark:text-[#C3B2BB] mb-2">
                  <span className="font-medium text-[#51464C] dark:text-[#F5ECEF]">
                    {chapter.number}
                  </span>
                  <span>{chapter.period}</span>
                </div>

                <h2 className="font-diary text-3xl font-semibold text-[#51464C] dark:text-[#F5ECEF] mb-2">
                  {chapter.title}
                </h2>
                <p className="text-sm font-medium text-[#72646C] dark:text-[#C3B2BB] mb-5">
                  {chapter.summary}
                </p>

                {isLocked ? (
                  <div className="rounded-2xl bg-[#FFFDFD]/90 dark:bg-[#1D171B] border border-[#51464C]/12 dark:border-[#F8DCE7]/16 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <ShieldAlert
                        className="w-5 h-5 text-[#8E6476] dark:text-[#F8DCE7] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                          Aviso de Spoiler
                        </p>
                        <p className="text-sm text-[#72646C] dark:text-[#C3B2BB]">
                          {chapter.spoilerWarning ||
                            'Este capítulo revela momentos decisivos da trama de Koe no Katachi.'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleChapter(chapter.id)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#51464C] dark:bg-[#F8DCE7] px-4 py-2.5 text-sm font-medium text-[#FFFDFD] dark:text-[#231C21] hover:bg-[#3F353A] dark:hover:bg-[#FCEEF3] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Revelar capítulo</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div
                      className={`grid gap-6 ${
                        chapter.imageSrc ? 'grid-cols-1 lg:grid-cols-12 items-center' : ''
                      }`}
                    >
                      <div className={chapter.imageSrc ? 'lg:col-span-8 space-y-4' : 'space-y-4'}>
                        <p className="text-[15.5px] leading-relaxed text-[#51464C]/95 dark:text-[#E2D4DA]">
                          {chapter.narrative}
                        </p>
                        <p className="rounded-2xl bg-[#FFFDFD]/85 dark:bg-[#1D171B] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 px-4 py-3 text-sm italic text-[#6E5C65] dark:text-[#DFC8D2]">
                          {chapter.emotionalNote}
                        </p>
                      </div>

                      {chapter.imageSrc && (
                        <div className="lg:col-span-4">
                          <div className="rounded-2xl overflow-hidden border border-[#51464C]/10 dark:border-[#F8DCE7]/14 bg-[#FFFDFD] dark:bg-[#1B1519] p-2">
                            <ResilientImage
                              src={chapter.imageSrc}
                              alt={chapter.imageAlt || chapter.title}
                              className="w-full aspect-square object-cover rounded-xl"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {chapter.hasSpoiler && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => handleToggleChapter(chapter.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#72646C] dark:text-[#C3B2BB] hover:text-[#51464C] dark:hover:text-[#F5ECEF] cursor-pointer"
                        >
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ocultar spoiler deste capítulo</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
