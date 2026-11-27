import type { GalleryCategory, GalleryPhoto } from '../types/shouko';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Todas',
  'Shouko sorrindo',
  'Momentos fofos',
  'Momentos emocionantes',
  'Cenas do filme',
  'Shouko e Shoya',
  'Wallpapers',
  'Imagens especiais',
];

/**
 * Acervo principal com as imagens enviadas pelo proprietário do site.
 * Para adicionar novas fotos diretamente no código, inclua um novo objeto
 * neste array apontando para o arquivo em /assets/... ou adicione pela interface da galeria.
 */
export const OWNER_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'owner-photo-1',
    src: '/assets/aistudio/45afa97100321cc6db461760a309ea3f_a5be9134.jpg',
    title: 'À beira do rio sob as cerejeiras',
    caption:
      'Entre o murmúrio da água e as pétalas espalhadas pelo caminho de pedra, Shouko olha para trás com serenidade.',
    category: 'Cenas do filme',
    contextNote: 'Imagem enviada pelo proprietário · Paisagem de primavera e cerejeiras',
    isOwnerDefault: true,
    addedAt: '2026-11-26',
  },
  {
    id: 'owner-photo-2',
    src: '/assets/aistudio/fc4dcfaf7210ecfc17541a528b99fd6a_2889de85.jpg',
    title: 'O sorriso na ponte de primavera',
    caption:
      'Com o caderno entre as mãos e flores de cerejeira ao fundo, um sorriso tranquilo que ilumina a ponte.',
    category: 'Shouko sorrindo',
    contextNote: 'Imagem enviada pelo proprietário · Uniforme escolar e caderno',
    isOwnerDefault: true,
    addedAt: '2026-11-26',
  },
  {
    id: 'owner-photo-3',
    src: '/assets/aistudio/4bcf948f4d4a0a62a2e9275007c84c1c_0510a566.jpg',
    title: 'Palavras que nascem das mãos',
    caption:
      'Em linguagem de sinais, um gesto sincero e delicado — quando as mãos traduzem o que o coração deseja dizer.',
    category: 'Momentos fofos',
    contextNote: 'Imagem enviada pelo proprietário · Expressão em Língua de Sinais Japonesa',
    isOwnerDefault: true,
    addedAt: '2026-11-26',
  },
  {
    id: 'owner-photo-4',
    src: '/assets/aistudio/afde82f87fdf5484a0c4e0813d3db990_52f4d073.jpg',
    title: 'O primeiro caderno na sala de aula',
    caption:
      '“耳が聞こえません” (Eu não consigo ouvir). Uma lembrança tocante da coragem silenciosa em sua infância.',
    category: 'Momentos emocionantes',
    contextNote: 'Imagem enviada pelo proprietário · Infância na escola primária',
    isOwnerDefault: true,
    addedAt: '2026-11-26',
  },
];

export const OWNER_IMAGES = {
  riverSakura: '/assets/aistudio/45afa97100321cc6db461760a309ea3f_a5be9134.jpg',
  bridgeSmile: '/assets/aistudio/fc4dcfaf7210ecfc17541a528b99fd6a_2889de85.jpg',
  signLanguage: '/assets/aistudio/4bcf948f4d4a0a62a2e9275007c84c1c_0510a566.jpg',
  notebookChildhood: '/assets/aistudio/afde82f87fdf5484a0c4e0813d3db990_52f4d073.jpg',
} as const;
