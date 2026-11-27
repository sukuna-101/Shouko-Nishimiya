import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Compass, Flower2, Heart, Image as ImageIcon } from 'lucide-react';
import { OWNER_IMAGES } from '../data/galleryData';
import type { NavSection } from '../types/shouko';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onNavigate: (section: NavSection, subTab?: string) => void;
  isTranquil: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, isTranquil }) => {
  return (
    <div className="space-y-16 lg:space-y-24">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-stretch pt-1 lg:pt-8">
        <motion.div
          initial={isTranquil ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center space-y-4 sm:space-y-6"
        >
          <p className="text-xs sm:text-sm tracking-[0.16em] uppercase text-[#72646C] dark:text-[#C3B2BB]">
            Koe no Katachi · Diário Emocional
          </p>

          <h1 className="font-diary text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#51464C] dark:text-[#F5ECEF] leading-[1.06] text-balance">
            Shouko Nishimiya
          </h1>

          <p className="font-diary text-xl sm:text-3xl italic text-[#6E5C65] dark:text-[#E5CDD8] leading-snug max-w-2xl">
            “Mesmo no silêncio, existem sentimentos que merecem ser ouvidos.”
          </p>

          <p className="text-sm sm:text-[17px] leading-relaxed text-[#51464C]/90 dark:text-[#E2D4DA] max-w-xl">
            Há sentimentos que não precisam de palavras para serem compreendidos. Entre páginas de
            caderno, flores de cerejeira e gestos cuidadosos em língua de sinais, este espaço reúne
            com carinho a história, a delicadeza e o amadurecimento de Shouko.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('historia')}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#51464C] dark:bg-[#F8DCE7] px-5 py-3 sm:px-6 sm:py-3.5 text-sm font-medium text-[#FFFDFD] dark:text-[#231C21] hover:bg-[#3F353A] dark:hover:bg-[#FCEEF3] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
            >
              <span>Conhecer sua história</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('universo')}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#FCEEF3] dark:bg-[#2C2229] border border-[#51464C]/12 dark:border-[#F8DCE7]/18 px-5 py-3 sm:px-6 sm:py-3.5 text-sm font-medium text-[#51464C] dark:text-[#F5ECEF] hover:bg-[#F8DCE7] dark:hover:bg-[#3A2A34] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
            >
              <Compass className="w-4 h-4 text-[#8A6173] dark:text-[#F8DCE7]" aria-hidden="true" />
              <span>Explorar o universo</span>
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={isTranquil ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col"
        >
          <figure className="relative flex-1 rounded-3xl bg-[#FFFDFD] dark:bg-[#231C21] p-3 border border-[#51464C]/10 dark:border-[#F8DCE7]/14 diary-shadow flex flex-col">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-[4/4] lg:aspect-auto lg:flex-1 bg-[#FCEEF3] dark:bg-[#2C2229]">
              <ResilientImage
                src={OWNER_IMAGES.riverSakura}
                alt="Shouko Nishimiya à beira do rio cercada por cerejeiras e pétalas"
                className="h-full w-full object-cover object-[50%_22%]"
              />
            </div>
            <figcaption className="pt-3 px-2 pb-1 flex items-center justify-between text-xs text-[#72646C] dark:text-[#C3B2BB]">
              <span className="font-diary italic text-sm text-[#51464C] dark:text-[#F5ECEF]">
                西宮 硝子 · Primavera à beira do rio
              </span>
              <span>Koe no Katachi</span>
            </figcaption>
          </figure>
        </motion.div>
      </section>

      {/* Emotional Presentation Section */}
      <section
        aria-labelledby="presentation-heading"
        className="rounded-3xl bg-gradient-to-br from-[#FCEEF3]/80 via-[#FFFDFD] to-[#DCECF7]/55 dark:from-[#2A2027] dark:via-[#231C21] dark:to-[#1F2730] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 sm:p-10 lg:p-14 diary-shadow"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#51464C]/10 dark:border-[#F8DCE7]/14 bg-[#FFFDFD] dark:bg-[#1B1519] p-2.5">
              <ResilientImage
                src={OWNER_IMAGES.bridgeSmile}
                alt="Shouko Nishimiya segurando seu caderno e sorrindo suavemente na ponte"
                className="w-full aspect-square object-cover rounded-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs tracking-[0.15em] uppercase text-[#72646C] dark:text-[#C3B2BB]">
              Apresentação · A Alma da História
            </p>
            <h2
              id="presentation-heading"
              className="font-diary text-3xl sm:text-4xl font-semibold text-[#51464C] dark:text-[#F5ECEF] text-balance"
            >
              Quem é Shouko e por que sua voz ecoa tão fundo
            </h2>
            <div className="space-y-4 text-[15.5px] leading-relaxed text-[#51464C]/90 dark:text-[#E2D4DA] max-w-2xl">
              <p>
                Em <em>Koe no Katachi (A Voz do Silêncio)</em>, Shouko Nishimiya não é apenas uma
                personagem que enfrenta a surdez em uma sociedade pouco preparada para escutar com
                paciência. Ela é o coração emocional da narrativa — alguém que carrega cicatrizes
                reais de rejeição, mas continua acreditando que é possível tocar o outro com
                gentileza.
              </p>
              <p>
                Sua importância na obra vai muito além de despertar remorso em quem a feriu. A
                jornada de Shouko revela como o isolamento e a culpa silenciosa machucam por dentro,
                mas também mostra que a cura começa quando encontramos pessoas dispostas a aprender
                nossa linguagem e caminhar ao nosso lado sob as cerejeiras.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Chapters Portal */}
      <section aria-labelledby="portals-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#51464C]/10 dark:border-[#F8DCE7]/14 pb-4">
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#72646C] dark:text-[#C3B2BB]">
              Índice do Diário
            </p>
            <h2
              id="portals-heading"
              className="font-diary text-3xl font-semibold text-[#51464C] dark:text-[#F5ECEF]"
            >
              Capítulos para explorar este universo
            </h2>
          </div>
          <p className="text-sm text-[#72646C] dark:text-[#C3B2BB]">
            Cada seção reúne fatos verificados da obra e memórias visuais.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <button
            type="button"
            onClick={() => onNavigate('enciclopedia', 'ficha')}
            className="group text-left rounded-2xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 hover:bg-[#FCEEF3]/60 dark:hover:bg-[#31252D] transition-colors duration-200 cursor-pointer diary-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
          >
            <BookOpen className="w-5 h-5 text-[#8E6476] dark:text-[#F8DCE7] mb-4" aria-hidden="true" />
            <h3 className="font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF] mb-2">
              Enciclopédia & Traços
            </h3>
            <p className="text-sm text-[#72646C] dark:text-[#C3B2BB] leading-relaxed">
              Ficha completa, língua de sinais, personalidade, sentimentos e curiosidades confirmadas.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('historia')}
            className="group text-left rounded-2xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 hover:bg-[#DCECF7]/50 dark:hover:bg-[#222B35] transition-colors duration-200 cursor-pointer diary-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
          >
            <Flower2 className="w-5 h-5 text-[#627D93] dark:text-[#DCECF7] mb-4" aria-hidden="true" />
            <h3 className="font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF] mb-2">
              História Completa
            </h3>
            <p className="text-sm text-[#72646C] dark:text-[#C3B2BB] leading-relaxed">
              Linha do tempo interativa em 10 capítulos, com avisos de spoilers cuidadosos.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('universo', 'relacionamentos')}
            className="group text-left rounded-2xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 hover:bg-[#EAE1F5]/55 dark:hover:bg-[#2A2334] transition-colors duration-200 cursor-pointer diary-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
          >
            <Heart className="w-5 h-5 text-[#7A678C] dark:text-[#EAE1F5] mb-4" aria-hidden="true" />
            <h3 className="font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF] mb-2">
              Relações & Momentos
            </h3>
            <p className="text-sm text-[#72646C] dark:text-[#C3B2BB] leading-relaxed">
              Laços com 8 personagens, páginas do diário, frases verificadas e trilha sonora.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('galeria')}
            className="group text-left rounded-2xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-6 hover:bg-[#F9E3D5]/55 dark:hover:bg-[#332724] transition-colors duration-200 cursor-pointer diary-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
          >
            <ImageIcon className="w-5 h-5 text-[#906F5C] dark:text-[#F9E3D5] mb-4" aria-hidden="true" />
            <h3 className="font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF] mb-2">
              Galeria de Fotos
            </h3>
            <p className="text-sm text-[#72646C] dark:text-[#C3B2BB] leading-relaxed">
              Álbum curado com as imagens do proprietário, categorias e visualização em tela cheia.
            </p>
          </button>
        </div>
      </section>
    </div>
  );
};
