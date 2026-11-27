import type {
  CuriosityItem,
  GalleryCategory,
  GalleryPhoto,
  QuoteReflection,
} from '../types/shouko';

export function filterGalleryPhotos(
  photos: GalleryPhoto[],
  category: GalleryCategory
): GalleryPhoto[] {
  if (category === 'Todas') {
    return photos;
  }
  return photos.filter((photo) => photo.category === category);
}

export function getAdjacentPhotoIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev'
): number {
  if (total <= 0) {
    return -1;
  }
  if (currentIndex < 0 || currentIndex >= total) {
    return 0;
  }
  if (direction === 'next') {
    return (currentIndex + 1) % total;
  }
  return (currentIndex - 1 + total) % total;
}

export interface NewPhotoInput {
  src: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'Todas'>;
  contextNote?: string;
}

export type ValidationResult =
  | { ok: true; photo: GalleryPhoto }
  | { ok: false; error: string };

export function createGalleryPhotoItem(
  input: NewPhotoInput,
  nowIso = new Date().toISOString()
): ValidationResult {
  const src = input.src.trim();
  const title = input.title.trim();
  const caption = input.caption.trim();

  if (!src) {
    return { ok: false, error: 'Selecione um arquivo de imagem ou informe o caminho da foto.' };
  }
  const isSafeSource =
    src.startsWith('/') ||
    src.startsWith('data:image/') ||
    src.startsWith('https://') ||
    src.startsWith('http://');
  if (!isSafeSource) {
    return {
      ok: false,
      error: 'O caminho da imagem deve ser local (/assets/...), URL válida ou arquivo enviado.',
    };
  }
  if (!title) {
    return { ok: false, error: 'Informe um título delicado para identificar a imagem.' };
  }
  if (!caption) {
    return { ok: false, error: 'Escreva uma legenda personalizada para esta lembrança.' };
  }

  return {
    ok: true,
    photo: {
      id: `owner-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      src,
      title,
      caption,
      category: input.category,
      contextNote: input.contextNote?.trim() || 'Adicionada pelo proprietário do álbum',
      isOwnerDefault: false,
      addedAt: nowIso.slice(0, 10),
    },
  };
}

export function toggleRevealedChapter(
  revealedIds: string[],
  chapterId: string
): string[] {
  if (revealedIds.includes(chapterId)) {
    return revealedIds.filter((id) => id !== chapterId);
  }
  return [...revealedIds, chapterId];
}

export function calculateReadingProgress(
  scrollY: number,
  docHeight: number,
  viewportHeight: number
): number {
  const scrollable = docHeight - viewportHeight;
  if (scrollable <= 0) {
    return 0;
  }
  const raw = (scrollY / scrollable) * 100;
  return Math.max(0, Math.min(100, Math.round(raw)));
}

export function filterCuriosities(
  items: CuriosityItem[],
  filter: 'Todas' | 'Fato confirmado' | 'Interpretação dos fãs'
): CuriosityItem[] {
  if (filter === 'Todas') {
    return items;
  }
  return items.filter((item) => item.verification === filter);
}

export function filterQuotes(
  items: QuoteReflection[],
  filter: 'Todas' | 'Fala verificada da obra' | 'Reflexão do site'
): QuoteReflection[] {
  if (filter === 'Todas') {
    return items;
  }
  return items.filter((item) => item.kind === filter);
}
