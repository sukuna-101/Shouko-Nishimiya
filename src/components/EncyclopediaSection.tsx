import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Ear, Feather, HeartHandshake, MessageCircleHeart, Sparkles } from 'lucide-react';
import { OWNER_IMAGES } from '../data/galleryData';
import {
  CURIOSITIES_DATA,
  ENCYCLOPEDIA_FACTS,
  PERSONALITY_TRAITS,
} from '../data/shoukoData';
import type { EncyclopediaTab } from '../types/shouko';
import { filterCuriosities } from '../utils/siteLogic';
import { ResilientImage } from './ResilientImage';

interface EncyclopediaSectionProps {
  activeTab: EncyclopediaTab;
  onChangeTab: (tab: EncyclopediaTab) => void;
  isTranquil: boolean;
}

const TABS: { id: EncyclopediaTab; label: string }[] = [
  { id: 'ficha', label: 'Sobre a Personagem' },
  { id: 'personalidade', label: 'Personalidade e Sentimentos' },
  { id: 'curiosidades', label: 'Curiosidades' },
];

export const EncyclopediaSection: React.FC<EncyclopediaSectionProps> = ({
  activeTab,
  onChangeTab,
  isTranquil,
}) => {
  const [curiosityFilter, setCuriosityFilter] = useState<
    'Todas' | 'Fato confirmado' | 'Interpretação dos fãs'
  >('Todas');

  const filteredCuriosities = filterCuriosities(CURIOSITIES_DATA, curiosityFilter);

  return (
    <section aria-labelledby="encyclopedia-title" className="space-y-10">
      {/* Section Header + Sub-tabs */}
      <div className="space-y-6 border-b border-[#51464C]/10 dark:border-[#F8DCE7]/14 pb-6">
        <div className="space-y-2">
          <p className="text-xs tracking-[0.15em] uppercase text-[#72646C] dark:text-[#C3B2BB]">
            Enciclopédia da Personagem
          </p>
          <h1
            id="encyclopedia-title"
            className="font-diary text-4xl sm:text-5xl font-semibold text-[#51464C] dark:text-[#F5ECEF] text-balance"
          >
            Conhecendo Shouko Nishimiya em detalhes
          </h1>
          <p className="text-base text-[#72646C] dark:text-[#C3B2BB] max-w-2xl leading-relaxed">
            Dados verificados da obra original de Yoshitoki Ōima e do filme da Kyoto Animation,
            reunidos com respeito e cuidado editorial.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Seções da enciclopédia"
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

      {/* Tab 1: Ficha Enciclopédica */}
      {activeTab === 'ficha' && (
        <motion.div
          key="ficha"
          initial={isTranquil ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-5">
              <figure className="rounded-3xl bg-[#FFFDFD] dark:bg-[#231C21] p-3 border border-[#51464C]/10 dark:border-[#F8DCE7]/14 diary-shadow">
                <div className="overflow-hidden rounded-2xl bg-[#FCEEF3] dark:bg-[#2C2229]">
                  <ResilientImage
                    src={OWNER_IMAGES.signLanguage}
                    alt="Shouko Nishimiya comunicando-se em língua de sinais"
                    className="w-full aspect-square object-cover"
                  />
                </div>
                <figcaption className="pt-3 px-2 pb-1 text-xs text-[#72646C] dark:text-[#C3B2BB]">
                  Comunicação em Língua de Sinais Japonesa (Shuwa) · 7 de junho
                </figcaption>
              </figure>

              <div className="rounded-2xl bg-[#DCECF7]/45 dark:bg-[#222B35] border border-[#51464C]/10 dark:border-[#DCECF7]/16 p-5 space-y-3">
                <div className="flex items-center gap-2 text-[#51464C] dark:text-[#F5ECEF]">
                  <Ear className="w-4 h-4 text-[#627D93] dark:text-[#DCECF7]" aria-hidden="true" />
                  <h2 className="font-diary text-xl font-semibold">Sobre sua comunicação</h2>
                </div>
                <p className="text-sm leading-relaxed text-[#51464C]/90 dark:text-[#E2D4DA]">
                  A comunicação de Shouko combina o caderno de anotações, a Língua de Sinais
                  Japonesa (JSL), a leitura labial e vocalizações realizadas com esforço. Quando o
                  interlocutor tem paciência para olhar de frente e conversar com clareza, a troca
                  torna-se natural e afetuosa.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ENCYCLOPEDIA_FACTS.map((fact) => (
                <article
                  key={fact.label}
                  className="rounded-2xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-5 space-y-1.5 diary-shadow"
                >
                  <p className="text-xs tracking-wide uppercase text-[#72646C] dark:text-[#C3B2BB]">
                    {fact.label}
                  </p>
                  <h3 className="font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF] leading-snug">
                    {fact.value}
                  </h3>
                  <p className="text-sm text-[#72646C] dark:text-[#C3B2BB] leading-relaxed">
                    {fact.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Tab 2: Personalidade e Sentimentos */}
      {activeTab === 'personalidade' && (
        <motion.div
          key="personalidade"
          initial={isTranquil ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-10"
        >
          <div className="rounded-3xl bg-gradient-to-r from-[#FCEEF3]/80 via-[#FFFDFD] to-[#EAE1F5]/60 dark:from-[#2C2229] dark:via-[#231C21] dark:to-[#2A2334] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-[#51464C] dark:text-[#F5ECEF]">
              <HeartHandshake className="w-5 h-5 text-[#8E6476] dark:text-[#F8DCE7]" aria-hidden="true" />
              <h2 className="font-diary text-2xl sm:text-3xl font-semibold">
                Sensibilidade, expressão e cuidado emocional
              </h2>
            </div>
            <p className="text-[15.5px] leading-relaxed text-[#51464C]/90 dark:text-[#E2D4DA] max-w-3xl">
              Shouko possui uma doçura imediata, mas sua personalidade é muito mais complexa do que
              um estereótipo frágil. Ela sente frustração, tristeza e medo de machucar quem ama;
              muitas vezes guarda seus sentimentos difíceis para não sobrecarregar a mãe e a irmã.
              Ao longo da história, sua verdadeira força aparece quando ela aprende a pedir ajuda e
              a reconhecer que não precisa pedir desculpas por existir.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PERSONALITY_TRAITS.map((trait) => {
              const bgMap = {
                sakura: 'bg-[#FCEEF3]/55 dark:bg-[#2E222A]',
                sky: 'bg-[#DCECF7]/45 dark:bg-[#222B35]',
                lilac: 'bg-[#EAE1F5]/50 dark:bg-[#2A2334]',
                peach: 'bg-[#F9E3D5]/50 dark:bg-[#332724]',
              }[trait.tone];

              return (
                <article
                  key={trait.id}
                  className={`rounded-3xl border border-[#51464C]/10 dark:border-[#F8DCE7]/14 overflow-hidden diary-shadow ${bgMap} flex flex-col`}
                >
                  <div className="h-64 overflow-hidden bg-[#FFFDFD] dark:bg-[#1B1519]">
                    <ResilientImage
                      src={trait.imageSrc}
                      alt={trait.imageAlt}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between bg-[#FFFDFD]/85 dark:bg-[#231C21]/95">
                    <div className="space-y-2">
                      <h3 className="font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                        {trait.title}
                      </h3>
                      <p className="text-sm font-medium text-[#72646C] dark:text-[#C3B2BB]">
                        {trait.summary}
                      </p>
                      <p className="text-sm leading-relaxed text-[#51464C]/90 dark:text-[#E2D4DA]">
                        {trait.deepDive}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Respectful thematic block */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 space-y-2.5">
              <MessageCircleHeart className="w-5 h-5 text-[#8E6476] dark:text-[#F8DCE7]" aria-hidden="true" />
              <h3 className="font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                Dificuldade de expressar sentimentos
              </h3>
              <p className="text-sm leading-relaxed text-[#72646C] dark:text-[#C3B2BB]">
                Por temer ser mal compreendida ou gerar incômodo, Shouko frequentemente recorre ao
                sorriso apaziguador e ao pedido de desculpas. Expressar mágoa ou amor diretamente
                torna-se um passo corajoso em seu amadurecimento.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 space-y-2.5">
              <BookOpen className="w-5 h-5 text-[#627D93] dark:text-[#DCECF7]" aria-hidden="true" />
              <h3 className="font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                Deficiência e respeito sem romantização
              </h3>
              <p className="text-sm leading-relaxed text-[#72646C] dark:text-[#C3B2BB]">
                A surdez não é tratada como metáfora poética vazia, mas como uma condição real que
                exige acessibilidade, paciência e respeito. A dor provocada pelo bullying nunca é
                glamourizada: ela evidencia a urgência de empatia concreta.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 space-y-2.5">
              <Sparkles className="w-5 h-5 text-[#7A678C] dark:text-[#EAE1F5]" aria-hidden="true" />
              <h3 className="font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                Evolução emocional na narrativa
              </h3>
              <p className="text-sm leading-relaxed text-[#72646C] dark:text-[#C3B2BB]">
                Do silêncio defensivo à abertura gradual ao mundo: Shouko passa a caminhar com os
                amigos, enfrentar conflitos com Sahara e Ueno e planejar seu próprio futuro
                profissional com autonomia.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Tab 3: Curiosidades */}
      {activeTab === 'curiosidades' && (
        <motion.div
          key="curiosidades"
          initial={isTranquil ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#72646C] dark:text-[#C3B2BB] max-w-xl">
              Distinguimos com transparência os fatos confirmados por Yoshitoki Ōima e pela
              produção do filme das leituras simbólicas feitas pelos fãs.
            </p>

            <div
              role="group"
              aria-label="Filtrar curiosidades"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-[#FCEEF3]/80 dark:bg-[#2C2229] p-1.5 border border-[#51464C]/10 dark:border-[#F8DCE7]/14"
            >
              {(['Todas', 'Fato confirmado', 'Interpretação dos fãs'] as const).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setCuriosityFilter(filter)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    curiosityFilter === filter
                      ? 'bg-[#FFFDFD] dark:bg-[#3A2D36] text-[#51464C] dark:text-[#F5ECEF] shadow-sm'
                      : 'text-[#72646C] dark:text-[#C3B2BB] hover:text-[#51464C] dark:hover:text-[#F5ECEF]'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredCuriosities.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 space-y-3 diary-shadow"
              >
                <div className="flex items-center gap-2 text-xs text-[#72646C] dark:text-[#C3B2BB]">
                  <Feather className="w-3.5 h-3.5 text-[#8E6476] dark:text-[#F8DCE7]" aria-hidden="true" />
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      item.verification === 'Fato confirmado'
                        ? 'font-semibold text-[#51464C] dark:text-[#F5ECEF]'
                        : 'italic text-[#7A678C] dark:text-[#DFCFF2]'
                    }
                  >
                    {item.verification}
                  </span>
                </div>
                <h3 className="font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#51464C]/90 dark:text-[#E2D4DA]">
                  {item.content}
                </p>
              </article>
            ))}
          </div>
        </motion.div>
      )}
    </section>
  );
};
