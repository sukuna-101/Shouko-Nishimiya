import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GALLERY_CATEGORIES, OWNER_GALLERY_PHOTOS } from '../src/data/galleryData';
import {
  CURIOSITIES_DATA,
  ENCYCLOPEDIA_FACTS,
  NOTABLE_MOMENTS,
  PERSONALITY_TRAITS,
  QUOTES_AND_REFLECTIONS,
  RELATIONSHIPS_DATA,
  SOUNDTRACK_DATA,
  TIMELINE_CHAPTERS,
} from '../src/data/shoukoData';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function toBase64DataUri(publicRelativePath: string): string {
  const cleanRel = publicRelativePath.replace(/^\/+/, '');
  const fullPath = path.join(ROOT, 'public', cleanRel);
  if (!fs.existsSync(fullPath)) {
    return publicRelativePath;
  }
  const buffer = fs.readFileSync(fullPath);
  return `data:image/jpeg;base64,${buffer.toString('base64')}`;
}

const embeddedImages: Record<string, string> = {
  '/assets/aistudio/45afa97100321cc6db461760a309ea3f_a5be9134.jpg': toBase64DataUri(
    '/assets/aistudio/45afa97100321cc6db461760a309ea3f_a5be9134.jpg'
  ),
  '/assets/aistudio/fc4dcfaf7210ecfc17541a528b99fd6a_2889de85.jpg': toBase64DataUri(
    '/assets/aistudio/fc4dcfaf7210ecfc17541a528b99fd6a_2889de85.jpg'
  ),
  '/assets/aistudio/4bcf948f4d4a0a62a2e9275007c84c1c_0510a566.jpg': toBase64DataUri(
    '/assets/aistudio/4bcf948f4d4a0a62a2e9275007c84c1c_0510a566.jpg'
  ),
  '/assets/aistudio/afde82f87fdf5484a0c4e0813d3db990_52f4d073.jpg': toBase64DataUri(
    '/assets/aistudio/afde82f87fdf5484a0c4e0813d3db990_52f4d073.jpg'
  ),
};

const dataPayload = {
  facts: ENCYCLOPEDIA_FACTS,
  traits: PERSONALITY_TRAITS,
  timeline: TIMELINE_CHAPTERS,
  relationships: RELATIONSHIPS_DATA,
  moments: NOTABLE_MOMENTS,
  curiosities: CURIOSITIES_DATA,
  quotes: QUOTES_AND_REFLECTIONS,
  soundtrack: SOUNDTRACK_DATA,
  categories: GALLERY_CATEGORIES,
  photos: OWNER_GALLERY_PHOTOS,
};

