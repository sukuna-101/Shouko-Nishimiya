export type NavSection =
  | 'inicio'
  | 'enciclopedia'
  | 'historia'
  | 'universo'
  | 'galeria';

export type EncyclopediaTab = 'ficha' | 'personalidade' | 'curiosidades';
export type UniverseTab = 'relacionamentos' | 'momentos' | 'frases' | 'trilha';

export type GalleryCategory =
  | 'Todas'
  | 'Shouko sorrindo'
  | 'Momentos fofos'
  | 'Momentos emocionantes'
  | 'Cenas do filme'
  | 'Shouko e Shoya'
  | 'Wallpapers'
  | 'Imagens especiais';

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'Todas'>;
  contextNote?: string;
  isOwnerDefault?: boolean;
  addedAt: string;
}

export interface TimelineChapter {
  id: string;
  number: string;
  title: string;
  period: string;
  summary: string;
  narrative: string;
  emotionalNote: string;
  hasSpoiler: boolean;
  spoilerWarning?: string;
  accentColor: 'sakura' | 'sky' | 'lilac' | 'peach';
  imageSrc?: string;
  imageAlt?: string;
}

export interface CharacterRelationship {
  id: string;
  name: string;
  japaneseName: string;
  role: string;
  whoIs: string;
  relationship: string;
  keyMoments: string[];
  storyImpact: string;
  tone: 'sakura' | 'sky' | 'lilac' | 'peach';
  featuredImage?: string;
}

export interface NotableMoment {
  id: string;
  diaryPage: string;
  title: string;
  description: string;
  context: string;
  emotionalImportance: string;
  imageSrc: string;
  imageAlt: string;
}

export interface CuriosityItem {
  id: string;
  category: string;
  title: string;
  content: string;
  verification: 'Fato confirmado' | 'Interpretação dos fãs';
}

export interface QuoteReflection {
  id: string;
  text: string;
  sourceLabel: string;
  kind: 'Fala verificada da obra' | 'Reflexão do site';
  context: string;
  tone: 'sakura' | 'sky' | 'lilac' | 'peach';
}

export interface SoundtrackItem {
  id: string;
  title: string;
  composer: string;
  album: string;
  emotionalContext: string;
  musicalNote: string;
  tone: 'sakura' | 'sky' | 'lilac' | 'peach';
}
