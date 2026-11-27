import React from 'react';
import type { NavSection } from '../types/shouko';

interface FooterProps {
  onNavigate: (section: NavSection, subTab?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative z-10 mt-20 border-t border-[#51464C]/10 dark:border-[#F8DCE7]/14 bg-[#FCEEF3]/45 dark:bg-[#20191E]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <p className="font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
              Shouko — A Beleza do Silêncio
            </p>
            <p className="text-sm font-medium text-[#51464C] dark:text-[#F5ECEF]">
              Feito com carinho para Shouko Nishimiya 🌸
            </p>
            <p className="text-xs leading-relaxed text-[#72646C] dark:text-[#C3B2BB] max-w-md">
              Projeto não oficial criado por fãs como homenagem emocional e enciclopédia dedicada à
              personagem, sem vínculo institucional com Yoshitoki Ōima, Kodansha ou Kyoto Animation.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs uppercase tracking-wider text-[#72646C] dark:text-[#C3B2BB]">
              Navegação rápida
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <button
                type="button"
                onClick={() => onNavigate('inicio')}
                className="text-left text-[#51464C] dark:text-[#F5ECEF] hover:underline cursor-pointer"
              >
                Início
              </button>
              <button
                type="button"
                onClick={() => onNavigate('enciclopedia', 'ficha')}
                className="text-left text-[#51464C] dark:text-[#F5ECEF] hover:underline cursor-pointer"
              >
                Enciclopédia
              </button>
              <button
                type="button"
                onClick={() => onNavigate('historia')}
                className="text-left text-[#51464C] dark:text-[#F5ECEF] hover:underline cursor-pointer"
              >
                História Completa
              </button>
              <button
                type="button"
                onClick={() => onNavigate('universo', 'relacionamentos')}
                className="text-left text-[#51464C] dark:text-[#F5ECEF] hover:underline cursor-pointer"
              >
                Relacionamentos
              </button>
              <button
                type="button"
                onClick={() => onNavigate('universo', 'momentos')}
                className="text-left text-[#51464C] dark:text-[#F5ECEF] hover:underline cursor-pointer"
              >
                Momentos Marcantes
              </button>
              <button
                type="button"
                onClick={() => onNavigate('galeria')}
                className="text-left text-[#51464C] dark:text-[#F5ECEF] hover:underline cursor-pointer"
              >
                Galeria de Fotos
              </button>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs leading-relaxed text-[#72646C] dark:text-[#C3B2BB]">
            <p className="uppercase tracking-wider">Sobre a obra original</p>
            <p>
              <strong className="font-medium text-[#51464C] dark:text-[#F5ECEF]">Obra:</strong> Koe
              no Katachi (A Voz do Silêncio)
            </p>
            <p>
              <strong className="font-medium text-[#51464C] dark:text-[#F5ECEF]">Mangá:</strong>{' '}
              Yoshitoki Ōima
            </p>
            <p>
              <strong className="font-medium text-[#51464C] dark:text-[#F5ECEF]">
                Filme (2016):
              </strong>{' '}
              Direção de Naoko Yamada · Kyoto Animation
            </p>
          </div>
        </div>

        <div className="border-t border-[#51464C]/10 dark:border-[#F8DCE7]/14 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#72646C] dark:text-[#C3B2BB]">
          <span>“Há sentimentos que não precisam de palavras para serem compreendidos.”</span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/shouko.html"
              download="shouko.html"
              className="font-medium text-[#51464C] dark:text-[#F5ECEF] hover:underline"
            >
              Baixar versão HTML (VSCodium)
            </a>
            <span>Acervo visual mantido com as imagens do proprietário</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
