/* ==========================================================================
   scrapbook.js: detalhes interativos do Memorial
   Carregado depois do script.js. Tudo fica dentro de uma função isolada
   para não conflitar com as variáveis do script.js.
   ========================================================================== */
(() => {
  'use strict';

  /* Estilos do player, quiz, confete etc. embutidos: não dependem do extras.css */
  const EXTRA_CSS = `/* ==========================================================================
   extras.css: player da trilha, confete, efeito 3D, foto surpresa e quiz
   Carregar DEPOIS do tema-pastel.css
   ========================================================================== */

/* ---------- Player da trilha ---------- */
.audio-control.player {
  position: relative;
  margin-left: auto;
}

.player__toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.85rem;
  border: 2px solid var(--ink);
  border-radius: 999px;
  background: var(--paper-white);
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.player__toggle:hover,
.player.is-playing .player__toggle {
  background: var(--limao);
}

.eq {
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  width: 16px;
  height: 14px;
}

.eq i {
  flex: 1;
  height: 30%;
  background: var(--ink);
  border-radius: 2px;
}

.player.is-playing .eq i {
  animation: eq-bounce 0.8s ease-in-out infinite alternate;
}

.eq i:nth-child(2) { animation-delay: 0.2s; }
.eq i:nth-child(3) { animation-delay: 0.4s; }

@keyframes eq-bounce {
  from { height: 20%; }
  to { height: 100%; }
}

.player__panel {
  position: fixed;
  right: 1rem;
  top: calc(var(--header-height) + 12px);
  z-index: 5;
  width: min(330px, calc(100vw - 2rem));
  padding: 1rem;
  background: var(--paper-white);
  border: 2px solid var(--ink);
  border-radius: var(--radius-md);
  box-shadow: var(--hard-shadow);
}

.player__panel[hidden] { display: none; }

.player__kicker {
  margin: 0;
  font-family: var(--font-type);
  font-size: 0.74rem;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.player__title {
  margin: 0.1rem 0 0.7rem;
  font-family: var(--font-title);
  font-size: 1.2rem;
  font-weight: 700;
}

.player__seek,
.player__volume {
  width: 100%;
  accent-color: var(--laranja);
}

.player__times {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-type);
  font-size: 0.74rem;
  color: var(--ink-soft);
}

.player__controls {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin: 0.6rem 0;
}

.player__controls button {
  width: 44px;
  height: 44px;
  border: 2px solid var(--ink);
  border-radius: 50%;
  background: var(--paper-white);
  font-size: 1.05rem;
  cursor: pointer;
}

.player__controls .player__play {
  background: var(--laranja);
}

.player__controls button:hover {
  background: var(--manteiga);
}

.player__vol {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.7rem;
}

.player__list {
  list-style: none;
  margin: 0;
  padding: 0.6rem 0 0;
  border-top: 2px dashed var(--border-subtle);
}

.player__list button {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  width: 100%;
  padding: 0.42rem 0.6rem;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  font-size: 0.9rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}

.player__list button:hover { background: var(--azul); }
.player__list button.is-current { background: var(--rosa); }
.player__list button.is-broken { text-decoration: line-through; opacity: 0.5; }

.player__list .n {
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border: 1.5px solid var(--ink);
  border-radius: 50%;
  font-family: var(--font-type);
  font-size: 0.72rem;
}

/* ---------- Confete ---------- */
.confetti {
  position: fixed;
  z-index: 3000;
  width: 9px;
  height: 14px;
  border-radius: 2px;
  pointer-events: none;
  animation: confetti-fall 1.2s cubic-bezier(0.2, 0.7, 0.3, 1) forwards;
}

@keyframes confetti-fall {
  0% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
  100% { transform: translate(var(--dx), calc(var(--dy) + 280px)) rotate(var(--rot)); opacity: 0; }
}

/* ---------- Efeito 3D nos cartões ---------- */
.gallery-card,
.stat-card,
.exp-card,
.dream-card,
.testimonial-card {
  transition: transform 0.18s ease-out, box-shadow 0.2s ease;
  will-change: transform;
}

.is-tilting {
  box-shadow: 6px 6px 0 var(--tinta);
}

/* ---------- Foto surpresa ---------- */
.gallery-random {
  align-self: flex-start;
}

/* ---------- Quiz ---------- */
.quiz-card {
  position: relative;
  max-width: 720px;
  margin-inline: auto;
  padding: 1.75rem 1.5rem;
  background: var(--paper-white);
  border: 2px solid var(--ink);
  border-radius: var(--radius-md);
  box-shadow: var(--hard-shadow);
  text-align: center;
}

.quiz-step {
  margin: 0 0 0.4rem;
  font-family: var(--font-type);
  font-size: 0.8rem;
  text-transform: uppercase;
  color: var(--texto-destaque);
}

.quiz-question {
  margin: 0 0 1.25rem;
  font-family: var(--font-title);
  font-size: clamp(1.2rem, 2.6vw, 1.55rem);
  line-height: 1.25;
}

.quiz-options {
  display: grid;
  gap: 0.65rem;
  margin-bottom: 1rem;
}

.quiz-option {
  padding: 0.75rem 1rem;
  border: 2px solid var(--ink);
  border-radius: var(--radius-sm);
  background: var(--paper-white);
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.15s ease, background-color 0.15s ease;
}

.quiz-option:hover:not(:disabled) {
  background: var(--manteiga);
  transform: translateX(4px);
}

.quiz-option:disabled { cursor: default; }
.quiz-option.is-correct { background: var(--limao); }
.quiz-option.is-wrong { background: var(--rosa); }

.quiz-feedback {
  min-height: 1.5rem;
  margin: 0 0 1rem;
  font-weight: 700;
}

@media (min-width: 640px) {
  .quiz-options { grid-template-columns: repeat(2, 1fr); }
}

@media (prefers-reduced-motion: reduce) {
  .player.is-playing .eq i { animation: none; height: 70%; }
  .confetti { display: none; }
}
`;
  if (!document.getElementById('extras-css')) {
    const style = document.createElement('style');
    style.id = 'extras-css';
    style.textContent = EXTRA_CSS;
    document.head.appendChild(style);
  }

  const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOVER = window.matchMedia('(hover: hover)').matches;
  const q = (s, r = document) => r.querySelector(s);
  const qa = (s, r = document) => Array.from(r.querySelectorAll(s));

  document.addEventListener('DOMContentLoaded', () => {
    initMarquee();
    initDraggables();
    initConvergence();
    initMissingImages();
    initPlayer();
    initCursorTags();
    initTilt();
    initConfetti();
    initRandomPhoto();
    initLightboxFix();
    initQuiz();
  });

  /* ------------------------------------------------------------------
     1. Letreiro: repete os itens até o loop cobrir a tela
     ------------------------------------------------------------------ */
  function initMarquee() {
    if (REDUCE) return;
    qa('.marquee__track').forEach((track) => {
      const base = Array.from(track.children);
      const setWidth = track.scrollWidth;
      if (!base.length || !setWidth) return;
      const sets = Math.max(1, Math.ceil(window.innerWidth / setWidth));
      for (let i = 1; i < sets * 2; i += 1) {
        base.forEach((item) => {
          const copy = item.cloneNode(true);
          copy.setAttribute('aria-hidden', 'true');
          track.appendChild(copy);
        });
      }
    });
  }

  /* ------------------------------------------------------------------
     2. Fotos arrastáveis (mouse, toque e caneta)
     ------------------------------------------------------------------ */
  function initDraggables() {
    let topLayer = 10;
    qa('.draggable').forEach((el) => {
      let startX = 0;
      let startY = 0;
      let offsetX = 0;
      let offsetY = 0;
      let dragging = false;

      el.addEventListener('pointerdown', (event) => {
        dragging = true;
        startX = event.clientX;
        startY = event.clientY;
        topLayer += 1;
        el.style.zIndex = String(topLayer);
        el.classList.add('is-dragging');
        el.setPointerCapture(event.pointerId);
        event.preventDefault();
      });

      el.addEventListener('pointermove', (event) => {
        if (!dragging) return;
        el.style.transform = `translate(${offsetX + event.clientX - startX}px, ${offsetY + event.clientY - startY}px)`;
      });

      const drop = (event) => {
        if (!dragging) return;
        dragging = false;
        offsetX += event.clientX - startX;
        offsetY += event.clientY - startY;
        el.classList.remove('is-dragging');
      };
      el.addEventListener('pointerup', drop);
      el.addEventListener('pointercancel', drop);
    });
  }

  /* ------------------------------------------------------------------
     3. Convergência: desenha as linhas quando a área aparece
     ------------------------------------------------------------------ */
  function initConvergence() {
    const visual = document.getElementById('convergence-visual');
    if (!visual) return;
    if (!('IntersectionObserver' in window)) {
      visual.classList.add('is-visible');
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visual.classList.add('is-visible');
          observer.disconnect();
        }
      });
    }, { threshold: 0.25 });
    observer.observe(visual);
  }

  /* ------------------------------------------------------------------
     4. Fotos que não existem no antes/depois
     ------------------------------------------------------------------ */
  function initMissingImages() {
    qa('.ba-slider__img').forEach((img) => {
      const markMissing = () => img.classList.add('is-missing');
      if (img.complete && img.naturalWidth === 0) markMissing();
      img.addEventListener('error', markMissing);
    });
  }

  /* ------------------------------------------------------------------
     5. TRILHA SONORA: playlist no cabeçalho
        Coloque os arquivos na pasta audio/
     ------------------------------------------------------------------ */
  function initPlayer() {
    const host = q('.audio-control');
    if (!host) return;

    const TRACKS = [
      { src: 'audio/maladragem.mp4', title: 'Malandragem' },
      { src: 'audio/contatoimediato.mp4', title: 'Contato Imediato' },
      { src: 'audio/eva.mp4', title: 'Eva' },
      { src: 'audio/diabranco.mp4', title: 'Dia Branco' },
      { src: 'audio/mariamaria.mp4', title: 'Maria Maria' }
    ];

    host.classList.add('player');
    host.innerHTML = `
      <button type="button" class="player__toggle" aria-expanded="false" aria-controls="player-panel" title="Trilha sonora">
        <span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="player__label">Trilha</span>
      </button>
      <div class="player__panel" id="player-panel" role="group" aria-label="Trilha sonora" hidden>
        <p class="player__kicker">tocando agora</p>
        <p class="player__title" aria-live="polite">–</p>
        <input type="range" class="player__seek" min="0" max="1000" value="0" step="1" aria-label="Progresso da música">
        <div class="player__times"><span data-cur>0:00</span><span data-dur>0:00</span></div>
        <div class="player__controls">
          <button type="button" data-act="prev" aria-label="Música anterior">⏮</button>
          <button type="button" data-act="play" class="player__play" aria-label="Tocar">▶</button>
          <button type="button" data-act="next" aria-label="Próxima música">⏭</button>
        </div>
        <label class="player__vol"><span aria-hidden="true">🔈</span>
          <input type="range" class="player__volume" min="0" max="100" value="65" aria-label="Volume">
        </label>
        <ol class="player__list"></ol>
      </div>`;

    const toggle = q('.player__toggle', host);
    const panel = q('.player__panel', host);
    const title = q('.player__title', host);
    const seek = q('.player__seek', host);
    const cur = q('[data-cur]', host);
    const dur = q('[data-dur]', host);
    const playBtn = q('[data-act="play"]', host);
    const volume = q('.player__volume', host);
    const list = q('.player__list', host);

    list.innerHTML = TRACKS.map((t, i) =>
      `<li><button type="button" data-i="${i}"><span class="n">${i + 1}</span>${t.title}</button></li>`).join('');
    const items = qa('.player__list button', host);

    const audio = new Audio();
    audio.preload = 'none';
    audio.volume = 0.65;
    let index = 0;
    let failures = 0;

    const fmt = (s) => {
      if (!Number.isFinite(s)) return '0:00';
      const m = Math.floor(s / 60);
      return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    };

    const setPlaying = (on) => {
      host.classList.toggle('is-playing', on);
      playBtn.textContent = on ? '⏸' : '▶';
      playBtn.setAttribute('aria-label', on ? 'Pausar' : 'Tocar');
    };

    const setTrack = (i, autoplay) => {
      index = (i + TRACKS.length) % TRACKS.length;
      audio.src = TRACKS[index].src;
      title.textContent = TRACKS[index].title;
      items.forEach((b, k) => b.classList.toggle('is-current', k === index));
      seek.value = 0;
      cur.textContent = '0:00';
      dur.textContent = '0:00';
      if (autoplay) audio.play().catch(() => {});
    };

    audio.addEventListener('play', () => setPlaying(true));
    audio.addEventListener('pause', () => setPlaying(false));
    audio.addEventListener('playing', () => { failures = 0; });
    audio.addEventListener('loadedmetadata', () => { dur.textContent = fmt(audio.duration); });
    audio.addEventListener('timeupdate', () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        seek.value = String(Math.round((audio.currentTime / audio.duration) * 1000));
      }
      cur.textContent = fmt(audio.currentTime);
    });
    audio.addEventListener('ended', () => setTrack(index + 1, true));
    audio.addEventListener('error', () => {
      failures += 1;
      items[index].classList.add('is-broken');
      if (failures < TRACKS.length) {
        setTrack(index + 1, true);
      } else {
        setPlaying(false);
        title.textContent = 'Arquivos não encontrados na pasta audio/';
      }
    });

    seek.addEventListener('input', () => {
      if (Number.isFinite(audio.duration)) audio.currentTime = (Number(seek.value) / 1000) * audio.duration;
    });
    volume.addEventListener('input', () => { audio.volume = Number(volume.value) / 100; });

    host.addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (act) {
        const a = act.dataset.act;
        if (a === 'play') {
          if (audio.paused) audio.play().catch(() => {}); else audio.pause();
        }
        if (a === 'next') setTrack(index + 1, true);
        if (a === 'prev') {
          if (audio.currentTime > 4) audio.currentTime = 0; else setTrack(index - 1, true);
        }
        return;
      }
      const item = e.target.closest('.player__list button');
      if (item) { failures = 0; setTrack(Number(item.dataset.i), true); }
    });

    const setOpen = (open) => {
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(panel.hidden));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    document.addEventListener('click', (e) => { if (!host.contains(e.target)) setOpen(false); });

    // Se um vídeo da galeria começar, a música pausa
    document.addEventListener('play', (e) => {
      if (e.target instanceof HTMLVideoElement && !audio.paused) audio.pause();
    }, true);

    setTrack(0, false);
    setPlaying(false);
  }

  /* ------------------------------------------------------------------
     6. Cursores colaborativos flutuando ao redor da caixa de memórias
     ------------------------------------------------------------------ */
  function initCursorTags() {
    const box = q('.memory-box');
    if (!box) return;
    [
      ['Rafaella', '#B91C1C', '2%', '-4%', '0s'],
      ['Paula', '#C2410C', '66%', '-8%', '0.7s'],
      ['Nicolly', '#1D4ED8', '74%', '66%', '1.4s'],
      ['Ingrid', '#0369A1', '0%', '62%', '2.1s']
    ].forEach(([name, color, x, y, d]) => {
      const tag = document.createElement('span');
      tag.className = 'cursor-tag';
      tag.setAttribute('aria-hidden', 'true');
      tag.style.setProperty('--x', x);
      tag.style.setProperty('--y', y);
      tag.style.setProperty('--c', color);
      tag.style.setProperty('--d', d);
      tag.textContent = name;
      box.appendChild(tag);
    });
  }

  /* ------------------------------------------------------------------
     7. Efeito 3D nos cartões ao passar o mouse
     ------------------------------------------------------------------ */
  function initTilt() {
    if (REDUCE || !HOVER) return;
    const sel = '.gallery-card, .stat-card, .exp-card, .dream-card, .testimonial-card';
    let current = null;
    const reset = () => {
      if (!current) return;
      current.style.transform = '';
      current.classList.remove('is-tilting');
      current = null;
    };
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest ? e.target.closest(sel) : null;
      if (current && current !== el) reset();
      if (!el) return;
      current = el;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.classList.add('is-tilting');
      el.style.transform = `perspective(800px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-3px)`;
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', reset);
  }

  /* ------------------------------------------------------------------
     8. Confete (logo do topo e abertura da carta)
     ------------------------------------------------------------------ */
  function burst(x, y, n = 70) {
    if (REDUCE) return;
    const colors = ['#F9BCD0', '#A9D9E8', '#C2D984', '#A9B4EE', '#F26B3A', '#FFE48A'];
    for (let i = 0; i < n; i += 1) {
      const p = document.createElement('i');
      const ang = Math.random() * Math.PI * 2;
      const dist = 80 + Math.random() * 180;
      p.className = 'confetti';
      p.style.cssText =
        `left:${x}px;top:${y}px;background:${colors[i % colors.length]};` +
        `--dx:${(Math.cos(ang) * dist).toFixed(0)}px;--dy:${(Math.sin(ang) * dist - 80).toFixed(0)}px;` +
        `--rot:${(Math.random() * 720 - 360).toFixed(0)}deg;animation-duration:${900 + Math.random() * 700}ms`;
      document.body.appendChild(p);
      p.addEventListener('animationend', () => p.remove());
    }
  }

  function initConfetti() {
    const brand = q('.brand');
    if (brand) brand.addEventListener('click', (e) => burst(e.clientX, e.clientY));

    const letterBtn = q('#open-letter-btn');
    const paper = q('#letter-paper');
    if (letterBtn && paper) {
      letterBtn.addEventListener('click', () => {
        if (paper.hidden) return;
        const r = letterBtn.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 2, 90);
      });
    }
  }

  /* ------------------------------------------------------------------
     9. Botão "Foto surpresa" na galeria
     ------------------------------------------------------------------ */
  function initRandomPhoto() {
    const controls = q('.gallery-controls');
    if (!controls) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn--ghost gallery-random';
    btn.textContent = '🎲 Foto surpresa';
    btn.addEventListener('click', () => {
      const triggers = qa('.gallery-card__trigger');
      if (!triggers.length) return;
      triggers[Math.floor(Math.random() * triggers.length)].click();
    });
    controls.appendChild(btn);
  }

  /* ------------------------------------------------------------------
     10. Correção: setas do lightbox ao abrir foto das Vivências
         (elas navegariam pelas fotos da galeria por engano)
     ------------------------------------------------------------------ */
  function initLightboxFix() {
    let singleMode = false;
    const prev = q('#lightbox-prev');
    const next = q('#lightbox-next');
    const setNav = (show) => {
      [prev, next].forEach((b) => { if (b) b.style.display = show ? '' : 'none'; });
    };
    document.addEventListener('click', (e) => {
      if (e.target.closest('.exp-card__photo-btn')) { singleMode = true; setNav(false); }
      else if (e.target.closest('.gallery-card__trigger')) { singleMode = false; setNav(true); }
    }, true);
    document.addEventListener('keydown', (e) => {
      if (singleMode && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) e.stopImmediatePropagation();
    }, true);
  }

  /* ------------------------------------------------------------------
     11. Quiz da turma (seção criada automaticamente antes dos depoimentos)
     ------------------------------------------------------------------ */
  function initQuiz() {
    const anchor = q('#depoimentos');
    if (!anchor) return;

    const QUESTIONS = [
      { q: 'Qual equipe conquistou o ouro na MOBFOG em 2023?', a: 'Estudados pela NASA', wrong: ['Quatro Caminhos', 'Robôs Verdes', 'Meu Chapa'] },
      { q: 'De qual projeto Nicolly mais se orgulha?', a: 'Mulheres Mil', wrong: ['Parkicare', 'Include', 'Computação nas Escolas'] },
      { q: 'Onde aconteceu a etapa nacional da OBR / RoboCup em 2026?', a: 'João Pessoa', wrong: ['Natal', 'Pau dos Ferros', 'Apodi'] },
      { q: 'Qual projeto de acessibilidade Rafaella apresentou na ECOP?', a: 'Include', wrong: ['Parkicare', 'Mulheres Mil', 'NUARTE'] },
      { q: 'Qual banda tem Paula como vocalista?', a: 'Meu Chapa', wrong: ['Estudados pela NASA', 'Inforró', 'Quatro Caminhos'] },
      { q: 'Qual pesquisa de Ingrid e Karine ganhou o Prêmio FACUC em 2024?', a: 'A representação do nordestino no cinema brasileiro', wrong: ['A robótica nas escolas públicas', 'Acessibilidade no campus', 'História do forró em Apodi'] }
    ];

    const sec = document.createElement('section');
    sec.id = 'quiz';
    sec.className = 'section section--tinted';
    sec.setAttribute('aria-labelledby', 'quiz-title');
    sec.innerHTML = `
      <div class="container">
        <header class="section-header">
          <span class="section-kicker">Brincadeira</span>
          <h2 id="quiz-title" class="section-title">Quiz: você conhece a nossa história?</h2>
          <p class="section-subtitle">Seis perguntas rápidas sobre a turma. Acertando bastante, tem confete!</p>
        </header>
        <div class="quiz-card" aria-live="polite"></div>
      </div>`;
    anchor.before(sec);

    const card = q('.quiz-card', sec);
    let n = 0;
    let score = 0;

    const el = (tag, cls, text) => {
      const node = document.createElement(tag);
      if (cls) node.className = cls;
      if (text !== undefined) node.textContent = text;
      return node;
    };
    const shuffle = (arr) => {
      const b = arr.slice();
      for (let i = b.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [b[i], b[j]] = [b[j], b[i]];
      }
      return b;
    };

    function renderQuestion() {
      const item = QUESTIONS[n];
      card.textContent = '';
      card.appendChild(el('p', 'quiz-step', `Pergunta ${n + 1} de ${QUESTIONS.length}`));
      card.appendChild(el('h3', 'quiz-question', item.q));

      const opts = el('div', 'quiz-options');
      const feedback = el('p', 'quiz-feedback');
      const nextBtn = el('button', 'btn btn--primary quiz-next', n === QUESTIONS.length - 1 ? 'Ver resultado' : 'Próxima');
      nextBtn.type = 'button';
      nextBtn.hidden = true;

      shuffle([item.a, ...item.wrong]).forEach((text) => {
        const b = el('button', 'quiz-option', text);
        b.type = 'button';
        b.addEventListener('click', () => {
          const ok = text === item.a;
          if (ok) score += 1;
          qa('.quiz-option', opts).forEach((o) => {
            o.disabled = true;
            if (o.textContent === item.a) o.classList.add('is-correct');
          });
          if (!ok) b.classList.add('is-wrong');
          feedback.textContent = ok ? 'Acertou! 🎉' : `Quase! A resposta certa era: ${item.a}`;
          nextBtn.hidden = false;
          nextBtn.focus();
        });
        opts.appendChild(b);
      });

      nextBtn.addEventListener('click', () => { n += 1; if (n >= QUESTIONS.length) renderEnd(); else renderQuestion(); });
      card.append(opts, feedback, nextBtn);
    }

    function renderEnd() {
      card.textContent = '';
      const total = QUESTIONS.length;
      const msg = score === total ? 'Perfeito! Você é parte da turma! 💚'
        : score >= 4 ? 'Mandou muito bem! Você conhece a nossa história.'
        : score >= 2 ? 'Foi bem! Que tal rever a linha do tempo?'
        : 'Hora de explorar o memorial com calma. 😄';
      card.appendChild(el('p', 'quiz-step', 'Resultado'));
      card.appendChild(el('h3', 'quiz-question', `Você acertou ${score} de ${total}`));
      card.appendChild(el('p', 'quiz-feedback', msg));
      const again = el('button', 'btn btn--primary', 'Jogar de novo');
      again.type = 'button';
      again.addEventListener('click', () => { n = 0; score = 0; renderQuestion(); });
      card.appendChild(again);
      if (score >= 4) {
        const r = card.getBoundingClientRect();
        burst(r.left + r.width / 2, Math.max(120, r.top + 80), 110);
      }
    }

    renderQuestion();
  }
})();