// Data-Driven Museum Craft Level Registry — Elevated Minimalism Edition
// Levels 01-03 fully crafted & playable + Levels 04-08 expansion slots
// Strictly preserves the universal 2-verb law (Click = Rotate 45°, Drag = Move)
window.CurioLevels = (() => {
  // =========================================================================
  // BESPOKE EDITORIAL PRINTMAKING DISPLAY LETTERFORM SYSTEM (A - F)
  // Normalized 100 x 120 sculpted high-contrast Didone/Risograph silhouettes
  // Replaces stiff system fonts across all puzzles while keeping zero-friction legibility!
  // =========================================================================
  const ART_GLYPHS = {
    A: 'M 46,8 L 55,8 L 85,107 Q 87,110 93,110 L 93,113 L 58,113 L 58,110 Q 65,110 63,104 L 58,82 L 31,82 L 23,105 Q 21,110 30,110 L 30,113 L 8,113 L 8,110 Q 15,110 17,104 L 46,8 Z M 49,25 L 33,76 L 57,76 Z',
    B: 'M 14,10 L 56,10 C 74,10 81,20 81,33 C 81,46 73,54 61,57 C 77,60 87,69 87,85 C 87,102 76,112 56,112 L 14,112 L 14,109 Q 24,109 24,101 L 24,21 Q 24,13 14,13 Z M 42,16 L 52,16 C 61,16 64,23 64,34 C 64,45 60,54 50,54 L 42,54 Z M 42,60 L 54,60 C 64,60 68,69 68,84 C 68,99 63,106 52,106 L 42,106 Z',
    C: 'M 83,37 L 83,10 L 79,10 Q 76,17 71,14 C 65,10 58,8 50,8 C 26,8 12,29 12,61 C 12,93 27,114 53,114 C 68,114 80,106 86,91 L 82,88 C 75,100 66,107 55,107 C 39,107 34,90 34,61 C 34,31 40,14 54,14 C 67,14 75,23 79,37 Z',
    D: 'M 14,10 L 49,10 C 75,10 88,28 88,61 C 88,94 75,112 49,112 L 14,112 L 14,109 Q 24,109 24,101 L 24,21 Q 24,13 14,13 Z M 43,16 L 48,16 C 62,16 67,31 67,61 C 67,91 62,106 48,106 L 43,106 Z',
    E: 'M 14,10 L 82,10 L 84,33 L 80,33 C 77,20 71,16 58,16 L 44,16 L 44,57 L 56,57 C 64,57 67,54 68,46 L 72,46 L 72,74 L 68,74 C 67,66 64,63 56,63 L 44,63 L 44,106 L 60,106 C 73,106 79,101 82,86 L 86,86 L 84,112 L 14,112 L 14,109 Q 25,109 25,101 L 25,21 Q 25,13 14,13 Z',
    F: 'M 14,10 L 84,10 L 86,35 L 82,35 C 79,21 73,16 60,16 L 44,16 L 44,58 L 57,58 C 65,58 68,55 69,48 L 73,48 L 73,74 L 69,74 C 68,67 65,64 57,64 L 44,64 L 44,101 Q 44,109 55,109 L 55,112 L 14,112 L 14,109 Q 25,109 25,101 L 25,21 Q 25,13 14,13 Z',
  };

  function renderArtGlyph(letter, { cx, cy, scale = 1, fill = '#2b2723', opacity = 1, rotate = 0 }) {
    const d = ART_GLYPHS[letter];
    if (!d) return '';
    const rot = rotate ? ` rotate(${rotate})` : '';
    return `<path d="${d}" fill="${fill}" fill-rule="evenodd" fill-opacity="${opacity}" transform="translate(${cx} ${cy})${rot} scale(${scale}) translate(-50 -60)" />`;
  }

  // Reusable architectural window path generator for Prussian blue cutout cards
  function windowShapePath(win) {
    const { type, x, y, w, h, r = 0 } = win;
    if (type === 'arch') {
      const rad = w / 2;
      return `M ${x},${y + h} L ${x},${y + rad} A ${rad},${rad} 0 0,1 ${x + w},${y + rad} L ${x + w},${y + h} Z`;
    }
    if (type === 'pill') {
      const rad = Math.min(w / 2, h / 2);
      return `M ${x + rad},${y} L ${x + w - rad},${y} A ${rad},${rad} 0 0,1 ${x + w},${y + rad} L ${x + w},${y + h - rad} A ${rad},${rad} 0 0,1 ${x + w - rad},${y + h} L ${x + rad},${y + h} A ${rad},${rad} 0 0,1 ${x},${y + h - rad} L ${x},${y + rad} A ${rad},${rad} 0 0,1 ${x + rad},${y} Z`;
    }
    if (type === 'squircle') {
      const rad = r || 24;
      return `M ${x + rad},${y} L ${x + w - rad},${y} Q ${x + w},${y} ${x + w},${y + rad} L ${x + w},${y + h - rad} Q ${x + w},${y + h} ${x + w - rad},${y + h} L ${x + rad},${y + h} Q ${x},${y + h} ${x},${y + h - rad} L ${x},${y + rad} Q ${x},${y} ${x + rad},${y} Z`;
    }
    // Crisp gallery rectangle (optional subtle corner radius)
    if (r > 0) {
      return `M ${x + r},${y} L ${x + w - r},${y} A ${r},${r} 0 0,1 ${x + w},${y + r} L ${x + w},${y + h - r} A ${r},${r} 0 0,1 ${x + w - r},${y + h} L ${x + r},${y + h} A ${r},${r} 0 0,1 ${x},${y + h - r} L ${x},${y + r} A ${r},${r} 0 0,1 ${x + r},${y} Z`;
    }
    return `M ${x},${y} L ${x + w},${y} L ${x + w},${y + h} L ${x},${y + h} Z`;
  }

  // Offset outer hairline gold frame path around any window shape
  function windowOuterGoldPath(win, pad = 5) {
    const expanded = {
      ...win,
      x: win.x - pad,
      y: win.y - pad,
      w: win.w + pad * 2,
      h: win.h + pad * 2,
      r: win.r ? win.r + pad * 0.85 : 0,
    };
    return windowShapePath(expanded);
  }

  // Renders true 2mm handmade cardstock inner-wall shadow + double satin gold-foil border + unboxed numeral!
  function buildPrussianWindowDecor(win, clipPrefix) {
    const innerD = windowShapePath(win);
    const outerD = windowOuterGoldPath(win, 5.5);
    const clipId = `${clipPrefix}-wclip-${win.num}`;
    return {
      clipDef: `<clipPath id="${clipId}"><path d="${innerD}"/></clipPath>`,
      maskCut: `<path d="${innerD}" fill="black"/>`,
      decor: `
        <!-- True 2mm cardstock top-left inner wall bevel & recessed cast shadow -->
        <g clip-path="url(#${clipId})">
          <path d="${innerD}" fill="none" stroke="#0c1a30" stroke-opacity="0.46" stroke-width="9" transform="translate(2.2, 3.2)"/>
          <path d="${innerD}" fill="none" stroke="#10213d" stroke-opacity="0.24" stroke-width="15" transform="translate(4.5, 6.2)"/>
          <path d="${innerD}" fill="none" stroke="#5b84bd" stroke-opacity="0.34" stroke-width="2" transform="translate(-1.2, -1.2)"/>
        </g>
        <!-- Museum double hairline satin gold-foil trim -->
        <path d="${outerD}" fill="none" stroke="#cfa958" stroke-opacity="0.72" stroke-width="1.15"/>
        <path d="${innerD}" fill="none" stroke="#e4c578" stroke-opacity="0.92" stroke-width="1.75"/>
        <!-- Unboxed slender debossed gold-foil numeral directly printed on Prussian cotton rag -->
        <text x="${win.numX}" y="${win.numY}" text-anchor="middle"
          font-family="Georgia, 'Times New Roman', serif" font-size="16" font-weight="400"
          fill="#e6c87e" fill-opacity="0.94" letter-spacing="0.5">${win.num}</text>
      `,
    };
  }

  // =========================================================================
  // LEVEL 1: 活版星图手札 (Editorial Constellation Folio + 3 Torn Prussian Stencil Cards)
  // Answer: C A F D
  // =========================================================================
  const L1_GRID = [
    ['B', 'E', 'A', 'D', 'C', 'F'],
    ['F', 'C', 'D', 'B', 'E', 'A'],
    ['D', 'A', 'F', 'E', 'B', 'C'],
    ['E', 'B', 'C', 'A', 'F', 'D'],
  ];

  // Deterministic subtle organic vertical cadence for non-target distractor letters (zero Excel grid!)
  const L1_OFFSET_Y = [
    [-2, 1.5, -1.5, 2, -2, 1],
    [1.5, 0, -2, 1.5, -1, 2],
    [-1.5, 2, 0, -1.5, 2, -1],
    [2, -1.5, 1.5, 0, -2, 0],
  ];

  function buildLevel1FolioSVG() {
    const dx = 74;
    const dy = 74;
    const x0 = 85;
    const y0 = 114;

    let glyphs = '';
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        const cx = x0 + c * dx;
        const cy = y0 + r * dy + L1_OFFSET_Y[r][c];
        const ch = L1_GRID[r][c];
        // Whisper-delicate letterpress blind impression shadow + rich charcoal editorial glyph
        glyphs += renderArtGlyph(ch, { cx: cx + 1.1, cy: cy + 1.3, scale: 0.37, fill: '#b89f6d', opacity: 0.24 });
        glyphs += renderArtGlyph(ch, { cx, cy, scale: 0.37, fill: '#2c2723', opacity: 0.94 });
      }
    }

    // Refined celestial constellation arcs & tiny brass orbital micro-dots (replacing sterile grid borders!)
    return `
      <svg viewBox="0 0 540 412" width="540" height="412">
        <!-- Archival 600g warm alabaster folio card with double blind-debossed framing -->
        <rect x="2" y="2" width="536" height="408" rx="4" fill="url(#pat-alabaster)" stroke="#d2c7b4" stroke-width="1.4"/>
        <rect x="13" y="13" width="514" height="386" rx="2" fill="none" stroke="#dfd5c3" stroke-width="1"/>
        <rect x="18" y="18" width="504" height="376" rx="1.5" fill="none" stroke="#e9e1d2" stroke-width="0.9"/>

        <!-- Whisper-delicate astronomical star-atlas arcs & gold micro-stars -->
        <g fill="none" stroke="#c5ab76" stroke-opacity="0.30" stroke-width="0.95">
          <path d="M 46,356 A 268,268 0 0,1 482,68" stroke-dasharray="3 5"/>
          <path d="M 76,82 C 188,162 328,236 474,328" stroke-opacity="0.22"/>
          <circle cx="270" cy="224" r="142" stroke-opacity="0.18"/>
          <circle cx="468" cy="48" r="14" stroke="#224a81" stroke-opacity="0.26"/>
          <circle cx="468" cy="48" r="5" stroke="#cfa958" stroke-opacity="0.58"/>
        </g>

        <!-- Minimalist Gold-Foil 4-Point Registration Star ✦ at Top-Left -->
        <g transform="translate(70, 50)">
          <path d="M 0,-13 Q 1.6,-1.6 13,0 Q 1.6,1.6 0,13 Q -1.6,1.6 -13,0 Q -1.6,-1.6 0,-13 Z" fill="#d4a442"/>
          <circle cx="0" cy="0" r="2.2" fill="#fbf7ee"/>
          <circle cx="0" cy="0" r="17" fill="none" stroke="#d4a442" stroke-opacity="0.45" stroke-width="0.9"/>
        </g>
        <text x="102" y="54" font-family="Georgia, 'Times New Roman', serif" font-size="11.5" font-weight="400" fill="#9a8d7a" letter-spacing="3.6">FOLIO · I</text>

        <!-- Tiny constellation calibration micro-dots tucked gracefully between letterpress columns -->
        <g fill="#c9a559" fill-opacity="0.42">
          <circle cx="122" cy="151" r="1.7"/>
          <circle cx="270" cy="151" r="1.7"/>
          <circle cx="418" cy="151" r="1.7"/>
          <circle cx="196" cy="299" r="1.7"/>
          <circle cx="344" cy="299" r="1.7"/>
        </g>

        ${glyphs}
      </svg>`;
  }

  function buildLevel1StencilStripSVG({ maskId, leftSeam, rightSeam, hasStar, windows }) {
    // Strip canvas: 176 x 370 (inner 2-column content spans x: 14..162, y: 8..362)
    // Smooth organic hand-torn cubic bezier vertical seams so the 3 strips interlock like a real torn folio!
    function seamPath(xBase, type, down) {
      if (type === 'straight') {
        return down ? `L ${xBase},362` : `L ${xBase},8`;
      }
      const ptsA = [
        [0, 8], [5, 58], [-4, 112], [6, 168], [-5, 224], [5, 278], [-3, 326], [0, 362],
      ];
      const ptsB = [
        [0, 8], [-5, 62], [4, 118], [-6, 174], [5, 232], [-4, 286], [4, 330], [0, 362],
      ];
      const src = type === 'seamA' ? ptsA : ptsB;
      const ordered = down ? src : [...src].reverse();
      let seg = '';
      for (let i = 1; i < ordered.length; i++) {
        const [px, py] = ordered[i - 1];
        const [cx, cy] = ordered[i];
        const my = (py + cy) / 2;
        seg += ` C ${xBase + px},${my} ${xBase + cx},${my} ${xBase + cx},${cy}`;
      }
      return seg;
    }

    const outerD = `M 14,8 L 162,8 ${seamPath(162, rightSeam, true)} L 14,362 ${seamPath(14, leftSeam, false)} Z`;

    const builtWins = windows.map(w => buildPrussianWindowDecor(w, maskId));
    const clipDefs = builtWins.map(b => b.clipDef).join('');
    const maskCuts = builtWins.map(b => b.maskCut).join('');
    const decorSvg = builtWins.map(b => b.decor).join('');

    // Gold-foil matching 4-point star ✦ emblem at Strip 1 top-left (superimposes exactly on folio's ✦!)
    const starSvg = hasStar
      ? `
        <g transform="translate(36, 26)">
          <path d="M 0,-11 Q 1.4,-1.4 11,0 Q 1.4,1.4 0,11 Q -1.4,1.4 -11,0 Q -1.4,-1.4 0,-11 Z" fill="#e5c372"/>
          <circle cx="0" cy="0" r="1.8" fill="#224a81"/>
          <circle cx="0" cy="0" r="15.5" fill="none" stroke="#d5af5d" stroke-opacity="0.58" stroke-width="0.95"/>
        </g>`
      : '';

    return `
      <svg viewBox="0 0 176 370" width="176" height="370">
        <defs>
          <mask id="${maskId}">
            <rect width="176" height="370" fill="white"/>
            ${maskCuts}
          </mask>
          ${clipDefs}
        </defs>
        <g mask="url(#${maskId})" filter="url(#deckled-edge)">
          <path d="${outerD}" fill="url(#pat-prussian)" stroke="#3b6399" stroke-width="1.2" stroke-linejoin="round"/>
        </g>
        ${starSvg}
        ${decorSvg}
      </svg>`;
  }

  // =========================================================================
  // LEVEL 2: 错位版画卷带 (Hand-Torn Fine-Press Ribbons + Celestial Sun/Moon Seal + Sculptural E B D A)
  // Answer: E B D A
  // =========================================================================
  function buildLevel2MasterArtworkSVG() {
    // Full printmaking bookmark artwork: 516 x 228 (3 horizontal ribbons of 76px height)
    // Sized so even at 45°/135°/315° scrambled angles every ribbon stays 100% inside the deckled cotton paper!
    const PRUSSIAN = '#1f4a84';
    const PERSIMMON = '#de4b32';
    const TURQUOISE = '#18a9be';
    const OCHRE = '#dfa026';

    return `
      <rect x="0" y="0" width="516" height="228" fill="url(#pat-alabaster)"/>
      <!-- Whisper-subtle horizontal fine-press tone washes -->
      <rect x="0" y="0" width="516" height="76" fill="${PERSIMMON}" fill-opacity="0.028"/>
      <rect x="0" y="76" width="516" height="76" fill="${TURQUOISE}" fill-opacity="0.028"/>
      <rect x="0" y="152" width="516" height="76" fill="${OCHRE}" fill-opacity="0.036"/>

      <!-- Delicate blind-debossed double outer margin line along left/right bookmark frame -->
      <rect x="11" y="9" width="494" height="210" rx="2" fill="none" stroke="#d6cab6" stroke-width="1"/>

      <!-- Left Modernist Celestial Sun & Moon Printmaking Seal spanning ALL 3 ribbons (cx=94, cy=114) -->
      <g filter="url(#riso-ink)">
        <!-- Top Ribbon unique gold-foil celestial crown & diamond finial (y: 12..38) -->
        <path d="M 94,12 L 102,26 L 94,35 L 86,26 Z" fill="${OCHRE}"/>
        <path d="M 68,38 A 35,35 0 0,1 120,38" fill="none" stroke="${PRUSSIAN}" stroke-width="1.7"/>

        <!-- Main persimmon solar disc (cx=94, cy=114, r=60) -->
        <circle cx="94" cy="114" r="60" fill="${PERSIMMON}"/>
        <!-- Sweeping turquoise crescent moon overprinting right hemisphere -->
        <path d="M 94,54 A 60,60 0 0,1 154,114 A 49,49 0 0,0 94,148 A 60,60 0 0,1 94,54 Z" fill="${TURQUOISE}"/>
        <!-- Sculpted alabaster solar eye + warm amber heart -->
        <circle cx="94" cy="114" r="31" fill="#f5f0e6"/>
        <circle cx="94" cy="114" r="13" fill="${OCHRE}"/>
        <!-- Fine celestial meridian crosshairs -->
        <line x1="26" y1="114" x2="162" y2="114" stroke="${PRUSSIAN}" stroke-opacity="0.34" stroke-width="1.2"/>
        <circle cx="94" cy="114" r="60" fill="none" stroke="${PRUSSIAN}" stroke-opacity="0.28" stroke-width="1.4"/>

        <!-- Bottom Ribbon unique Prussian architectural pedestal & gold horizon bar -->
        <path d="M 54,189 L 134,189 L 126,201 L 62,201 Z" fill="${PRUSSIAN}"/>
        <line x1="44" y1="209" x2="144" y2="209" stroke="${OCHRE}" stroke-width="2.1"/>
      </g>

      <!-- Architectural Gold-Foil Vertical Divider with Center Lozenge -->
      <line x1="180" y1="20" x2="180" y2="208" stroke="#cfb16e" stroke-opacity="0.65" stroke-width="1.15"/>
      <polygon points="180,108 185,114 180,120 175,114" fill="#d4ad55"/>

      <!-- Right Sculptural Editorial Display Typography "E B D A" spanning ALL 3 ribbons! -->
      <g opacity="0.22">
        ${renderArtGlyph('E', { cx: 230.5, cy: 116.2, scale: 1.35, fill: OCHRE })}
        ${renderArtGlyph('B', { cx: 310.5, cy: 116.2, scale: 1.35, fill: OCHRE })}
        ${renderArtGlyph('D', { cx: 391.5, cy: 116.2, scale: 1.35, fill: OCHRE })}
        ${renderArtGlyph('A', { cx: 468.5, cy: 116.2, scale: 1.35, fill: OCHRE })}
      </g>
      <g filter="url(#riso-ink)">
        ${renderArtGlyph('E', { cx: 228, cy: 114, scale: 1.35, fill: PRUSSIAN })}
        ${renderArtGlyph('B', { cx: 308, cy: 114, scale: 1.35, fill: PRUSSIAN })}
        ${renderArtGlyph('D', { cx: 389, cy: 114, scale: 1.35, fill: PRUSSIAN })}
        ${renderArtGlyph('A', { cx: 466, cy: 114, scale: 1.35, fill: PRUSSIAN })}
      </g>
    `;
  }

  function buildLevel2RibbonSliceSVG(sliceIdx) {
    const yOff = sliceIdx * 76;
    const clipId = `l2-clip-${sliceIdx}`;
    const tornRibbonPath = `
      M 6,0.5 L 510,0.5
      Q 514,19 510,38 Q 513,57 509,75.5
      L 7,75.5
      Q 3,57 7,38 Q 4,19 6,0.5 Z
    `;
    return `
      <svg viewBox="0 0 516 76" width="516" height="76">
        <defs>
          <clipPath id="${clipId}">
            <path d="${tornRibbonPath}"/>
          </clipPath>
        </defs>
        <g filter="url(#deckled-ribbon)">
          <g clip-path="url(#${clipId})">
            <g transform="translate(0, -${yOff})">
              ${buildLevel2MasterArtworkSVG()}
            </g>
          </g>
          <path d="${tornRibbonPath}" fill="none" stroke="#c8bc9f" stroke-opacity="0.72" stroke-width="1.2"/>
        </g>
        <line x1="7" y1="1.2" x2="509" y2="1.2" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1"/>
        <line x1="7" y1="75" x2="509" y2="75" stroke="#9e917d" stroke-opacity="0.34" stroke-width="1"/>
      </svg>`;
  }

  function buildLevel2MatSVG() {
    // Blind-debossed bookbinder alignment bed (580 x 284, centered at 448,344 -> x=158, y=202)
    return `
      <svg viewBox="0 0 580 284" width="580" height="284">
        <rect x="28" y="24" width="524" height="236" rx="3" fill="none" stroke="#d5cbb9" stroke-width="1.15"/>
        <rect x="29" y="25" width="522" height="234" rx="2.5" fill="none" stroke="#fbf8f1" stroke-opacity="0.85" stroke-width="1"/>

        <!-- Fine brass-gold corner printmaker registration L-ticks -->
        <g stroke="#cda85b" stroke-opacity="0.72" stroke-width="1.4" fill="none">
          <path d="M 18,34 L 18,16 L 36,16"/>
          <path d="M 544,16 L 562,16 L 562,34"/>
          <path d="M 18,250 L 18,268 L 36,268"/>
          <path d="M 544,268 L 562,268 L 562,250"/>
        </g>

        <!-- Faint blind-pressed track dividers for the 3 ribbons -->
        <line x1="36" y1="104" x2="544" y2="104" stroke="#ded5c4" stroke-width="0.95"/>
        <line x1="36" y1="180" x2="544" y2="180" stroke="#ded5c4" stroke-width="0.95"/>

        <!-- Faint blind-pressed celestial alignment ring & top gold diamond pip -->
        <circle cx="126" cy="142" r="60" fill="none" stroke="#d3b488" stroke-opacity="0.42" stroke-width="1.2"/>
        <path d="M 126,40 L 133,52 L 126,60 L 119,52 Z" fill="#d9ad4c" fill-opacity="0.48"/>
      </svg>`;
  }

  // =========================================================================
  // LEVEL 3: 满幅三色野生涂鸦 × 非对称四窗蓝卡 × 珠宝三色消色片
  // Genuine Banana3 3-Layer Aerosol Wildstyle Graffiti Tapestry (2x Transparent PNG Plates)
  //   - Equal-density interwoven Red / Cyan / Yellow wildstyle lines, arrows, drips & spray mist
  //   - Balanced per-window interleaving guarantees 100% naked-eye optical camouflage (zero readable letters!)
  //   - Stacking any 2 jewel acetates dissolves 2 colors in real time via 60fps SVG <mask>, revealing hand-sprayed F/E/D/B!
  // =========================================================================
  const L3_MURAL_X = 74;
  const L3_MURAL_Y = 106;
  const L3_ERASER_PANE_W = 288;
  const L3_ERASER_PANE_H = 294;

  function buildLevel3MuralSVG() {
    // 680 x 476 Full-Bleed 3-Color Banana3 Wildstyle Graffiti printed directly onto spotless 600g cotton paper
    // Exact Window Mural-Local Zones (Prussian frame 344x380 snapped at stage 376,344 -> mural origin 130,48):
    //   Win 1 (Arch):     x: 172..284, y:  84..224 -> Cyan   graffiti 'F'
    //   Win 2 (Tall):     x: 310..424, y:  84..266 -> Yellow graffiti 'E'
    //   Win 3 (Squircle): x: 170..284, y: 252..364 -> Red    graffiti 'D'
    //   Win 4 (Wide):     x: 310..430, y: 292..364 -> Cyan   graffiti 'B'
    return `
      <svg id="l3-mural-svg" viewBox="0 0 680 476" width="680" height="476">
        <defs>
          <!-- Live 60fps SVG Eraser Masks controlling ALL interleaved passes of each color simultaneously! -->
          <mask id="l3-mask-red" maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width="680" height="476" fill="white"/>
            <rect id="l3-eraser-rect-red" x="-999" y="-999" width="${L3_ERASER_PANE_W}" height="${L3_ERASER_PANE_H}" rx="10" fill="black"/>
          </mask>
          <mask id="l3-mask-cyan" maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width="680" height="476" fill="white"/>
            <rect id="l3-eraser-rect-cyan" x="-999" y="-999" width="${L3_ERASER_PANE_W}" height="${L3_ERASER_PANE_H}" rx="10" fill="black"/>
          </mask>
          <mask id="l3-mask-yellow" maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width="680" height="476" fill="white"/>
            <rect id="l3-eraser-rect-yellow" x="-999" y="-999" width="${L3_ERASER_PANE_W}" height="${L3_ERASER_PANE_H}" rx="10" fill="black"/>
          </mask>

          <!-- Per-window interleave clips so EVERY target letter is physically criss-crossed OVER by the other 2 spray colors -->
          <clipPath id="l3-clip-win14">
            <path d="M 172,224 L 172,140 A 56,56 0 0,1 284,140 L 284,224 Z"/>
            <rect x="310" y="292" width="120" height="72"/>
          </clipPath>
          <clipPath id="l3-clip-win3">
            <rect x="170" y="252" width="114" height="112" rx="22"/>
          </clipPath>
        </defs>

        <!-- Ultra-subtle museum printmaker gold-hairline corner alignment ticks for the Prussian Blue Frame (x:130..474, y:48..428) -->
        <g stroke="#cda95c" stroke-opacity="0.72" stroke-width="1.35" fill="none">
          <path d="M 122,58 L 122,40 L 140,40"/>
          <path d="M 464,40 L 482,40 L 482,58"/>
          <path d="M 122,418 L 122,436 L 140,436"/>
          <path d="M 464,436 L 482,436 L 482,418"/>
          <polygon points="302,27 306.5,32.5 302,38 297.5,32.5" fill="#d4af5c" fill-opacity="0.78" stroke="none"/>
        </g>

        <!-- 3-Layer Authentic Banana3 Aerosol Wildstyle Graffiti (Balanced Interleaved Optical Camouflage) -->
        <g>
          <g mask="url(#l3-mask-yellow)" opacity="0.95">
            <image href="assets/l3_graffiti_yellow.png" x="0" y="0" width="680" height="476" preserveAspectRatio="none"/>
          </g>
          <g mask="url(#l3-mask-cyan)" opacity="0.95">
            <image href="assets/l3_graffiti_cyan.png" x="0" y="0" width="680" height="476" preserveAspectRatio="none"/>
          </g>
          <!-- Yellow wildstyle strokes cross OVER Cyan F/B inside Win 1 & Win 4 before Red -->
          <g mask="url(#l3-mask-yellow)" clip-path="url(#l3-clip-win14)" opacity="0.72">
            <image href="assets/l3_graffiti_yellow.png" x="0" y="0" width="680" height="476" preserveAspectRatio="none"/>
          </g>
          <g mask="url(#l3-mask-red)" opacity="0.95">
            <image href="assets/l3_graffiti_red.png" x="0" y="0" width="680" height="476" preserveAspectRatio="none"/>
          </g>
          <!-- Yellow & Cyan wildstyle strokes cross OVER Red D inside Win 3 -->
          <g mask="url(#l3-mask-yellow)" clip-path="url(#l3-clip-win3)" opacity="0.62">
            <image href="assets/l3_graffiti_yellow.png" x="0" y="0" width="680" height="476" preserveAspectRatio="none"/>
          </g>
          <g mask="url(#l3-mask-cyan)" clip-path="url(#l3-clip-win3)" opacity="0.90">
            <image href="assets/l3_graffiti_cyan.png" x="0" y="0" width="680" height="476" preserveAspectRatio="none"/>
          </g>
        </g>
      </svg>`;
  }

  function buildLevel3PrussianFrameSVG() {
    // 344 x 380 Deckled 2mm Prussian-Blue 4-Asymmetric-Window Viewfinder Card
    // Matches docs/concepts/02_redesign_mural_and_hardware_banana3.jpg proportions!
    const windows = [
      { num: '1', type: 'arch',     x: 42,  y: 36,  w: 112, h: 140, numX: 27,  numY: 178 },
      { num: '2', type: 'rect',     x: 180, y: 36,  w: 114, h: 182, r: 2,  numX: 311, numY: 220 },
      { num: '3', type: 'squircle', x: 40,  y: 204, w: 114, h: 112, r: 22, numX: 148, numY: 342 },
      { num: '4', type: 'rect',     x: 180, y: 244, w: 120, h: 72,  r: 2,  numX: 296, numY: 342 },
    ];

    const built = windows.map(w => buildPrussianWindowDecor(w, 'l3f'));
    const clipDefs = built.map(b => b.clipDef).join('');
    const maskCuts = built.map(b => b.maskCut).join('');
    const decorSvg = built.map(b => b.decor).join('');

    return `
      <svg viewBox="0 0 344 380" width="344" height="380">
        <defs>
          <mask id="l3-prussian-mask">
            <rect width="344" height="380" fill="white"/>
            ${maskCuts}
          </mask>
          ${clipDefs}
        </defs>

        <!-- Handmade 2mm deckled Prussian-blue cotton-rag board -->
        <g mask="url(#l3-prussian-mask)" filter="url(#deckled-edge)">
          <rect x="6" y="6" width="332" height="368" rx="2" fill="url(#pat-prussian)" stroke="#3a6398" stroke-width="1.4"/>
        </g>

        <!-- Subtle top-center gold registration diamond matching mural top-center tick -->
        <polygon points="172,13 176,18 172,23 168,18" fill="#e2c072" fill-opacity="0.88"/>

        ${decorSvg}
      </svg>`;
  }

  function buildJewelAcetateSVG(color) {
    // 296 x 302 Sleek Museum Optical Jewel Acetate Filter Sheet (ZERO clipping inside oak tray!)
    // Rich luminous jewel color when fanned on paper, crisp high-transmission optical clarity when snapped flat!
    const palette = {
      red: {
        base: '#e14428',
        rimLight: '#ff967d',
        rimDark: '#99210e',
        sheen: '#fff2ec',
        notchX: 24,
        notchY: 24,
      },
      cyan: {
        base: '#12a4bc',
        rimLight: '#7ce7f5',
        rimDark: '#096272',
        sheen: '#ebfcff',
        notchX: 272,
        notchY: 24,
      },
      yellow: {
        base: '#e8a418',
        rimLight: '#ffe07d',
        rimDark: '#966208',
        sheen: '#fffceb',
        notchX: 272,
        notchY: 278,
      },
    }[color];

    const gradId = `acetate-grad-${color}`;
    const sheenId = `acetate-sheen-${color}`;
    // Crisp chamfered studio gel card outline (288 x 294 inside 296 x 302 viewBox)
    const cardD = 'M 14,4 L 282,4 L 292,14 L 292,288 L 282,298 L 14,298 L 4,288 L 4,14 Z';
    const innerRimD = 'M 15.5,6.5 L 280.5,6.5 L 289.5,15.5 L 289.5,286.5 L 280.5,295.5 L 15.5,295.5 L 6.5,286.5 L 6.5,15.5 Z';

    return `
      <svg viewBox="0 0 296 302" width="296" height="302">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${palette.rimLight}" stop-opacity="0.38"/>
            <stop offset="48%" stop-color="${palette.base}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="${palette.rimDark}" stop-opacity="0.44"/>
          </linearGradient>
          <linearGradient id="${sheenId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${palette.sheen}" stop-opacity="0.50"/>
            <stop offset="34%" stop-color="${palette.sheen}" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="${palette.sheen}" stop-opacity="0"/>
          </linearGradient>
        </defs>

        <!-- Saturated jewel optical pane (auto-brightens to high-transmission clarity via .acetate-fill when flat-snapped!) -->
        <path class="acetate-fill" d="${cardD}" fill="url(#${gradId})"/>

        <!-- Always-crisp refracted acrylic frame & optical glass specular sweep -->
        <path d="${cardD}" fill="none" stroke="${palette.rimDark}" stroke-opacity="0.82" stroke-width="2.4"/>
        <path d="M 14,4 L 128,4 L 4,128 L 4,14 Z" fill="url(#${sheenId})"/>
        <path d="M 154,4 L 184,4 L 4,184 L 4,154 Z" fill="${palette.sheen}" fill-opacity="0.14"/>

        <!-- Thick 3D refracted acrylic inner bevel highlights -->
        <path d="${innerRimD}" fill="none" stroke="${palette.rimLight}" stroke-opacity="0.78" stroke-width="1.5"/>
        <path d="M 289.5,18 L 289.5,286.5 L 280.5,295.5 L 18,295.5" fill="none" stroke="${palette.rimDark}" stroke-opacity="0.72" stroke-width="2.6"/>

        <!-- Architectural studio-gel precision corner pinhole micro-notch -->
        <g transform="translate(${palette.notchX}, ${palette.notchY})">
          <circle cx="0" cy="0" r="4.6" fill="#fbf7ee" fill-opacity="0.70" stroke="${palette.rimDark}" stroke-opacity="0.78" stroke-width="1.4"/>
          <circle cx="0" cy="0" r="2.0" fill="none" stroke="${palette.rimLight}" stroke-opacity="0.85" stroke-width="0.9"/>
        </g>
      </svg>`;
  }

  // Real-time 60fps SVG Eraser Mask sync hook for Level 3!
  function syncLevel3Eraser(cfg, state) {
    if (!cfg.eraseColor) return;
    const rectEl = document.getElementById(`l3-eraser-rect-${cfg.eraseColor}`);
    if (!rectEl) return;
    const localCx = state.x - L3_MURAL_X;
    const localCy = state.y - L3_MURAL_Y;
    rectEl.setAttribute('x', (localCx - L3_ERASER_PANE_W / 2).toFixed(2));
    rectEl.setAttribute('y', (localCy - L3_ERASER_PANE_H / 2).toFixed(2));
    rectEl.setAttribute('transform', `rotate(${state.angle.toFixed(2)} ${localCx.toFixed(2)} ${localCy.toFixed(2)})`);
  }

  // =========================================================================
  // EXPORTED 8-DRAWER REGISTRY (01-03 Playable Museum Demo + 04-08 Expansion Slots)
  // Cotton Paper Center in .drawer-well (896 x 677) = (448, 344)
  // =========================================================================
  const LEVELS = [
    {
      id: 1,
      code: '01',
      shortName: '活版星图手札',
      answer: 'CAFD',
      playable: true,
      hints: [
        '桌面中央的活版星图手札固定不动；四周 3 张歪斜的普鲁士蓝手撕厚卡均可点击旋转 45° 或拖拽移动。',
        '先将 3 张普鲁士蓝厚卡转正，让左上角带金色 ✦ 星标的卡对齐手札左上 ✦，再顺着手撕毛边将三张卡严丝合缝拼合。',
        '拼齐后按普鲁士蓝纸面上的烫金序号 1 → 2 → 3 → 4 依次读取窗内艺术字母，密码为：C A F D。',
      ],
      envProps: [],
      staticObjects: [
        { id: 'l1-folio', x: 178, y: 138, w: 540, h: 412, paperEdge: true, svg: buildLevel1FolioSVG() },
      ],
      interactiveObjects: [
        {
          id: 'l1-strip-1',
          w: 176, h: 370,
          initX: 168, initY: 256, initAngle: 45,
          snapX: 300, snapY: 347, targetAngle: 0,
          svg: buildLevel1StencilStripSVG({
            maskId: 'l1-mask-1',
            leftSeam: 'straight',
            rightSeam: 'seamA',
            hasStar: true,
            windows: [
              // Frames (r=1, c=1) = 'C' at local (125, 164)
              { num: '1', type: 'arch', x: 94, y: 130, w: 62, h: 68, numX: 80, numY: 198 },
            ],
          }),
        },
        {
          id: 'l1-strip-2',
          w: 176, h: 370,
          initX: 734, initY: 422, initAngle: 225,
          snapX: 448, snapY: 347, targetAngle: 0,
          svg: buildLevel1StencilStripSVG({
            maskId: 'l1-mask-2',
            leftSeam: 'seamA',
            rightSeam: 'seamB',
            hasStar: false,
            windows: [
              // Frames (r=2, c=2) = 'F' at local (51, 238)
              { num: '3', type: 'pill', x: 22, y: 204, w: 58, h: 68, numX: 93, numY: 270 },
              // Frames (r=3, c=3) = 'A' at local (125, 312)
              { num: '2', type: 'squircle', x: 94, y: 281, w: 62, h: 62, r: 16, numX: 80, numY: 343 },
            ],
          }),
        },
        {
          id: 'l1-strip-3',
          w: 176, h: 370,
          initX: 218, initY: 492, initAngle: 135,
          snapX: 596, snapY: 347, targetAngle: 0,
          svg: buildLevel1StencilStripSVG({
            maskId: 'l1-mask-3',
            leftSeam: 'seamB',
            rightSeam: 'straight',
            hasStar: false,
            windows: [
              // Frames (r=3, c=5) = 'D' at local (125, 312)
              { num: '4', type: 'rect', x: 94, y: 279, w: 62, h: 66, r: 8, numX: 80, numY: 344 },
            ],
          }),
        },
      ],
    },
    {
      id: 2,
      code: '02',
      shortName: '错位版画卷带',
      answer: 'EBDA',
      playable: true,
      hints: [
        '这 3 条手撕毛边版画长带原是一张完整印版，被横切为上、中、下三段并旋转打乱。',
        '点击旋转 45° 将三条长带摆正（带金色菱形冠的在最上，带普鲁士蓝底座的在最下），拖入中央盲压对位槽将左侧日月印章拼圆。',
        '日月印章拼合完整的瞬间，从左到右直读右侧普鲁士蓝艺术大字：E B D A。',
      ],
      envProps: [],
      staticObjects: [
        { id: 'l2-mat', x: 158, y: 202, w: 580, h: 284, svg: buildLevel2MatSVG() },
      ],
      interactiveObjects: [
        {
          id: 'l2-ribbon-top',
          w: 516, h: 76,
          initX: 300, initY: 266, initAngle: 135,
          snapX: 448, snapY: 268, targetAngle: 0,
          svg: buildLevel2RibbonSliceSVG(0),
        },
        {
          id: 'l2-ribbon-mid',
          w: 516, h: 76,
          initX: 596, initY: 312, initAngle: 315,
          snapX: 448, snapY: 344, targetAngle: 0,
          svg: buildLevel2RibbonSliceSVG(1),
        },
        {
          id: 'l2-ribbon-bot',
          w: 516, h: 76,
          initX: 432, initY: 416, initAngle: 45,
          snapX: 448, snapY: 420, targetAngle: 0,
          svg: buildLevel2RibbonSliceSVG(2),
        },
      ],
    },
    {
      id: 3,
      code: '03',
      shortName: '满幅涂鸦与三色消色',
      answer: 'FEDB',
      playable: true,
      hints: [
        '先将普鲁士蓝四窗取景卡转正，对齐满幅三色涂鸦四角的金色细线刻度，把涂鸦裁切为 1、2、3、4 四个局部画幅。',
        '右侧三张红、青、黄透明光学片覆盖画面时，会真正「擦除」与自身同色的喷漆涂鸦层！尝试两两叠放组合：红+黄留纯青（显出 1 号 F 与 4 号 B），红+青留纯黄（显出 2 号 E），青+黄留纯红（显出 3 号 D）。',
        '按普鲁士蓝取景卡上的烫金序号 1 → 2 → 3 → 4 依次读取浮现的手喷涂鸦字母，密码为：F E D B。',
      ],
      onPieceTransform: syncLevel3Eraser,
      envProps: [],
      staticObjects: [
        { id: 'l3-mural', x: L3_MURAL_X, y: L3_MURAL_Y, w: 680, h: 476, svg: buildLevel3MuralSVG() },
      ],
      interactiveObjects: [
        {
          id: 'l3-frame',
          w: 344, h: 380,
          initX: 288, initY: 348, initAngle: 315,
          snapX: 376, snapY: 344, targetAngle: 0,
          zBoost: 0,
          svg: buildLevel3PrussianFrameSVG(),
        },
        {
          id: 'l3-eraser-red',
          eraseColor: 'red',
          extraClass: 'eraser-red',
          w: 296, h: 302,
          initX: 644, initY: 238, initAngle: 45,
          snapX: 374, snapY: 330, targetAngle: 'any90',
          zBoost: 40,
          svg: buildJewelAcetateSVG('red'),
        },
        {
          id: 'l3-eraser-cyan',
          eraseColor: 'cyan',
          extraClass: 'eraser-cyan',
          w: 296, h: 302,
          initX: 662, initY: 338, initAngle: 315,
          snapX: 374, snapY: 330, targetAngle: 'any90',
          zBoost: 40,
          svg: buildJewelAcetateSVG('cyan'),
        },
        {
          id: 'l3-eraser-yellow',
          eraseColor: 'yellow',
          extraClass: 'eraser-yellow',
          w: 296, h: 302,
          initX: 638, initY: 438, initAngle: 135,
          snapX: 374, snapY: 330, targetAngle: 'any90',
          zBoost: 40,
          svg: buildJewelAcetateSVG('yellow'),
        },
      ],
    },
    // Levels 04 - 08: Expansion Slots mapped to the 8 recessed brass drawer pips
    { id: 4, code: '04', shortName: '折角书签', playable: false },
    { id: 5, code: '05', shortName: '废火柴盒', playable: false },
    { id: 6, code: '06', shortName: '套印木章', playable: false },
    { id: 7, code: '07', shortName: '穿线纽扣', playable: false },
    { id: 8, code: '08', shortName: '百物总匣', playable: false },
  ];

  return { LEVELS };
})();
