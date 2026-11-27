import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookMarked, Disc3, Heart, Music2, Quote, Users } from 'lucide-react';
import {
  NOTABLE_MOMENTS,
  QUOTES_AND_REFLECTIONS,
  RELATIONSHIPS_DATA,
  SOUNDTRACK_DATA,
} from '../data/shoukoData';
import type { UniverseTab } from '../types/shouko';
import { filterQuotes } from '../utils/siteLogic';
import { ResilientImage } from './ResilientImage';

interface UniverseSectionProps {
  activeTab: UniverseTab;
  onChangeTab: (tab: UniverseTab) => void;
  isTranquil: boolean;
}

const TABS: { id: UniverseTab; label: string }[] = [
  { id: 'relacionamentos', label: 'Relacionamentos' },
  { id: 'momentos', label: 'Momentos Marcantes' },
  { id: 'frases', label: 'Frases e Reflexões' },
  { id: 'trilha', label: 'Trilha Sonora' },
];

export const UniverseSection: React.FC<UniverseSectionProps> = ({
  activeTab,
  onChangeTab,
  isTranquil,
}) => {
  const [selectedCharId, setSelectedCharId] = useState<string>(RELATIONSHIPS_DATA[0].id);
  const [quoteFilter, setQuoteFilter] = useState<
    'Todas' | 'Fala verificada da obra' | 'Reflexão do site'
  >('Todas');
  const [selectedTrackId, setSelectedTrackId] = useState<string>(SOUNDTRACK_DATA[0].id);

  const selectedCharacter =
    RELATIONSHIPS_DATA.find((c) => c.id === selectedCharId) || RELATIONSHIPS_DATA[0];
  const filteredQuotes = filterQuotes(QUOTES_AND_REFLECTIONS, quoteFilter);
  const selectedTrack =
    SOUNDTRACK_DATA.find((t) => t.id === selectedTrackId) || SOUNDTRACK_DATA[0];

  return (
    <section aria-labelledby="universe-title" className="space-y-10">
      {/* Header & Tabs */}
      <div className="space-y-6 border-b border-[#51464C]/10 dark:border-[#F8DCE7]/14 pb-6">
        <div className="space-y-2">
          <p className="text-xs tracking-[0.15em] uppercase text-[#72646C] dark:text-[#C3B2BB]">
            Laços, Memórias e Atmosfera
          </p>
          <h1
            id="universe-title"
            className="font-diary text-4xl sm:text-5xl font-semibold text-[#51464C] dark:text-[#F5ECEF] text-balance"
          >
            O universo emocional ao redor de Shouko
          </h1>
          <p className="text-base text-[#72646C] dark:text-[#C3B2BB] max-w-2xl leading-relaxed">
            Pessoas que marcaram sua caminhada, páginas de diário de momentos inesquecíveis, falas
            verificadas da obra e a paisagem sonora de <em>Koe no Katachi</em>.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Seções do universo de Shouko"
          className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-[#FCEEF3]/80 dark:bg-[#2C2229] p-1.5 border border-[#51464C]/10 dark:border-[#F8DCE7]/14"
        >
          {TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onChangeTab(tab.id)}
                className={`rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7] ${
                  selected
                    ? 'bg-[#FFFDFD] dark:bg-[#3A2D36] text-[#51464C] dark:text-[#F5ECEF] shadow-sm'
                    : 'text-[#72646C] dark:text-[#C3B2BB] hover:text-[#51464C] dark:hover:text-[#F5ECEF]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: Relacionamentos (8 personagens) */}
      {activeTab === 'relacionamentos' && (
        <motion.div
          key="relacionamentos"
          initial={isTranquil ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Character List */}
          <div className="lg:col-span-5 space-y-2.5" role="list" aria-label="Personagens">
            {RELATIONSHIPS_DATA.map((char) => {
              const isSelected = char.id === selectedCharacter.id;
              return (
                <button
                  key={char.id}
                  type="button"
                  onClick={() => setSelectedCharId(char.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left rounded-2xl p-4 border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7] ${
                    isSelected
                      ? 'bg-[#FCEEF3] dark:bg-[#32252D] border-[#51464C]/25 dark:border-[#F8DCE7]/30 diary-shadow'
                      : 'bg-[#FFFDFD] dark:bg-[#231C21] border-[#51464C]/10 dark:border-[#F8DCE7]/14 hover:bg-[#FCEEF3]/45 dark:hover:bg-[#2C2229]'
                  }`}
                >
                  <div>
                    <span className="block font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                      {char.name}
                    </span>
                    <p className="text-xs text-[#72646C] dark:text-[#C3B2BB] mt-0.5">{char.role}</p>
                  </div>
                  <span className="text-xs text-[#72646C] dark:text-[#C3B2BB] shrink-0">
                    {char.japaneseName}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Character Detail Card */}
          <div className="lg:col-span-7">
            <article className="rounded-3xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 sm:p-8 space-y-6 diary-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#51464C]/10 dark:border-[#F8DCE7]/14 pb-5">
                <div>
                  <p className="text-xs tracking-wide uppercase text-[#72646C] dark:text-[#C3B2BB]">
                    {selectedCharacter.japaneseName} · Relacionamento
                  </p>
                  <h2 className="font-diary text-3xl sm:text-4xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                    {selectedCharacter.name}
                  </h2>
                  <p className="text-sm text-[#72646C] dark:text-[#C3B2BB] mt-1">
                    {selectedCharacter.role}
                  </p>
                </div>
                <Users className="w-6 h-6 text-[#8E6476] dark:text-[#F8DCE7] shrink-0" aria-hidden="true" />
              </div>

              {selectedCharacter.featuredImage && (
                <div className="rounded-2xl overflow-hidden border border-[#51464C]/10 dark:border-[#F8DCE7]/14 bg-[#FCEEF3] dark:bg-[#2C2229] max-h-64">
                  <ResilientImage
                    src={selectedCharacter.featuredImage}
                    alt={`Lembrança relacionada a ${selectedCharacter.name} e Shouko`}
                    className="w-full h-64 object-cover"
                  />
                </div>
              )}

              <div className="space-y-5">
                <div className="space-y-1.5">
                  <h3 className="font-diary text-xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                    Quem é
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#51464C]/90 dark:text-[#E2D4DA]">
                    {selectedCharacter.whoIs}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-diary text-xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                    Sua relação com Shouko
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#51464C]/90 dark:text-[#E2D4DA]">
                    {selectedCharacter.relationship}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-diary text-xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                    Momentos importantes entre eles
                  </h3>
                  <ul className="space-y-2 text-sm sm:text-[15px] text-[#51464C]/90 dark:text-[#E2D4DA]">
                    {selectedCharacter.keyMoments.map((moment, i) => (
                      <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <Heart
                          className="w-3.5 h-3.5 text-[#C98FA7] dark:text-[#F8DCE7] shrink-0 mt-1.5"
                          aria-hidden="true"
                        />
                        <span>{moment}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#DCECF7]/40 dark:bg-[#222B35] border border-[#51464C]/10 dark:border-[#DCECF7]/16 p-4 space-y-1">
                  <h3 className="font-diary text-lg font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                    Como essa relação influencia a história
                  </h3>
                  <p className="text-sm leading-relaxed text-[#51464C]/90 dark:text-[#E2D4DA]">
                    {selectedCharacter.storyImpact}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </motion.div>
      )}

      {/* Tab 2: Momentos Marcantes (Design de páginas de diário) */}
      {activeTab === 'momentos' && (
        <motion.div
          key="momentos"
          initial={isTranquil ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-8"
        >
          {NOTABLE_MOMENTS.map((moment, index) => (
            <article
              key={moment.id}
              className="rounded-3xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/12 dark:border-[#F8DCE7]/14 p-6 sm:p-8 diary-shadow"
            >
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                  index % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden border border-[#51464C]/10 dark:border-[#F8DCE7]/14 bg-[#FCEEF3]/50 dark:bg-[#2C2229] p-2">
                    <ResilientImage
                      src={moment.imageSrc}
                      alt={moment.imageAlt}
                      className="w-full aspect-square object-cover rounded-xl"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-2 text-xs text-[#72646C] dark:text-[#C3B2BB]">
                    <BookMarked className="w-4 h-4 text-[#8E6476] dark:text-[#F8DCE7]" aria-hidden="true" />
                    <span>{moment.diaryPage}</span>
                  </div>

                  <h2 className="font-diary text-3xl sm:text-4xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                    {moment.title}
                  </h2>

                  <p className="text-[15.5px] leading-relaxed text-[#51464C]/95 dark:text-[#E2D4DA]">
                    {moment.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#51464C]/10 dark:border-[#F8DCE7]/14">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-[#72646C] dark:text-[#C3B2BB] mb-1">
                        Contexto na história
                      </p>
                      <p className="text-sm text-[#51464C] dark:text-[#F5ECEF] leading-relaxed">
                        {moment.context}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-[#72646C] dark:text-[#C3B2BB] mb-1">
                        Importância emocional
                      </p>
                      <p className="text-sm text-[#51464C] dark:text-[#F5ECEF] leading-relaxed">
                        {moment.emotionalImportance}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      )}

      {/* Tab 3: Frases e Reflexões */}
      {activeTab === 'frases' && (
        <motion.div
          key="frases"
          initial={isTranquil ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#72646C] dark:text-[#C3B2BB] max-w-xl">
              Falas verificadas da obra aparecem separadas das reflexões originais escritas para este
              diário, sem atribuir frases inventadas à personagem.
            </p>
            <div
              role="group"
              aria-label="Filtrar frases e reflexões"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-[#FCEEF3]/80 dark:bg-[#2C2229] p-1.5 border border-[#51464C]/10 dark:border-[#F8DCE7]/14"
            >
              {(['Todas', 'Fala verificada da obra', 'Reflexão do site'] as const).map((kind) => (
                <button
                  key={kind}
                  type="button"
                  onClick={() => setQuoteFilter(kind)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    quoteFilter === kind
                      ? 'bg-[#FFFDFD] dark:bg-[#3A2D36] text-[#51464C] dark:text-[#F5ECEF] shadow-sm'
                      : 'text-[#72646C] dark:text-[#C3B2BB] hover:text-[#51464C] dark:hover:text-[#F5ECEF]'
                  }`}
                >
                  {kind}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredQuotes.map((item) => {
              const cardBg = {
                sakura: 'bg-[#FCEEF3]/60 dark:bg-[#2A2027]',
                sky: 'bg-[#DCECF7]/55 dark:bg-[#1F2730]',
                lilac: 'bg-[#EAE1F5]/55 dark:bg-[#272131]',
                peach: 'bg-[#F9E3D5]/55 dark:bg-[#2F2421]',
              }[item.tone];

              return (
                <article
                  key={item.id}
                  className={`rounded-3xl border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 sm:p-7 space-y-4 diary-shadow ${cardBg}`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#72646C] dark:text-[#C3B2BB]">
                    <span className="font-medium text-[#51464C] dark:text-[#F5ECEF]">
                      {item.kind}
                    </span>
                    <Quote className="w-4 h-4 text-[#8E6476] dark:text-[#F8DCE7]" aria-hidden="true" />
                  </div>

                  <blockquote className="font-diary text-2xl sm:text-[26px] italic leading-snug text-[#51464C] dark:text-[#F5ECEF]">
                    {item.text}
                  </blockquote>

                  <div className="pt-3 border-t border-[#51464C]/10 dark:border-[#F8DCE7]/14 space-y-1">
                    <p className="text-xs font-medium text-[#51464C] dark:text-[#F5ECEF]">
                      {item.sourceLabel}
                    </p>
                    <p className="text-xs text-[#72646C] dark:text-[#C3B2BB] leading-relaxed">
                      {item.context}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Tab 4: Trilha Sonora e Atmosfera */}
      {activeTab === 'trilha' && (
        <motion.div
          key="trilha"
          initial={isTranquil ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-8"
        >
          <div className="rounded-3xl bg-gradient-to-br from-[#DCECF7]/60 via-[#FFFDFD] to-[#EAE1F5]/55 dark:from-[#1F2730] dark:via-[#231C21] dark:to-[#272131] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-2.5">
              <Music2 className="w-5 h-5 text-[#627D93] dark:text-[#DCECF7]" aria-hidden="true" />
              <h2 className="font-diary text-3xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                A Shape of Light — Kensuke Ushio
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#51464C]/90 dark:text-[#E2D4DA] max-w-3xl">
              A trilha sonora original de <em>Koe no Katachi</em> foi composta por{' '}
              <strong>Kensuke Ushio (agraph)</strong> e construída para dialogar com o silêncio e a
              percepção sensorial. Em respeito aos direitos autorais, esta seção apresenta as fichas
              musicais e o contexto emocional das faixas sem reproduzir áudios protegidos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2.5">
              {SOUNDTRACK_DATA.map((track) => {
                const isSelected = track.id === selectedTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedTrackId(track.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left rounded-2xl p-4 border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#DCECF7]/60 dark:bg-[#222B35] border-[#51464C]/25 dark:border-[#DCECF7]/30 diary-shadow'
                        : 'bg-[#FFFDFD] dark:bg-[#231C21] border-[#51464C]/10 dark:border-[#F8DCE7]/14 hover:bg-[#FCEEF3]/45 dark:hover:bg-[#2C2229]'
                    }`}
                  >
                    <div>
                      <span className="block font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                        {track.title}
                      </span>
                      <p className="text-xs text-[#72646C] dark:text-[#C3B2BB]">{track.composer}</p>
                    </div>
                    <Disc3 className="w-4 h-4 text-[#627D93] dark:text-[#DCECF7] shrink-0" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <article className="lg:col-span-7 rounded-3xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 sm:p-8 space-y-5 diary-shadow">
              <div className="space-y-1 border-b border-[#51464C]/10 dark:border-[#F8DCE7]/14 pb-4">
                <p className="text-xs uppercase tracking-wide text-[#72646C] dark:text-[#C3B2BB]">
                  {selectedTrack.album}
                </p>
                <h3 className="font-diary text-3xl sm:text-4xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                  {selectedTrack.title}
                </h3>
                <p className="text-sm text-[#72646C] dark:text-[#C3B2BB]">
                  Compositor: {selectedTrack.composer}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-diary text-xl font-semibold text-[#51464C] dark:text-[#F5ECEF] mb-1">
                    Contexto emocional
                  </h4>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#51464C]/90 dark:text-[#E2D4DA]">
                    {selectedTrack.emotionalContext}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FCEEF3]/55 dark:bg-[#2C2229] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-4">
                  <h4 className="font-diary text-xl font-semibold text-[#51464C] dark:text-[#F5ECEF] mb-1">
                    Curiosidade sonora
                  </h4>
                  <p className="text-sm leading-relaxed text-[#51464C]/90 dark:text-[#E2D4DA]">
                    {selectedTrack.musicalNote}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </motion.div>
      )}
    </section>
  );
};
