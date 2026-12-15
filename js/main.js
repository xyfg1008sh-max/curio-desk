// Main Curio Desk Controller:
// Responsive 16:9 Scaling, Sculptural Porcelain 6-Key Lock, Brushed Brass Push Bar,
// Physical Paper Slide Transitions (Zero Modals!) & Silent First-Time Prompt Dismissal
(() => {
  const cabinetEl = document.getElementById('cabinet');
  const drawerSheet = document.getElementById('drawer-sheet');
  const layerEnv = document.getElementById('layer-env');
  const layerStatic = document.getElementById('layer-static');
  const layerInteractive = document.getElementById('layer-interactive');

  const srStatus = document.getElementById('sr-status');
  const lockHousing = document.getElementById('lock-housing');
  const bulbs = Array.from(document.querySelectorAll('.bulb'));
  const keycaps = Array.from(document.querySelectorAll('.keycap'));
  const drawerGrid = document.getElementById('drawer-grid');

  const btnReset = document.getElementById('btn-reset');
  const btnHint = document.getElementById('btn-hint');
  const btnMute = document.getElementById('btn-mute');
  const btnClear = document.getElementById('btn-clear');
  const btnUnlock = document.getElementById('btn-unlock');

  const verbHint = document.getElementById('verb-hint');
  const galleryWhisper = document.getElementById('gallery-whisper');

  const hintPopover = document.getElementById('hint-popover');
  const hintTierLabel = document.getElementById('hint-tier-label');
  const hintBody = document.getElementById('hint-body');
  const btnMoreHint = document.getElementById('btn-more-hint');
  const btnCloseHint = document.getElementById('btn-close-hint');

  let currentScale = 1;
  let currentLevelIdx = 0;
  let codeInput = [];
  let activePieces = [];
  let hintStep = 0;
  let isTransitioning = false;
  let seenRotate = false;
  let seenDrag = false;
  let whisperTimer = null;
  const solvedIds = new Set();

  function updateResponsiveScale() {
    const pad = 16;
    const sx = (window.innerWidth - pad) / 1600;
    const sy = (window.innerHeight - pad) / 900;
    currentScale = Math.min(sx, sy, 1);
    cabinetEl.style.transform = `translate(-50%, -50%) scale(${currentScale})`;
  }

  function showWhisper(msg, durationMs = 4200) {
    if (!galleryWhisper) return;
    if (whisperTimer !== null) clearTimeout(whisperTimer);
    galleryWhisper.textContent = msg;
    galleryWhisper.classList.add('is-visible');
    whisperTimer = setTimeout(() => {
      galleryWhisper.classList.remove('is-visible');
      whisperTimer = null;
    }, durationMs);
  }

  function handleUserVerb(verb) {
    if (verb === 'rotate') seenRotate = true;
    if (verb === 'drag') seenDrag = true;
    if (seenRotate && seenDrag && verbHint && !verbHint.classList.contains('is-dismissed')) {
      verbHint.classList.add('is-dismissed');
      verbHint.setAttribute('aria-hidden', 'true');
    }
  }

  function renderDrawerPips(celebrateSolved = false) {
    drawerGrid.innerHTML = '';
    window.CurioLevels.LEVELS.forEach((lvl, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'drawer-pip';
      btn.dataset.drawerCode = lvl.code;
      btn.setAttribute('aria-label', `第 ${lvl.code} 屉 · ${lvl.shortName}`);
      if (idx === currentLevelIdx) btn.classList.add('is-current');
      if (solvedIds.has(lvl.id)) {
        btn.classList.add('is-solved');
        if (celebrateSolved) {
          btn.style.animationDelay = `${idx * 90}ms`;
          btn.classList.add('is-celebrating');
        }
      }
      if (!lvl.playable) {
        btn.classList.add('is-future');
        btn.disabled = true;
        btn.title = `第 ${lvl.code} 屉 · ${lvl.shortName}（完整版开放）`;
      } else {
        const mark = solvedIds.has(lvl.id) ? ' ✓' : '';
        btn.title = `第 ${lvl.code} 屉 · ${lvl.shortName}${mark}`;
        btn.addEventListener('click', () => {
          if (idx !== currentLevelIdx && !isTransitioning) {
            transitionToLevel(idx, false);
          }
        });
      }
      drawerGrid.appendChild(btn);
    });
  }

  function refreshLockUI(statusClass = '') {
    bulbs.forEach((b, i) => {
      b.classList.remove('is-lit', 'is-wrong', 'is-ok', 'is-cascade');
      if (statusClass) {
        b.classList.add(statusClass);
      } else if (i < codeInput.length) {
        b.classList.add('is-lit');
      }
    });

    keycaps.forEach(btn => {
      const k = btn.dataset.key;
      btn.classList.toggle('is-entered', codeInput.includes(k));
    });

    btnUnlock.classList.toggle('is-ready', codeInput.length === 4 && !statusClass);

    if (srStatus) {
      srStatus.textContent = codeInput.length
        ? `已输入 ${codeInput.length} 位密码：${codeInput.join(' ')}`
        : '密码输入已清空';
    }
  }

  function clearInput() {
    codeInput = [];
    refreshLockUI();
  }

  function pulseElementPress(el, ms = 115) {
    if (!el) return;
    el.classList.add('is-pressing');
    setTimeout(() => el.classList.remove('is-pressing'), ms);
  }

  function handleKeyInput(letter, keyIdx) {
    if (isTransitioning) return;
    const btn = keycaps[keyIdx];
    pulseElementPress(btn, 110);
    if (codeInput.length >= 4) {
      window.CurioAudio.playDrop();
      return;
    }
    codeInput.push(letter);
    window.CurioAudio.playKeyPress(keyIdx);
    refreshLockUI();
  }

  function mountLevelContent(idx) {
    currentLevelIdx = idx;
    const lvl = window.CurioLevels.LEVELS[idx];
    hintPopover.hidden = true;
    hintStep = 0;
    clearInput();

    // 1. Mount Environmental Accents
    layerEnv.innerHTML = '';
    (lvl.envProps || []).forEach(p => {
      const el = document.createElement('div');
      el.className = 'obj-env';
      el.style.left = `${p.x}px`;
      el.style.top = `${p.y}px`;
      el.style.width = `${p.w}px`;
      el.style.height = `${p.h}px`;
      el.innerHTML = p.svg;
      layerEnv.appendChild(el);
    });

    // 2. Mount Static Puzzle Anchors
    layerStatic.innerHTML = '';
    lvl.staticObjects.forEach(s => {
      const el = document.createElement('div');
      el.className = 'obj-static-puzzle' + (s.paperEdge ? ' has-paper-edge' : '');
      el.dataset.staticId = s.id;
      el.style.left = `${s.x}px`;
      el.style.top = `${s.y}px`;
      el.style.width = `${s.w}px`;
      el.style.height = `${s.h}px`;
      el.innerHTML = s.svg;
      layerStatic.appendChild(el);
    });

    // 3. Mount Interactive Puzzle Objects (strictly Click=Rotate45° / Drag=Move)
    layerInteractive.innerHTML = '';
    const onTransform = typeof lvl.onPieceTransform === 'function' ? lvl.onPieceTransform : null;
    activePieces = lvl.interactiveObjects.map(cfg =>
      window.CurioInteraction.createInteractivePiece(
        cfg,
        layerInteractive,
        () => currentScale,
        onTransform,
        handleUserVerb
      )
    );

    renderDrawerPips();
  }

  // Smooth Physical Paper Slide-Out -> Slide-In Choreography (Zero Modals!)
  function transitionToLevel(targetIdx, isUnlockFlow = false) {
    if (isTransitioning) return;
    isTransitioning = true;
    hintPopover.hidden = true;

    window.CurioAudio.playPaperSlide('out');
    drawerSheet.classList.remove('is-sliding-in', 'is-entering-prep');
    drawerSheet.classList.add('is-sliding-out');

    const outMs = isUnlockFlow ? 460 : 340;
    setTimeout(() => {
      mountLevelContent(targetIdx);
      drawerSheet.classList.remove('is-sliding-out');
      drawerSheet.classList.add('is-entering-prep');
      void drawerSheet.offsetWidth;

      window.CurioAudio.playPaperSlide('in');
      drawerSheet.classList.remove('is-entering-prep');
      drawerSheet.classList.add('is-sliding-in');

      setTimeout(() => {
        drawerSheet.classList.remove('is-sliding-in');
        isTransitioning = false;
      }, 490);
    }, outMs);
  }

  function verifyAnswer() {
    if (isTransitioning) return;
    const lvl = window.CurioLevels.LEVELS[currentLevelIdx];
    const entered = codeInput.join('');

    pulseElementPress(btnUnlock, 150);
    window.CurioAudio.playBrassPress();

    if (entered === lvl.answer) {
      isTransitioning = true;
      hintPopover.hidden = true;
      window.CurioAudio.playUnlock();

      const wasAllSolved = window.CurioLevels.LEVELS.filter(l => l.playable).every(l => solvedIds.has(l.id));
      solvedIds.add(lvl.id);
      const isNowAllSolved = window.CurioLevels.LEVELS.filter(l => l.playable).every(l => solvedIds.has(l.id));

      // Watchmaker sequential golden light cascade across the 4 amber jewel pearls!
      bulbs.forEach(b => b.classList.remove('is-lit', 'is-wrong', 'is-ok', 'is-cascade'));
      bulbs.forEach((b, i) => {
        setTimeout(() => {
          b.classList.add('is-ok', 'is-cascade');
        }, i * 95);
      });

      renderDrawerPips(isNowAllSolved && !wasAllSolved);

      const playableLevels = window.CurioLevels.LEVELS.map((l, i) => ({ l, i })).filter(x => x.l.playable);
      const nextEntry = playableLevels.find(x => x.i > currentLevelIdx);
      const nextIdx = nextEntry ? nextEntry.i : playableLevels[0].i;

      if (isNowAllSolved) {
        if (verbHint) verbHint.classList.add('is-dismissed');
        showWhisper('前 03 屉均已开启 · 可轻触右下黄铜圆点重温任意抽屉', 5200);
      }

      // After the 4 amber lights cascade, slide current cotton sheet out & glide next drawer in!
      setTimeout(() => {
        isTransitioning = false;
        transitionToLevel(nextIdx, true);
      }, 620);
    } else {
      window.CurioAudio.playError();
      refreshLockUI('is-wrong');
      lockHousing.classList.remove('is-error');
      void lockHousing.offsetWidth;
      lockHousing.classList.add('is-error');
      setTimeout(() => {
        lockHousing.classList.remove('is-error');
        clearInput();
      }, 460);
    }
  }

  function updateHintPopover() {
    const lvl = window.CurioLevels.LEVELS[currentLevelIdx];
    const maxTier = lvl.hints.length;
    hintTierLabel.textContent = `第 ${lvl.code} 屉 · 提示 ${hintStep + 1} / ${maxTier}`;
    hintBody.textContent = lvl.hints[hintStep];
    btnMoreHint.hidden = hintStep >= maxTier - 1;
  }

  // Bind Ceramic Keycaps A-F
  keycaps.forEach((btn, idx) => {
    btn.addEventListener('click', () => handleKeyInput(btn.dataset.key, idx));
  });

  // Bind Tiny Machined Reset Pin
  btnClear.addEventListener('click', () => {
    if (isTransitioning) return;
    window.CurioAudio.playClear();
    clearInput();
  });

  // Bind Pure Solid Brushed-Brass Push Bar
  btnUnlock.addEventListener('click', () => {
    if (isTransitioning) return;
    if (codeInput.length === 0) {
      pulseElementPress(btnUnlock, 120);
      window.CurioAudio.playBrassPress();
      return;
    }
    verifyAnswer();
  });

  // Keyboard Support Mirroring Physical Hardware Tactility
  window.addEventListener('keydown', (e) => {
    if (isTransitioning) return;
    const k = e.key.toUpperCase();
    const valid = ['A', 'B', 'C', 'D', 'E', 'F'];
    if (valid.includes(k)) {
      handleKeyInput(k, valid.indexOf(k));
    } else if (e.key === 'Backspace') {
      if (codeInput.length > 0) {
        codeInput.pop();
        window.CurioAudio.playClear();
        refreshLockUI();
      }
    } else if (e.key === 'Enter') {
      if (codeInput.length > 0) verifyAnswer();
    } else if (e.key === 'Escape' && !hintPopover.hidden) {
      hintPopover.hidden = true;
    }
  });

  // Frameless Gallery Micro-Controls
  btnReset.addEventListener('click', () => {
    if (isTransitioning) return;
    window.CurioAudio.playPickup();
    activePieces.forEach(p => p.reset());
  });

  btnHint.addEventListener('click', (e) => {
    e.stopPropagation();
    window.CurioAudio.playPickup();
    if (hintPopover.hidden) {
      updateHintPopover();
      hintPopover.hidden = false;
    } else {
      hintPopover.hidden = true;
    }
  });

  btnMoreHint.addEventListener('click', () => {
    const lvl = window.CurioLevels.LEVELS[currentLevelIdx];
    if (hintStep < lvl.hints.length - 1) {
      hintStep += 1;
      window.CurioAudio.playPickup();
      updateHintPopover();
    }
  });

  btnCloseHint.addEventListener('click', () => {
    hintPopover.hidden = true;
  });

  document.addEventListener('pointerdown', (e) => {
    if (!hintPopover.hidden && !hintPopover.contains(e.target) && !btnHint.contains(e.target)) {
      hintPopover.hidden = true;
    }
  });

  btnMute.addEventListener('click', () => {
    const isMuted = window.CurioAudio.toggleMute();
    btnMute.setAttribute('aria-pressed', String(isMuted));
    btnMute.title = isMuted ? '拟声音效：关' : '拟声音效：开';
  });

  window.addEventListener('resize', updateResponsiveScale);
  updateResponsiveScale();
  mountLevelContent(0);
})();
