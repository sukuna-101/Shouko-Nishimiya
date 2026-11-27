import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateReadingProgress,
  createGalleryPhotoItem,
  filterCuriosities,
  filterGalleryPhotos,
  filterQuotes,
  getAdjacentPhotoIndex,
  toggleRevealedChapter,
} from './siteLogic';
import type { CuriosityItem, GalleryPhoto, QuoteReflection } from '../types/shouko';

const samplePhotos: GalleryPhoto[] = [
  {
    id: '1',
    src: '/assets/aistudio/a.jpg',
    title: 'Foto 1',
    caption: 'Sorriso suave',
    category: 'Shouko sorrindo',
    addedAt: '2026-11-26',
  },
  {
    id: '2',
    src: '/assets/aistudio/b.jpg',
    title: 'Foto 2',
    caption: 'Caderno na escola',
    category: 'Momentos emocionantes',
    addedAt: '2026-11-26',
  },
];

test('filterGalleryPhotos returns all on Todas and filters by category', () => {
  assert.equal(filterGalleryPhotos(samplePhotos, 'Todas').length, 2);
  const smiling = filterGalleryPhotos(samplePhotos, 'Shouko sorrindo');
  assert.equal(smiling.length, 1);
  assert.equal(smiling[0].id, '1');
  assert.equal(filterGalleryPhotos(samplePhotos, 'Wallpapers').length, 0);
});

test('getAdjacentPhotoIndex wraps cleanly in both directions', () => {
  assert.equal(getAdjacentPhotoIndex(0, 4, 'prev'), 3);
  assert.equal(getAdjacentPhotoIndex(3, 4, 'next'), 0);
  assert.equal(getAdjacentPhotoIndex(1, 4, 'next'), 2);
  assert.equal(getAdjacentPhotoIndex(0, 0, 'next'), -1);
});

test('createGalleryPhotoItem validates required fields and unsafe URLs', () => {
  const emptySrc = createGalleryPhotoItem({
    src: '',
    title: 'Título',
    caption: 'Legenda',
    category: 'Momentos fofos',
  });
  assert.equal(emptySrc.ok, false);

  const unsafeUrl = createGalleryPhotoItem({
    src: 'javascript:alert(1)',
    title: 'Título',
    caption: 'Legenda',
    category: 'Momentos fofos',
  });
  assert.equal(unsafeUrl.ok, false);

  const valid = createGalleryPhotoItem(
    {
      src: '/assets/aistudio/4bcf948f4d4a0a62a2e9275007c84c1c_0510a566.jpg',
      title: 'Gesto em sinais',
      caption: 'Shouko se expressando com gentileza',
      category: 'Momentos fofos',
    },
    '2026-11-26T12:00:00.000Z'
  );
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.photo.title, 'Gesto em sinais');
    assert.equal(valid.photo.addedAt, '2026-11-26');
  }
});

test('toggleRevealedChapter reveals and hides spoiler chapter IDs', () => {
  const revealed = toggleRevealedChapter([], 'cap-5');
  assert.deepEqual(revealed, ['cap-5']);
  const hidden = toggleRevealedChapter(revealed, 'cap-5');
  assert.deepEqual(hidden, []);
});

test('calculateReadingProgress clamps between 0 and 100', () => {
  assert.equal(calculateReadingProgress(0, 2000, 900), 0);
  assert.equal(calculateReadingProgress(550, 2000, 900), 50);
  assert.equal(calculateReadingProgress(5000, 2000, 900), 100);
  assert.equal(calculateReadingProgress(0, 800, 900), 0);
});

test('filterCuriosities and filterQuotes separate confirmed facts from interpretations', () => {
  const curiosities: CuriosityItem[] = [
    {
      id: 'c1',
      category: 'Nome',
      title: 'Kanji de vidro',
      content: '...',
      verification: 'Fato confirmado',
    },
    {
      id: 'c2',
      category: 'Simbolismo',
      title: 'Pétalas',
      content: '...',
      verification: 'Interpretação dos fãs',
    },
  ];
  assert.equal(filterCuriosities(curiosities, 'Fato confirmado').length, 1);
  assert.equal(filterCuriosities(curiosities, 'Interpretação dos fãs').length, 1);

  const quotes: QuoteReflection[] = [
    {
      id: 'q1',
      text: '...',
      sourceLabel: 'Filme',
      kind: 'Fala verificada da obra',
      context: '...',
      tone: 'sakura',
    },
    {
      id: 'q2',
      text: '...',
      sourceLabel: 'Diário',
      kind: 'Reflexão do site',
      context: '...',
      tone: 'sky',
    },
  ];
  assert.equal(filterQuotes(quotes, 'Fala verificada da obra').length, 1);
  assert.equal(filterQuotes(quotes, 'Reflexão do site').length, 1);
});