const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Shouko — A Beleza do Silêncio | Versão HTML</title>
  <meta name="description" content="Enciclopédia emocional e diário interativo dedicado à Shouko Nishimiya, de Koe no Katachi (A Voz do Silêncio)." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg-page: #FFFDFD;
      --bg-card: #FFFDFD;
      --bg-blush: #FCEEF3;
      --bg-sakura: #F8DCE7;
      --bg-sky: #DCECF7;
      --bg-lilac: #EAE1F5;
      --bg-peach: #F9E3D5;
      --text-main: #51464C;
      --text-muted: #72646C;
      --border-soft: rgba(81, 70, 76, 0.12);
      --btn-primary-bg: #51464C;
      --btn-primary-fg: #FFFDFD;
      --shadow-diary: 0 10px 30px -12px rgba(81, 70, 76, 0.08), 0 2px 8px -2px rgba(248, 220, 231, 0.4);
    }

    html.dark {
      --bg-page: #181317;
      --bg-card: #231C21;
      --bg-blush: #2C2229;
      --bg-sakura: #3A2A34;
      --bg-sky: #1F2730;
      --bg-lilac: #272131;
      --bg-peach: #2F2421;
      --text-main: #F5ECEF;
      --text-muted: #C3B2BB;
      --border-soft: rgba(248, 220, 231, 0.14);
      --btn-primary-bg: #F8DCE7;
      --btn-primary-fg: #231C21;
      --shadow-diary: 0 14px 34px -14px rgba(0, 0, 0, 0.55), 0 2px 10px -2px rgba(248, 220, 231, 0.06);
    }

    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      color: var(--text-main);
      background-color: var(--bg-page);
      background-image:
        radial-gradient(circle at 12% 10%, rgba(248, 220, 231, 0.35) 0%, transparent 42%),
        radial-gradient(circle at 88% 18%, rgba(220, 236, 247, 0.35) 0%, transparent 40%),
        radial-gradient(circle at 75% 82%, rgba(234, 225, 245, 0.28) 0%, transparent 45%);
      transition: background-color 0.25s ease, color 0.25s ease;
      line-height: 1.6;
    }
    html.dark body {
      background-image:
        radial-gradient(circle at 12% 10%, rgba(166, 108, 134, 0.14) 0%, transparent 42%),
        radial-gradient(circle at 88% 18%, rgba(98, 133, 166, 0.12) 0%, transparent 40%),
        radial-gradient(circle at 75% 82%, rgba(132, 110, 162, 0.12) 0%, transparent 45%);
    }
    body.tranquil { background-image: none; }

    h1, h2, h3, h4, .font-diary {
      font-family: "Cormorant Garamond", Georgia, serif;
      margin: 0;
    }
    p { margin: 0; }
    button { font-family: inherit; cursor: pointer; }

    .progress-track {
      position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 60;
      background: var(--bg-blush); pointer-events: none;
    }
    .progress-bar {
      height: 100%; width: 100%; transform-origin: left; transform: scaleX(0);
      background: linear-gradient(90deg, #F8DCE7, #DCECF7, #EAE1F5);
    }

    header {
      position: sticky; top: 0; z-index: 40;
      border-bottom: 1px solid var(--border-soft);
      background: color-mix(in srgb, var(--bg-page) 90%, transparent);
      backdrop-filter: blur(10px);
    }
    .header-inner {
      max-width: 1152px; margin: 0 auto; height: 64px; padding: 0 20px;
      display: flex; align-items: center; justify-content: space-between; gap: 16px;
    }
    .brand {
      border: none; background: transparent; color: var(--text-main);
      font-family: "Cormorant Garamond", Georgia, serif; font-size: 1.55rem; font-weight: 600;
      white-space: nowrap;
    }
    nav.main-nav { display: flex; align-items: center; gap: 22px; overflow-x: auto; }
    .nav-btn {
      border: none; background: transparent; color: var(--text-muted); font-size: 0.875rem;
      font-weight: 500; padding: 6px 2px; border-bottom: 2px solid transparent; white-space: nowrap;
    }
    .nav-btn.active { color: var(--text-main); font-weight: 600; border-bottom-color: #C98FA7; }
    .header-actions { display: flex; align-items: center; gap: 8px; }
    .btn-ghost {
      border: 1px solid var(--border-soft); background: var(--bg-card); color: var(--text-main);
      border-radius: 12px; padding: 7px 12px; font-size: 0.8125rem; font-weight: 500; white-space: nowrap;
    }
    .btn-blush {
      border: 1px solid var(--border-soft); background: var(--bg-blush); color: var(--text-main);
      border-radius: 12px; padding: 7px 14px; font-size: 0.8125rem; font-weight: 500; white-space: nowrap;
    }
    .btn-primary {
      border: none; background: var(--btn-primary-bg); color: var(--btn-primary-fg);
      border-radius: 16px; padding: 12px 22px; font-size: 0.875rem; font-weight: 600; white-space: nowrap;
    }
    .btn-secondary {
      border: 1px solid var(--border-soft); background: var(--bg-blush); color: var(--text-main);
      border-radius: 16px; padding: 12px 22px; font-size: 0.875rem; font-weight: 500; white-space: nowrap;
    }

    main { max-width: 1152px; margin: 0 auto; padding: 36px 20px 64px; position: relative; z-index: 2; }
    .section-hidden { display: none !important; }
    .kicker { font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--text-muted); }
    .lead { color: var(--text-muted); max-width: 42rem; }
    .card {
      background: var(--bg-card); border: 1px solid var(--border-soft); border-radius: 24px;
      padding: 24px; box-shadow: var(--shadow-diary);
    }
    .hero-grid { display: grid; grid-template-columns: 1.2fr 0.9fr; gap: 40px; align-items: stretch; }
    .hero-title { font-size: clamp(2.5rem, 5vw, 4.4rem); font-weight: 600; line-height: 1.06; margin: 10px 0 14px; }
    .hero-quote { font-family: "Cormorant Garamond", serif; font-style: italic; font-size: clamp(1.35rem, 2.5vw, 1.85rem); color: var(--text-muted); margin-bottom: 14px; }
    .hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 22px; }
    .photo-frame { background: var(--bg-card); border: 1px solid var(--border-soft); border-radius: 24px; padding: 12px; box-shadow: var(--shadow-diary); }
    .photo-frame img { width: 100%; display: block; border-radius: 16px; object-fit: cover; }
    .photo-caption { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--text-muted); padding: 10px 6px 2px; }

    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; }
    .tabs { display: inline-flex; flex-wrap: wrap; gap: 6px; padding: 6px; border-radius: 16px; background: var(--bg-blush); border: 1px solid var(--border-soft); margin: 18px 0 26px; }
    .tab-btn { border: none; background: transparent; color: var(--text-muted); border-radius: 12px; padding: 8px 14px; font-size: 0.875rem; font-weight: 500; }
    .tab-btn.active { background: var(--bg-card); color: var(--text-main); font-weight: 600; box-shadow: 0 2px 6px rgba(0,0,0,0.06); }

    .char-layout { display: grid; grid-template-columns: 5fr 7fr; gap: 28px; align-items: start; }
    .char-btn {
      width: 100%; text-align: left; border: 1px solid var(--border-soft); background: var(--bg-card);
      color: var(--text-main); border-radius: 16px; padding: 14px 16px; margin-bottom: 10px;
      display: flex; justify-content: space-between; align-items: center; gap: 12px;
    }
    .char-btn.active { background: var(--bg-blush); border-color: rgba(201, 143, 167, 0.5); }

    .spoiler-box {
      border-radius: 16px; border: 1px solid var(--border-soft); background: var(--bg-card);
      padding: 18px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; margin-top: 12px;
    }
    .gallery-img-btn {
      border: none; padding: 0; background: var(--bg-blush); width: 100%; aspect-ratio: 1 / 1;
      overflow: hidden; border-radius: 16px; display: block;
    }
    .gallery-img-btn img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
    .gallery-img-btn:hover img { transform: scale(1.04); }

    .modal-backdrop {
      position: fixed; inset: 0; z-index: 80; background: rgba(24, 19, 23, 0.82);
      backdrop-filter: blur(6px); display: flex; align-items: center; justify-content: center; padding: 20px;
    }
    .modal-card {
      width: 100%; max-width: 820px; max-height: 92vh; overflow-y: auto;
      background: var(--bg-card); color: var(--text-main); border: 1px solid var(--border-soft);
      border-radius: 24px; padding: 22px; box-shadow: var(--shadow-diary);
    }
    .input-field {
      width: 100%; border-radius: 12px; border: 1px solid var(--border-soft);
      background: var(--bg-page); color: var(--text-main); padding: 10px 12px; font-family: inherit; font-size: 0.9rem;
    }

    footer {
      border-top: 1px solid var(--border-soft); background: color-mix(in srgb, var(--bg-blush) 55%, var(--bg-page));
      padding: 40px 20px; margin-top: 64px;
    }
    .footer-inner { max-width: 1152px; margin: 0 auto; display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 28px; }
    .back-top {
      position: fixed; right: 22px; bottom: 22px; z-index: 50; width: 42px; height: 42px;
      border-radius: 999px; border: 1px solid var(--border-soft); background: var(--bg-card); color: var(--text-main);
      box-shadow: var(--shadow-diary); display: none; align-items: center; justify-content: center;
    }

    @media (max-width: 900px) {
      .hero-grid, .grid-2, .grid-3, .grid-4, .char-layout, .footer-inner { grid-template-columns: 1fr; }
      nav.main-nav { gap: 12px; }
    }
  </style>
