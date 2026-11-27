import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Trash2,
  Upload,
  X,
  ZoomIn,
} from 'lucide-react';
import { GALLERY_CATEGORIES, OWNER_GALLERY_PHOTOS } from '../data/galleryData';
import type { GalleryCategory, GalleryPhoto } from '../types/shouko';
import {
  createGalleryPhotoItem,
  filterGalleryPhotos,
  getAdjacentPhotoIndex,
} from '../utils/siteLogic';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  isTranquil: boolean;
}

const STORAGE_KEY = 'shouko_owner_custom_photos_v1';

export const GallerySection: React.FC<GallerySectionProps> = ({ isTranquil }) => {
  const [customPhotos, setCustomPhotos] = useState<GalleryPhoto[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('Todas');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Add photo form state
  const [newSrc, setNewSrc] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newCaption, setNewCaption] = useState('');
  const [newCategory, setNewCategory] =
    useState<Exclude<GalleryCategory, 'Todas'>>('Shouko sorrindo');
  const [formError, setFormError] = useState<string | null>(null);

  const allPhotos = [...OWNER_GALLERY_PHOTOS, ...customPhotos];
  const visiblePhotos = filterGalleryPhotos(allPhotos, selectedCategory);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customPhotos));
    } catch {
      // Ignore quota errors
    }
  }, [customPhotos]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : getAdjacentPhotoIndex(prev, visiblePhotos.length, 'next')
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : getAdjacentPhotoIndex(prev, visiblePhotos.length, 'prev')
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const handleOpenAddModal = (presetCategory?: Exclude<GalleryCategory, 'Todas'>) => {
    setFormError(null);
    if (presetCategory) {
      setNewCategory(presetCategory);
    } else if (selectedCategory !== 'Todas') {
      setNewCategory(selectedCategory);
    }
    setIsAddModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewSrc(reader.result);
        setFormError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = createGalleryPhotoItem({
      src: newSrc,
      title: newTitle,
      caption: newCaption,
      category: newCategory,
    });

    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    setCustomPhotos((prev) => [result.photo, ...prev]);
    setSelectedCategory(result.photo.category);
    setNewSrc('');
    setNewTitle('');
    setNewCaption('');
    setFormError(null);
    setIsAddModalOpen(false);
  };

  const handleRemoveCustomPhoto = (id: string) => {
    setCustomPhotos((prev) => prev.filter((p) => p.id !== id));
    setLightboxIndex(null);
  };

  const activeLightboxPhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex] ? visiblePhotos[lightboxIndex] : null;

  return (
    <section aria-labelledby="gallery-title" className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#51464C]/10 dark:border-[#F8DCE7]/14 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs tracking-[0.15em] uppercase text-[#72646C] dark:text-[#C3B2BB]">
            Álbum Pessoal · Memórias Visuais
          </p>
          <h1
            id="gallery-title"
            className="font-diary text-4xl sm:text-5xl font-semibold text-[#51464C] dark:text-[#F5ECEF] text-balance"
          >
            Galeria de Lembranças da Shouko
          </h1>
          <p className="text-base text-[#72646C] dark:text-[#C3B2BB] leading-relaxed">
            Espaço dedicado exclusivamente às imagens enviadas pelo proprietário do site, com
            visualização ampliada, legendas personalizadas e organização por categorias.
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleOpenAddModal()}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#51464C] dark:bg-[#F8DCE7] px-5 py-3 text-sm font-medium text-[#FFFDFD] dark:text-[#231C21] hover:bg-[#3F353A] dark:hover:bg-[#FCEEF3] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-end focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
        >
          <ImagePlus className="w-4 h-4" aria-hidden="true" />
          <span>Adicionar foto</span>
        </button>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="group"
        aria-label="Categorias da galeria"
        className="flex flex-wrap gap-1.5"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          const count = filterGalleryPhotos(allPhotos, category).length;
          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7] ${
                isActive
                  ? 'bg-[#FCEEF3] dark:bg-[#3A2A34] text-[#51464C] dark:text-[#F5ECEF] border-[#51464C]/25 dark:border-[#F8DCE7]/35 shadow-sm font-semibold'
                  : 'bg-[#FFFDFD] dark:bg-[#231C21] text-[#72646C] dark:text-[#C3B2BB] border-[#51464C]/10 dark:border-[#F8DCE7]/14 hover:bg-[#FCEEF3]/45 dark:hover:bg-[#2C2229] hover:text-[#51464C] dark:hover:text-[#F5ECEF]'
              }`}
            >
              <span>{category}</span>
              <span className="text-[11px] tabular-nums opacity-75">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Gallery Grid or Empty Category State */}
      {visiblePhotos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visiblePhotos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={isTranquil ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16 }}
              className="group rounded-3xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-3 diary-shadow flex flex-col justify-between"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Ampliar foto: ${photo.title}`}
                className="relative block w-full overflow-hidden rounded-2xl bg-[#FCEEF3]/50 dark:bg-[#2C2229] aspect-square cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFFDFD]/90 dark:bg-[#231C21]/90 text-[#51464C] dark:text-[#F5ECEF] opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm"
                >
                  <ZoomIn className="w-4 h-4" />
                </span>
              </button>

              <figcaption className="pt-4 px-2 pb-2 space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#72646C] dark:text-[#C3B2BB]">
                  <span>{photo.category}</span>
                  {!photo.isOwnerDefault && (
                    <button
                      type="button"
                      onClick={() => handleRemoveCustomPhoto(photo.id)}
                      aria-label={`Remover foto ${photo.title}`}
                      className="inline-flex items-center gap-1 text-[#8E5B69] dark:text-[#F8DCE7] hover:text-[#51464C] dark:hover:text-[#FFFDFD] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Remover</span>
                    </button>
                  )}
                </div>
                <h2 className="font-diary text-2xl font-semibold text-[#51464C] dark:text-[#F5ECEF] leading-snug">
                  {photo.title}
                </h2>
                <p className="text-sm text-[#72646C] dark:text-[#C3B2BB] leading-relaxed">
                  {photo.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-[#FCEEF3]/45 dark:bg-[#2C2229]/75 border border-[#51464C]/10 dark:border-[#F8DCE7]/14 p-10 text-center space-y-4">
          <h2 className="font-diary text-3xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
            Espaço reservado para “{selectedCategory}”
          </h2>
          <p className="text-sm text-[#72646C] dark:text-[#C3B2BB] max-w-md mx-auto leading-relaxed">
            Esta categoria aguarda novas imagens enviadas pelo proprietário do site. Nenhuma foto
            aleatória externa foi colocada aqui para manter a autenticidade do seu álbum.
          </p>
          <button
            type="button"
            onClick={() =>
              handleOpenAddModal(
                selectedCategory === 'Todas' ? 'Shouko sorrindo' : selectedCategory
              )
            }
            className="inline-flex items-center gap-2 rounded-2xl bg-[#51464C] dark:bg-[#F8DCE7] px-5 py-2.5 text-sm font-medium text-[#FFFDFD] dark:text-[#231C21] hover:bg-[#3F353A] dark:hover:bg-[#FCEEF3] transition-colors cursor-pointer"
          >
            <ImagePlus className="w-4 h-4" aria-hidden="true" />
            <span>Adicionar foto nesta categoria</span>
          </button>
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activeLightboxPhoto.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E252A]/82 dark:bg-[#0E0A0D]/88 backdrop-blur-sm p-4 sm:p-6"
        >
          <div className="relative w-full max-w-4xl rounded-3xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/15 dark:border-[#F8DCE7]/18 p-4 sm:p-6 diary-shadow max-h-[92vh] flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <div className="text-xs text-[#72646C] dark:text-[#C3B2BB]">
                <span>{activeLightboxPhoto.category}</span>
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">
                  {lightboxIndex + 1} de {visiblePhotos.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fechar visualização ampliada"
                className="inline-flex items-center justify-center rounded-xl bg-[#FCEEF3] dark:bg-[#2C2229] p-2 text-[#51464C] dark:text-[#F5ECEF] hover:bg-[#F8DCE7] dark:hover:bg-[#3A2A34] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51464C] dark:focus-visible:outline-[#F8DCE7]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex-1 min-h-0 flex items-center justify-center bg-[#FCEEF3]/35 dark:bg-[#181317] rounded-2xl overflow-hidden">
              <ResilientImage
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.title}
                className="max-h-[60vh] w-auto max-w-full object-contain rounded-xl"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        getAdjacentPhotoIndex(lightboxIndex, visiblePhotos.length, 'prev')
                      )
                    }
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDFD]/90 dark:bg-[#231C21]/90 text-[#51464C] dark:text-[#F5ECEF] shadow-md hover:bg-[#FCEEF3] dark:hover:bg-[#3A2A34] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        getAdjacentPhotoIndex(lightboxIndex, visiblePhotos.length, 'next')
                      )
                    }
                    aria-label="Próxima foto"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDFD]/90 dark:bg-[#231C21]/90 text-[#51464C] dark:text-[#F5ECEF] shadow-md hover:bg-[#FCEEF3] dark:hover:bg-[#3A2A34] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="space-y-1 px-1">
              <h2 className="font-diary text-2xl sm:text-3xl font-semibold text-[#51464C] dark:text-[#F5ECEF]">
                {activeLightboxPhoto.title}
              </h2>
              <p className="text-sm text-[#51464C]/90 dark:text-[#E2D4DA] leading-relaxed">
                {activeLightboxPhoto.caption}
              </p>
              {activeLightboxPhoto.contextNote && (
                <p className="text-xs text-[#72646C] dark:text-[#C3B2BB] pt-1">
                  {activeLightboxPhoto.contextNote}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Photo Modal */}
      {isAddModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-photo-heading"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E252A]/60 dark:bg-[#0E0A0D]/80 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-lg rounded-3xl bg-[#FFFDFD] dark:bg-[#231C21] border border-[#51464C]/15 dark:border-[#F8DCE7]/18 p-6 sm:p-7 diary-shadow space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-[#51464C]/10 dark:border-[#F8DCE7]/14 pb-3">
              <h2
                id="add-photo-heading"
                className="font-diary text-3xl font-semibold text-[#51464C] dark:text-[#F5ECEF]"
              >
                Adicionar nova foto ao álbum
              </h2>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                aria-label="Fechar janela de adicionar foto"
                className="rounded-xl p-2 text-[#72646C] dark:text-[#C3B2BB] hover:bg-[#FCEEF3] dark:hover:bg-[#2C2229] hover:text-[#51464C] dark:hover:text-[#F5ECEF] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="photo-file"
                  className="block text-sm font-medium text-[#51464C] dark:text-[#F5ECEF]"
                >
                  Enviar arquivo de imagem
                </label>
                <label
                  htmlFor="photo-file"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-[#51464C]/25 dark:border-[#F8DCE7]/25 bg-[#FCEEF3]/40 dark:bg-[#2C2229] px-4 py-3 text-sm text-[#51464C] dark:text-[#F5ECEF] hover:bg-[#FCEEF3]/70 dark:hover:bg-[#3A2A34] cursor-pointer"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>Escolher imagem do dispositivo</span>
                  <input
                    id="photo-file"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="photo-src"
                  className="block text-sm font-medium text-[#51464C] dark:text-[#F5ECEF]"
                >
                  Ou caminho / URL da imagem
                </label>
                <input
                  id="photo-src"
                  type="text"
                  value={newSrc}
                  onChange={(e) => setNewSrc(e.target.value)}
                  placeholder="/assets/aistudio/... ou https://..."
                  className="w-full rounded-xl border border-[#51464C]/20 dark:border-[#F8DCE7]/20 bg-[#FFFDFD] dark:bg-[#181317] px-3.5 py-2.5 text-sm text-[#51464C] dark:text-[#F5ECEF] placeholder:text-[#72646C]/70 dark:placeholder:text-[#C3B2BB]/60 focus:outline-2 focus:outline-[#51464C] dark:focus:outline-[#F8DCE7]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="photo-title"
                    className="block text-sm font-medium text-[#51464C] dark:text-[#F5ECEF]"
                  >
                    Título
                  </label>
                  <input
                    id="photo-title"
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Ex: Tarde na ponte"
                    className="w-full rounded-xl border border-[#51464C]/20 dark:border-[#F8DCE7]/20 bg-[#FFFDFD] dark:bg-[#181317] px-3.5 py-2.5 text-sm text-[#51464C] dark:text-[#F5ECEF] placeholder:text-[#72646C]/70 dark:placeholder:text-[#C3B2BB]/60 focus:outline-2 focus:outline-[#51464C] dark:focus:outline-[#F8DCE7]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="photo-category"
                    className="block text-sm font-medium text-[#51464C] dark:text-[#F5ECEF]"
                  >
                    Categoria
                  </label>
                  <select
                    id="photo-category"
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as Exclude<GalleryCategory, 'Todas'>)
                    }
                    className="w-full rounded-xl border border-[#51464C]/20 dark:border-[#F8DCE7]/20 bg-[#FFFDFD] dark:bg-[#181317] px-3.5 py-2.5 text-sm text-[#51464C] dark:text-[#F5ECEF] focus:outline-2 focus:outline-[#51464C] dark:focus:outline-[#F8DCE7]"
                  >
                    {GALLERY_CATEGORIES.filter((c) => c !== 'Todas').map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="photo-caption"
                  className="block text-sm font-medium text-[#51464C] dark:text-[#F5ECEF]"
                >
                  Legenda personalizada
                </label>
                <textarea
                  id="photo-caption"
                  rows={3}
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                  placeholder="Escreva uma breve lembrança sobre esta imagem..."
                  className="w-full rounded-xl border border-[#51464C]/20 dark:border-[#F8DCE7]/20 bg-[#FFFDFD] dark:bg-[#181317] px-3.5 py-2.5 text-sm text-[#51464C] dark:text-[#F5ECEF] placeholder:text-[#72646C]/70 dark:placeholder:text-[#C3B2BB]/60 focus:outline-2 focus:outline-[#51464C] dark:focus:outline-[#F8DCE7]"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-sm text-[#8F2D49] dark:text-[#FFD6E2] bg-[#FCEEF3] dark:bg-[#472531] rounded-xl px-3.5 py-2"
                >
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-xl px-4 py-2 text-sm font-medium text-[#72646C] dark:text-[#C3B2BB] hover:bg-[#FCEEF3] dark:hover:bg-[#2C2229] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#51464C] dark:bg-[#F8DCE7] px-5 py-2.5 text-sm font-medium text-[#FFFDFD] dark:text-[#231C21] hover:bg-[#3F353A] dark:hover:bg-[#FCEEF3] cursor-pointer"
                >
                  Salvar na galeria
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