</head>
<body>
  <div class="progress-track"><div id="progress-bar" class="progress-bar"></div></div>

  <header>
    <div class="header-inner">
      <button type="button" class="brand" onclick="navigate('inicio')">Shouko</button>
      <nav class="main-nav" aria-label="Navegação principal">
        <button type="button" class="nav-btn active" data-nav="inicio" onclick="navigate('inicio')">Início</button>
        <button type="button" class="nav-btn" data-nav="enciclopedia" onclick="navigate('enciclopedia')">Enciclopédia</button>
        <button type="button" class="nav-btn" data-nav="historia" onclick="navigate('historia')">História</button>
        <button type="button" class="nav-btn" data-nav="universo" onclick="navigate('universo')">Universo</button>
        <button type="button" class="nav-btn" data-nav="galeria" onclick="navigate('galeria')">Galeria</button>
      </nav>
      <div class="header-actions">
        <button type="button" id="theme-toggle" class="btn-ghost" onclick="toggleTheme()">Modo escuro</button>
        <button type="button" id="tranquil-toggle" class="btn-blush" onclick="toggleTranquil()">Tranquilidade</button>
      </div>
    </div>
  </header>

  <main>
    <!-- INÍCIO -->
    <section id="sec-inicio">
      <div class="hero-grid">
        <div style="display:flex;flex-direction:column;justify-content:center;">
          <p class="kicker">Koe no Katachi · Diário Emocional</p>
          <h1 class="hero-title">Shouko Nishimiya</h1>
          <p class="hero-quote">“Mesmo no silêncio, existem sentimentos que merecem ser ouvidos.”</p>
          <p style="max-width:36rem;">Há sentimentos que não precisam de palavras para serem compreendidos. Entre páginas de caderno, flores de cerejeira e gestos cuidadosos em língua de sinais, este espaço reúne com carinho a história, a delicadeza e o amadurecimento de Shouko.</p>
          <div class="hero-actions">
            <button type="button" class="btn-primary" onclick="navigate('historia')">Conhecer sua história →</button>
            <button type="button" class="btn-secondary" onclick="navigate('universo')">Explorar o universo</button>
          </div>
        </div>
        <figure class="photo-frame" style="margin:0;">
          <img data-img="/assets/aistudio/45afa97100321cc6db461760a309ea3f_a5be9134.jpg" src="./public/assets/aistudio/45afa97100321cc6db461760a309ea3f_a5be9134.jpg" alt="Shouko Nishimiya à beira do rio cercada por cerejeiras" style="aspect-ratio:4/4;" />
          <figcaption class="photo-caption">
            <span class="font-diary" style="font-style:italic;font-size:0.95rem;color:var(--text-main);">西宮 硝子 · Primavera à beira do rio</span>
            <span>Koe no Katachi</span>
          </figcaption>
        </figure>
      </div>

      <div class="card" style="margin-top:48px;background:linear-gradient(135deg, var(--bg-blush), var(--bg-card), var(--bg-sky));">
        <div class="hero-grid" style="grid-template-columns:0.85fr 1.15fr;align-items:center;">
          <div class="photo-frame" style="margin:0;">
            <img data-img="/assets/aistudio/fc4dcfaf7210ecfc17541a528b99fd6a_2889de85.jpg" src="./public/assets/aistudio/fc4dcfaf7210ecfc17541a528b99fd6a_2889de85.jpg" alt="Shouko sorrindo na ponte com seu caderno" style="aspect-ratio:1/1;" />
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <p class="kicker">Apresentação · A Alma da História</p>
            <h2 style="font-size:2.2rem;">Quem é Shouko e por que sua voz ecoa tão fundo</h2>
            <p>Em <em>Koe no Katachi (A Voz do Silêncio)</em>, Shouko Nishimiya não é apenas uma personagem que enfrenta a surdez em uma sociedade pouco preparada para escutar com paciência. Ela é o coração emocional da narrativa — alguém que carrega cicatrizes reais de rejeição, mas continua acreditando que é possível tocar o outro com gentileza.</p>
            <p>Sua importância na obra vai muito além de despertar remorso em quem a feriu. A jornada de Shouko revela como o isolamento e a culpa silenciosa machucam por dentro, mas também mostra que a cura começa quando encontramos pessoas dispostas a aprender nossa linguagem e caminhar ao nosso lado sob as cerejeiras.</p>
          </div>
        </div>
      </div>

      <div style="margin-top:48px;">
        <p class="kicker">Índice do Diário</p>
        <h2 style="font-size:2rem;margin:6px 0 18px;">Capítulos para explorar este universo</h2>
        <div class="grid-4">
          <button type="button" class="card" style="text-align:left;" onclick="navigate('enciclopedia')">
            <h3 style="font-size:1.5rem;margin-bottom:8px;">Enciclopédia & Traços</h3>
            <p style="font-size:0.875rem;color:var(--text-muted);">Ficha completa, língua de sinais, personalidade e curiosidades confirmadas.</p>
          </button>
          <button type="button" class="card" style="text-align:left;" onclick="navigate('historia')">
            <h3 style="font-size:1.5rem;margin-bottom:8px;">História Completa</h3>
            <p style="font-size:0.875rem;color:var(--text-muted);">Linha do tempo interativa em 10 capítulos, com avisos de spoilers cuidadosos.</p>
          </button>
          <button type="button" class="card" style="text-align:left;" onclick="navigate('universo')">
            <h3 style="font-size:1.5rem;margin-bottom:8px;">Relações & Momentos</h3>
            <p style="font-size:0.875rem;color:var(--text-muted);">Laços com 8 personagens, páginas do diário, frases e trilha sonora.</p>
          </button>
          <button type="button" class="card" style="text-align:left;" onclick="navigate('galeria')">
            <h3 style="font-size:1.5rem;margin-bottom:8px;">Galeria de Fotos</h3>
            <p style="font-size:0.875rem;color:var(--text-muted);">Álbum com as imagens do proprietário, categorias e lightbox.</p>
          </button>
        </div>
      </div>
    </section>

    <!-- ENCICLOPÉDIA -->
    <section id="sec-enciclopedia" class="section-hidden">
      <p class="kicker">Enciclopédia da Personagem</p>
      <h1 style="font-size:2.8rem;margin:6px 0 8px;">Conhecendo Shouko Nishimiya em detalhes</h1>
      <p class="lead">Dados verificados da obra original de Yoshitoki Ōima e do filme da Kyoto Animation.</p>
      <div class="tabs">
        <button type="button" class="tab-btn active" onclick="setEncTab('ficha', this)">Sobre a Personagem</button>
        <button type="button" class="tab-btn" onclick="setEncTab('personalidade', this)">Personalidade e Sentimentos</button>
        <button type="button" class="tab-btn" onclick="setEncTab('curiosidades', this)">Curiosidades</button>
      </div>
      <div id="enc-content"></div>
    </section>

    <!-- HISTÓRIA -->
    <section id="sec-historia" class="section-hidden">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:24px;">
        <div>
          <p class="kicker">Trajetória Completa · Linha do Tempo Interativa</p>
          <h1 style="font-size:2.8rem;margin:6px 0 8px;">Da infância silenciosa ao florescer da primavera</h1>
          <p class="lead">Dez capítulos acompanhando toda a jornada de Shouko, com avisos de spoiler interativos.</p>
        </div>
        <button type="button" id="toggle-all-spoilers" class="btn-blush" onclick="toggleAllSpoilers()">Revelar todos os capítulos</button>
      </div>
      <div id="timeline-content" style="display:flex;flex-direction:column;gap:20px;"></div>
    </section>

    <!-- UNIVERSO -->
    <section id="sec-universo" class="section-hidden">
      <p class="kicker">Laços, Memórias e Atmosfera</p>
      <h1 style="font-size:2.8rem;margin:6px 0 8px;">O universo emocional ao redor de Shouko</h1>
      <p class="lead">Relacionamentos, páginas de diário, frases verificadas e a trilha sonora de Koe no Katachi.</p>
      <div class="tabs">
        <button type="button" class="tab-btn active" onclick="setUniTab('relacionamentos', this)">Relacionamentos</button>
        <button type="button" class="tab-btn" onclick="setUniTab('momentos', this)">Momentos Marcantes</button>
        <button type="button" class="tab-btn" onclick="setUniTab('frases', this)">Frases e Reflexões</button>
        <button type="button" class="tab-btn" onclick="setUniTab('trilha', this)">Trilha Sonora</button>
      </div>
      <div id="uni-content"></div>
    </section>

    <!-- GALERIA -->
    <section id="sec-galeria" class="section-hidden">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:20px;">
        <div>
          <p class="kicker">Álbum Pessoal · Memórias Visuais</p>
          <h1 style="font-size:2.8rem;margin:6px 0 8px;">Galeria de Lembranças da Shouko</h1>
          <p class="lead">Imagens enviadas pelo proprietário com visualização em tela ampliada e categorias.</p>
        </div>
        <button type="button" class="btn-primary" onclick="openAddPhotoModal()">+ Adicionar foto</button>
      </div>
      <div id="gallery-categories" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px;"></div>
      <div id="gallery-grid" class="grid-4"></div>
    </section>
  </main>

  <footer>
    <div class="footer-inner">
      <div>
        <p class="font-diary" style="font-size:1.5rem;font-weight:600;">Shouko — A Beleza do Silêncio</p>
        <p style="font-size:0.9rem;margin:8px 0;">Feito com carinho para Shouko Nishimiya 🌸</p>
        <p style="font-size:0.78rem;color:var(--text-muted);">Projeto não oficial criado por fãs como homenagem emocional, sem vínculo com os criadores originais.</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;font-size:0.875rem;">
        <p class="kicker">Navegação rápida</p>
        <button type="button" class="nav-btn" style="text-align:left;" onclick="navigate('inicio')">Início</button>
        <button type="button" class="nav-btn" style="text-align:left;" onclick="navigate('enciclopedia')">Enciclopédia</button>
        <button type="button" class="nav-btn" style="text-align:left;" onclick="navigate('historia')">História Completa</button>
        <button type="button" class="nav-btn" style="text-align:left;" onclick="navigate('universo')">Relacionamentos & Diário</button>
        <button type="button" class="nav-btn" style="text-align:left;" onclick="navigate('galeria')">Galeria de Fotos</button>
      </div>
      <div style="font-size:0.8rem;color:var(--text-muted);display:flex;flex-direction:column;gap:6px;">
        <p class="kicker">Sobre a obra</p>
        <p><strong>Obra:</strong> Koe no Katachi (A Voz do Silêncio)</p>
        <p><strong>Mangá:</strong> Yoshitoki Ōima</p>
        <p><strong>Filme (2016):</strong> Naoko Yamada · Kyoto Animation</p>
      </div>
    </div>
  </footer>

  <button type="button" id="back-to-top" class="back-top" aria-label="Voltar ao topo" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>

  <!-- Lightbox Modal -->
  <div id="lightbox-modal" class="modal-backdrop section-hidden" role="dialog" aria-modal="true">
    <div class="modal-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <span id="lb-meta" style="font-size:0.8rem;color:var(--text-muted);"></span>
        <button type="button" class="btn-ghost" onclick="closeLightbox()">Fechar ✕</button>
      </div>
      <div style="background:var(--bg-blush);border-radius:16px;padding:10px;text-align:center;">
        <img id="lb-img" src="" alt="" style="max-height:58vh;max-width:100%;border-radius:12px;" />
      </div>
      <h2 id="lb-title" style="font-size:1.9rem;margin-top:14px;"></h2>
      <p id="lb-caption" style="margin-top:6px;font-size:0.95rem;"></p>
      <div style="display:flex;justify-content:space-between;margin-top:16px;">
        <button type="button" class="btn-ghost" onclick="stepLightbox(-1)">← Anterior</button>
        <button type="button" class="btn-ghost" onclick="stepLightbox(1)">Próxima →</button>
      </div>
    </div>
  </div>

  <!-- Add Photo Modal -->
  <div id="add-photo-modal" class="modal-backdrop section-hidden" role="dialog" aria-modal="true">
    <div class="modal-card" style="max-width:520px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <h2 style="font-size:1.8rem;">Adicionar nova foto</h2>
        <button type="button" class="btn-ghost" onclick="closeAddPhotoModal()">✕</button>
      </div>
      <form onsubmit="saveCustomPhoto(event)" style="display:flex;flex-direction:column;gap:12px;">
        <input type="file" id="add-file" accept="image/*" class="input-field" onchange="readUploadedFile(this)" />
        <input type="text" id="add-src" placeholder="Ou caminho / URL da imagem" class="input-field" />
        <input type="text" id="add-title" placeholder="Título da lembrança" class="input-field" />
        <select id="add-cat" class="input-field"></select>
        <textarea id="add-caption" rows="3" placeholder="Legenda personalizada" class="input-field"></textarea>
        <p id="add-error" style="color:#b43b5c;font-size:0.85rem;display:none;"></p>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button type="button" class="btn-ghost" onclick="closeAddPhotoModal()">Cancelar</button>
          <button type="submit" class="btn-primary">Salvar na galeria</button>
        </div>
      </form>
    </div>
  </div>

  <script>
    const DATA = ${JSON.stringify(dataPayload)};
    const EMBEDDED_IMAGES = ${JSON.stringify(embeddedImages)};

    function resolveImg(src) {
      return EMBEDDED_IMAGES[src] || src;
    }

    // Initialize static hero images with fallback to embedded base64
    document.querySelectorAll('img[data-img]').forEach((img) => {
      const key = img.getAttribute('data-img');
      if (key && EMBEDDED_IMAGES[key]) {
        img.onerror = () => { img.src = EMBEDDED_IMAGES[key]; };
      }
    });

    let currentEncTab = 'ficha';
    let currentUniTab = 'relacionamentos';
    let selectedCharId = DATA.relationships[0].id;
    let selectedTrackId = DATA.soundtrack[0].id;
    let revealedChapters = [];
    let selectedCategory = 'Todas';
    let customPhotos = JSON.parse(localStorage.getItem('shouko_html_custom_photos') || '[]');
    let lbIndex = 0;

    function navigate(section) {
      ['inicio', 'enciclopedia', 'historia', 'universo', 'galeria'].forEach((id) => {
        document.getElementById('sec-' + id).classList.toggle('section-hidden', id !== section);
      });
      document.querySelectorAll('.nav-btn[data-nav]').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-nav') === section);
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function toggleTheme() {
      const dark = document.documentElement.classList.toggle('dark');
      document.getElementById('theme-toggle').textContent = dark ? 'Modo claro' : 'Modo escuro';
      localStorage.setItem('shouko_theme_mode_v1', dark ? 'dark' : 'light');
    }

    if (localStorage.getItem('shouko_theme_mode_v1') === 'dark') {
      document.documentElement.classList.add('dark');
      document.getElementById('theme-toggle').textContent = 'Modo claro';
    }

    function toggleTranquil() {
      const active = document.body.classList.toggle('tranquil');
      document.getElementById('tranquil-toggle').textContent = active ? 'Modo normal' : 'Tranquilidade';
    }

    window.addEventListener('scroll', () => {
      const scroll = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, scroll / max)) : 0;
      document.getElementById('progress-bar').style.transform = 'scaleX(' + pct + ')';
      document.getElementById('back-to-top').style.display = scroll > 320 ? 'flex' : 'none';
    }, { passive: true });

    function setEncTab(tab, btn) {
      currentEncTab = tab;
      btn.parentElement.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderEncyclopedia();
    }

    function renderEncyclopedia() {
      const el = document.getElementById('enc-content');
      if (currentEncTab === 'ficha') {
        el.innerHTML = '<div class="grid-2">' + DATA.facts.map((f) =>
          '<article class="card"><p class="kicker">' + f.label + '</p><h3 style="font-size:1.55rem;margin:6px 0;">' + f.value + '</h3><p style="font-size:0.88rem;color:var(--text-muted);">' + f.detail + '</p></article>'
        ).join('') + '</div>';
      } else if (currentEncTab === 'personalidade') {
        el.innerHTML = '<div class="grid-2">' + DATA.traits.map((t) =>
          '<article class="card"><img src="' + resolveImg(t.imageSrc) + '" alt="' + t.imageAlt + '" style="width:100%;height:240px;object-fit:cover;border-radius:16px;margin-bottom:14px;" /><h3 style="font-size:1.6rem;margin-bottom:6px;">' + t.title + '</h3><p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:8px;">' + t.summary + '</p><p style="font-size:0.92rem;">' + t.deepDive + '</p></article>'
        ).join('') + '</div>';
      } else {
        el.innerHTML = '<div class="grid-2">' + DATA.curiosities.map((c) =>
          '<article class="card"><p class="kicker">' + c.category + ' · ' + c.verification + '</p><h3 style="font-size:1.55rem;margin:8px 0;">' + c.title + '</h3><p style="font-size:0.92rem;">' + c.content + '</p></article>'
        ).join('') + '</div>';
      }
    }

    function toggleChapter(id) {
      revealedChapters = revealedChapters.includes(id)
        ? revealedChapters.filter((x) => x !== id)
        : [...revealedChapters, id];
      renderTimeline();
    }

    function toggleAllSpoilers() {
      const spoilerIds = DATA.timeline.filter((c) => c.hasSpoiler).map((c) => c.id);
      const allOpen = spoilerIds.every((id) => revealedChapters.includes(id));
      revealedChapters = allOpen ? [] : spoilerIds;
      document.getElementById('toggle-all-spoilers').textContent = allOpen
        ? 'Revelar todos os capítulos'
        : 'Ocultar avisos de spoiler';
      renderTimeline();
    }

    function renderTimeline() {
      const el = document.getElementById('timeline-content');
      el.innerHTML = DATA.timeline.map((ch) => {
        const locked = ch.hasSpoiler && !revealedChapters.includes(ch.id);
        return '<article class="card"><div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-muted);"><span>' + ch.number + '</span><span>' + ch.period + '</span></div>' +
          '<h2 style="font-size:1.95rem;margin:6px 0;">' + ch.title + '</h2>' +
          '<p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:10px;">' + ch.summary + '</p>' +
          (locked
            ? '<div class="spoiler-box"><div><strong>Aviso de Spoiler</strong><p style="font-size:0.85rem;color:var(--text-muted);">' + (ch.spoilerWarning || '') + '</p></div><button type="button" class="btn-primary" onclick="toggleChapter(\\'' + ch.id + '\\')">Revelar capítulo</button></div>'
            : '<p style="margin-bottom:10px;">' + ch.narrative + '</p><p style="padding:12px;border-radius:14px;background:var(--bg-blush);font-style:italic;font-size:0.9rem;">' + ch.emotionalNote + '</p>') +
          '</article>';
      }).join('');
    }

    function setUniTab(tab, btn) {
      currentUniTab = tab;
      btn.parentElement.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderUniverse();
    }

    function selectCharacter(id) { selectedCharId = id; renderUniverse(); }
    function selectTrack(id) { selectedTrackId = id; renderUniverse(); }

    function renderUniverse() {
      const el = document.getElementById('uni-content');
      if (currentUniTab === 'relacionamentos') {
        const active = DATA.relationships.find((c) => c.id === selectedCharId) || DATA.relationships[0];
        el.innerHTML = '<div class="char-layout"><div>' +
          DATA.relationships.map((c) =>
            '<button type="button" class="char-btn ' + (c.id === active.id ? 'active' : '') + '" onclick="selectCharacter(\\'' + c.id + '\\')"><div><span class="font-diary" style="font-size:1.45rem;font-weight:600;display:block;">' + c.name + '</span><span style="font-size:0.78rem;color:var(--text-muted);">' + c.role + '</span></div><span style="font-size:0.78rem;color:var(--text-muted);">' + c.japaneseName + '</span></button>'
          ).join('') +
          '</div><article class="card"><p class="kicker">' + active.japaneseName + ' · Relacionamento</p><h2 style="font-size:2.2rem;margin:6px 0;">' + active.name + '</h2><p style="color:var(--text-muted);margin-bottom:16px;">' + active.role + '</p>' +
          '<h3 style="font-size:1.3rem;margin-bottom:4px;">Quem é</h3><p style="margin-bottom:14px;">' + active.whoIs + '</p>' +
          '<h3 style="font-size:1.3rem;margin-bottom:4px;">Sua relação com Shouko</h3><p style="margin-bottom:14px;">' + active.relationship + '</p>' +
          '<h3 style="font-size:1.3rem;margin-bottom:6px;">Momentos importantes</h3><ul style="padding-left:18px;margin-bottom:14px;">' + active.keyMoments.map((m) => '<li>' + m + '</li>').join('') + '</ul>' +
          '<div style="padding:14px;border-radius:14px;background:var(--bg-sky);"><strong>Influência na história:</strong> ' + active.storyImpact + '</div></article></div>';
      } else if (currentUniTab === 'momentos') {
        el.innerHTML = '<div style="display:flex;flex-direction:column;gap:20px;">' + DATA.moments.map((m) =>
          '<article class="card"><div class="hero-grid" style="grid-template-columns:0.8fr 1.2fr;align-items:center;"><img src="' + resolveImg(m.imageSrc) + '" alt="' + m.imageAlt + '" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:16px;" /><div><p class="kicker">' + m.diaryPage + '</p><h2 style="font-size:2.1rem;margin:8px 0;">' + m.title + '</h2><p style="margin-bottom:12px;">' + m.description + '</p><p style="font-size:0.88rem;color:var(--text-muted);"><strong>Contexto:</strong> ' + m.context + '</p><p style="font-size:0.88rem;color:var(--text-muted);margin-top:4px;"><strong>Importância emocional:</strong> ' + m.emotionalImportance + '</p></div></div></article>'
        ).join('') + '</div>';
      } else if (currentUniTab === 'frases') {
        el.innerHTML = '<div class="grid-2">' + DATA.quotes.map((q) =>
          '<article class="card"><p class="kicker">' + q.kind + '</p><blockquote class="font-diary" style="font-size:1.65rem;font-style:italic;margin:14px 0;">' + q.text + '</blockquote><p style="font-size:0.82rem;font-weight:600;">' + q.sourceLabel + '</p><p style="font-size:0.8rem;color:var(--text-muted);">' + q.context + '</p></article>'
        ).join('') + '</div>';
      } else {
        const track = DATA.soundtrack.find((t) => t.id === selectedTrackId) || DATA.soundtrack[0];
        el.innerHTML = '<div class="char-layout"><div>' +
          DATA.soundtrack.map((t) =>
            '<button type="button" class="char-btn ' + (t.id === track.id ? 'active' : '') + '" onclick="selectTrack(\\'' + t.id + '\\')"><div><span class="font-diary" style="font-size:1.45rem;font-weight:600;display:block;">' + t.title + '</span><span style="font-size:0.78rem;color:var(--text-muted);">' + t.composer + '</span></div></button>'
          ).join('') +
          '</div><article class="card"><p class="kicker">' + track.album + '</p><h2 style="font-size:2.2rem;margin:6px 0;">' + track.title + '</h2><p style="color:var(--text-muted);margin-bottom:16px;">Compositor: ' + track.composer + '</p><p style="margin-bottom:12px;"><strong>Contexto emocional:</strong> ' + track.emotionalContext + '</p><div style="padding:14px;border-radius:14px;background:var(--bg-blush);"><strong>Curiosidade sonora:</strong> ' + track.musicalNote + '</div></article></div>';
      }
    }

    function getVisiblePhotos() {
      const all = [...DATA.photos, ...customPhotos];
      return selectedCategory === 'Todas' ? all : all.filter((p) => p.category === selectedCategory);
    }

    function setCategory(cat) { selectedCategory = cat; renderGallery(); }

    function renderGallery() {
      const all = [...DATA.photos, ...customPhotos];
      document.getElementById('gallery-categories').innerHTML = DATA.categories.map((cat) => {
        const count = cat === 'Todas' ? all.length : all.filter((p) => p.category === cat).length;
        return '<button type="button" class="' + (selectedCategory === cat ? 'btn-blush' : 'btn-ghost') + '" onclick="setCategory(\\'' + cat + '\\')">' + cat + ' (' + count + ')</button>';
      }).join('');

      const visible = getVisiblePhotos();
      const grid = document.getElementById('gallery-grid');
      if (visible.length === 0) {
        grid.className = '';
        grid.innerHTML = '<div class="card" style="text-align:center;padding:36px;"><h2 style="font-size:1.9rem;margin-bottom:8px;">Espaço reservado para “' + selectedCategory + '”</h2><p class="lead" style="margin:0 auto 16px;">Esta categoria aguarda novas imagens enviadas pelo proprietário.</p><button type="button" class="btn-primary" onclick="openAddPhotoModal()">Adicionar foto nesta categoria</button></div>';
        return;
      }
      grid.className = 'grid-4';
      grid.innerHTML = visible.map((p, idx) =>
        '<figure class="card" style="margin:0;padding:12px;"><button type="button" class="gallery-img-btn" onclick="openLightbox(' + idx + ')"><img src="' + resolveImg(p.src) + '" alt="' + p.title + '" /></button><figcaption style="padding:12px 6px 4px;"><p class="kicker">' + p.category + '</p><h2 style="font-size:1.45rem;margin:4px 0;">' + p.title + '</h2><p style="font-size:0.85rem;color:var(--text-muted);">' + p.caption + '</p></figcaption></figure>'
      ).join('');
    }

    function openLightbox(idx) { lbIndex = idx; updateLightbox(); document.getElementById('lightbox-modal').classList.remove('section-hidden'); }
    function closeLightbox() { document.getElementById('lightbox-modal').classList.add('section-hidden'); }
    function stepLightbox(dir) {
      const list = getVisiblePhotos();
      if (!list.length) return;
      lbIndex = (lbIndex + dir + list.length) % list.length;
      updateLightbox();
    }
    function updateLightbox() {
      const list = getVisiblePhotos();
      const p = list[lbIndex];
      if (!p) return;
      document.getElementById('lb-meta').textContent = p.category + ' · ' + (lbIndex + 1) + ' de ' + list.length;
      document.getElementById('lb-img').src = resolveImg(p.src);
      document.getElementById('lb-img').alt = p.title;
      document.getElementById('lb-title').textContent = p.title;
      document.getElementById('lb-caption').textContent = p.caption;
    }

    function openAddPhotoModal() {
      document.getElementById('add-cat').innerHTML = DATA.categories.filter((c) => c !== 'Todas').map((c) => '<option value="' + c + '">' + c + '</option>').join('');
      if (selectedCategory !== 'Todas') document.getElementById('add-cat').value = selectedCategory;
      document.getElementById('add-error').style.display = 'none';
      document.getElementById('add-photo-modal').classList.remove('section-hidden');
    }
    function closeAddPhotoModal() { document.getElementById('add-photo-modal').classList.add('section-hidden'); }
    function readUploadedFile(input) {
      const file = input.files && input.files[0];
      if (!file) return;
      const r = new FileReader();
      r.onload = () => { if (typeof r.result === 'string') document.getElementById('add-src').value = r.result; };
      r.readAsDataURL(file);
    }
    function saveCustomPhoto(e) {
      e.preventDefault();
      const src = document.getElementById('add-src').value.trim();
      const title = document.getElementById('add-title').value.trim();
      const caption = document.getElementById('add-caption').value.trim();
      const category = document.getElementById('add-cat').value;
      const err = document.getElementById('add-error');
      if (!src || !title || !caption) {
        err.textContent = 'Preencha imagem, título e legenda.';
        err.style.display = 'block';
        return;
      }
      customPhotos.unshift({ id: 'custom-' + Date.now(), src, title, caption, category });
      localStorage.setItem('shouko_html_custom_photos', JSON.stringify(customPhotos));
      selectedCategory = category;
      closeAddPhotoModal();
      renderGallery();
    }

    renderEncyclopedia();
    renderTimeline();
    renderUniverse();
    renderGallery();
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(ROOT, 'shouko.html'), html, 'utf-8');
fs.writeFileSync(path.join(ROOT, 'public', 'shouko.html'), html, 'utf-8');
console.log('Generated standalone shouko.html and public/shouko.html successfully.');
