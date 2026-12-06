/* Figuras de los temas. Cada una devuelve HTML (o SVG dentro de un contenedor desplazable). */
window.FIGS = {
  palancas() {
    const t = [
      ['Corazón', 'Gasto cardiaco', 'β-bloqueadores · verapamilo, diltiazem', '#e8435a',
        '<path d="M24 40 C4 26 6 10 16 8 C21 7 24 11 24 13 C24 11 27 7 32 8 C42 10 44 26 24 40Z" fill="currentColor"/>'],
      ['Arteriolas', 'Resistencia periférica', 'Calcioantagonistas DHP · bloqueadores α1 · hidralazina, minoxidil', '#2340c8',
        '<rect x="4" y="16" width="40" height="16" rx="8" fill="none" stroke="currentColor" stroke-width="4"/><path d="M10 24h28" stroke="currentColor" stroke-width="3" stroke-dasharray="4 4"/>'],
      ['Riñón', 'Volumen circulante', 'Tiazidas · de asa · ahorradores de K⁺', '#1fae7a',
        '<path d="M28 6c10 0 14 9 14 18s-4 18-14 18c-6 0-8-5-6-9 2-3 2-6 0-9-2-3-2-6 0-9-2-4 0-9 6-9z" fill="currentColor"/>'],
      ['SRAA', 'Angiotensina II y aldosterona', 'IECA · ARA II · aliskireno · espironolactona', '#9b5de5',
        '<circle cx="12" cy="24" r="7" fill="currentColor"/><circle cx="36" cy="24" r="7" fill="currentColor"/><path d="M19 24h10" stroke="currentColor" stroke-width="4"/>']
    ];
    return `<div class="fx-formula"><b>PA</b> = <span>gasto cardiaco</span> × <span>resistencia vascular periférica</span></div>
    <div class="fx-grid">${t.map(([n, w, d, c, ic]) => `<div class="fx-tile" style="--k:${c}"><svg viewBox="0 0 48 48" aria-hidden="true" style="color:${c}">${ic}</svg><b>${n}</b><small>${w}</small><span>${d}</span></div>`).join('')}</div>`;
  },

  clasificacion() {
    const r = [
      ['Óptima', 'menos de 120', 'menos de 80', '#1fae7a', 22],
      ['Normal', '120–129', '80–84', '#7cc96b', 36],
      ['Normal alta (fronteriza)', '130–139', '85–89', '#f5c542', 50],
      ['HAS grado 1', '140–159', '90–99', '#f5a524', 66],
      ['HAS grado 2', '160–179', '100–109', '#ef6a3a', 82],
      ['HAS grado 3', '180 o más', '110 o más', '#d93a40', 100]
    ];
    return `<div class="fx-ladder"><div class="fx-lh"><span>Categoría</span><span></span><span>Sistólica</span><span>Diastólica</span></div>${r.map(([n, s, d, c, w]) => `<div class="fx-lr"><span>${n}</span><i style="--w:${w}%;--k:${c}"></i><b>${s}</b><b>${d}</b></div>`).join('')}</div>`;
  },

  sraa() {
    const box = (x, y, w, t, s, fill) => `<g><rect x="${x}" y="${y}" width="${w}" height="64" rx="14" fill="${fill || 'var(--sheet)'}" stroke="var(--ink)" stroke-opacity=".25" stroke-width="1.5"/><text x="${x + w / 2}" y="${y + (s ? 28 : 38)}" text-anchor="middle" class="t1">${t}</text>${s ? `<text x="${x + w / 2}" y="${y + 50}" text-anchor="middle" class="t2">${s}</text>` : ''}</g>`;
    const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ink)" stroke-opacity=".55" stroke-width="2.5" marker-end="url(#ar)"/>`;
    const block = (x, y, t) => `<g><rect x="${x - 70}" y="${y}" width="140" height="30" rx="15" fill="#d93a40"/><text x="${x}" y="${y + 20}" text-anchor="middle" class="tb">${t}</text></g>`;
    return `<div class="fx-scroll"><svg class="fx-svg" viewBox="0 0 920 470" style="min-width:680px" role="img" aria-label="Cascada del sistema renina-angiotensina-aldosterona con los sitios de acción de los fármacos">
      <defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)" fill-opacity=".55"/></marker></defs>
      ${box(10, 40, 170, 'Angiotensinógeno', 'hígado')}
      ${box(280, 40, 160, 'Angiotensina I')}
      ${box(540, 40, 160, 'Angiotensina II', '', 'color-mix(in srgb,#e8435a 14%,var(--sheet))')}
      ${box(770, 40, 140, 'Receptor AT1')}
      ${arrow(182, 72, 276, 72)}${arrow(442, 72, 536, 72)}${arrow(702, 72, 766, 72)}
      <text x="229" y="28" text-anchor="middle" class="t3">Renina (riñón)</text>
      <text x="489" y="28" text-anchor="middle" class="t3">ECA (pulmón)</text>
      ${block(229, 116, 'Aliskireno')}${block(489, 116, 'IECA (-pril)')}${block(736, 116, 'ARA II (-sartán)')}
      <rect x="540" y="176" width="370" height="150" rx="14" fill="color-mix(in srgb,#9b5de5 9%,var(--sheet))" stroke="#9b5de5" stroke-opacity=".5"/>
      ${arrow(840, 106, 840, 172)}
      <text x="560" y="206" class="t1">Efectos de la angiotensina II</text>
      <text x="560" y="236" class="t2">• Vasoconstricción arteriolar</text>
      <text x="560" y="262" class="t2">• Aldosterona: retiene Na⁺ y agua, pierde K⁺</text>
      <text x="560" y="288" class="t2">• ADH y sed</text>
      <text x="560" y="314" class="t2">• Hipertrofia y fibrosis cardiaca</text>
      ${block(725, 338, 'Espironolactona')}
      <text x="725" y="392" text-anchor="middle" class="t2">bloquea el receptor de aldosterona</text>
      <line x1="489" y1="148" x2="489" y2="376" stroke="var(--ink)" stroke-opacity=".3" stroke-width="2" stroke-dasharray="5 6"/>
      ${box(10, 380, 200, 'Bradicinina', 'vasodilatadora')}
      ${box(330, 380, 160, 'Péptidos inactivos')}
      ${arrow(212, 412, 326, 412)}
      <text x="269" y="400" text-anchor="middle" class="t3">ECA</text>
      <text x="10" y="466" class="t4">Con IECA la bradicinina se acumula → tos seca y angioedema</text>
    </svg></div>`;
  },

  nefrona() {
    const seg = (d, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`;
    const tag = (x, y, t1, t2, c, anchor) => `<g><text x="${x}" y="${y}" text-anchor="${anchor || 'start'}" class="t1" fill="${c}">${t1}</text>${(Array.isArray(t2) ? t2 : [t2]).map((l, i) => `<text x="${x}" y="${y + 24 + i * 22}" text-anchor="${anchor || 'start'}" class="t2">${l}</text>`).join('')}</g>`;
    return `<div class="fx-scroll"><svg class="fx-svg" viewBox="0 0 920 430" style="min-width:680px" role="img" aria-label="Nefrona con el sitio de acción de cada diurético">
      <circle cx="80" cy="90" r="42" fill="color-mix(in srgb,#e8435a 25%,var(--sheet))" stroke="#e8435a" stroke-width="3"/>
      <text x="80" y="96" text-anchor="middle" class="t2">Glomérulo</text>
      ${seg('M122 90 H300', '#5b6cff')}
      ${seg('M300 90 V360', '#94a3b8')}
      ${seg('M300 360 H380', '#94a3b8')}
      ${seg('M380 360 V150', '#1fae7a')}
      ${seg('M380 150 H560', '#f5a524')}
      ${seg('M560 150 H640 V400', '#9b5de5')}
      ${tag(130, 40, 'Túbulo proximal', 'Acetazolamida · manitol', '#5b6cff')}
      ${tag(285, 250, 'Asa descendente', 'Manitol (osmótico)', 'var(--mute)', 'end')}
      ${tag(400, 300, 'Asa ascendente gruesa', ['Furosemida, bumetanida,', 'torasemida · NKCC2'], '#1fae7a')}
      ${tag(400, 115, 'Túbulo distal', 'Tiazidas · NCC', '#d48806')}
      ${tag(660, 200, 'Túbulo colector', ['Espironolactona, eplerenona', '(receptor de aldosterona)', 'Amilorida, triamtereno', '(canal ENaC)'], '#9b5de5')}
      <text x="660" y="395" class="t4">Aquí se ahorra potasio</text>
    </svg></div>`;
  },

  algoritmo() {
    return `<div class="fx-flow">
      <div class="fx-step start"><b>PA de 140/90 o más, confirmada</b><span>Estilo de vida para todos y riesgo cardiovascular con la calculadora HEARTS. Riesgo alto: estatina y valorar AAS.</span></div>
      <i class="fx-arr"></i>
      <div class="fx-step"><em>Paso 1</em><b>Terapia dual a dosis bajas</b><span>IECA/ARA + calcioantagonista, o IECA/ARA + diurético tipo tiazida. Preferir combinación fija en una tableta.</span></div>
      <div class="fx-dec"><span>¿Meta a 1 mes?</span><small class="si">Sí: seguimiento trimestral</small></div>
      <div class="fx-step"><em>Paso 2</em><b>Terapia dual a dosis máxima tolerada</b><span>Revisar adherencia antes de subir.</span></div>
      <div class="fx-dec"><span>¿Meta?</span><small class="si">Sí: seguimiento trimestral</small></div>
      <div class="fx-step end"><em>Paso 3</em><b>Referir al siguiente nivel</b><span>Triple terapia (IECA/ARA + calcioantagonista + diurético). Si es resistente: agregar espironolactona.</span></div>
      <div class="fx-side"><b>Monoterapia solo si:</b> fragilidad moderada o severa, hipotensión ortostática o más de 85 años.</div>
    </div>`;
  },

  efectos() {
    const U = '<span class="up">↑</span>', D = '<span class="dn">↓</span>', N = '<span class="nn">—</span>';
    const rows = [
      ['IECA', U, N, N, N, N, N, 'Tos, angioedema'],
      ['ARA II', U, N, D + '<small> losartán</small>', N, N, N, 'Casi sin tos'],
      ['Calcioantagonista DHP', N, N, N, N, N, U + '<small> refleja</small>', 'Edema maleolar'],
      ['Verapamilo, diltiazem', N, N, N, N, N, D, 'Estreñimiento, bloqueo AV'],
      ['Tiazidas', D, U, U, U, U, N, 'Gota, hiponatremia'],
      ['De asa', D, U, U, N, D, N, 'Ototoxicidad'],
      ['Espironolactona', U, N, N, N, N, N, 'Ginecomastia'],
      ['β-bloqueadores', U + '<small> leve</small>', U, N, U + '<small> TG</small>', N, D, 'Broncoespasmo, ocultan hipoglucemia']
    ];
    return `<div class="fx-scroll"><table class="fx-mx"><thead><tr><th>Familia</th><th>K⁺</th><th>Glucosa</th><th>Ácido úrico</th><th>Lípidos</th><th>Ca²⁺</th><th>FC</th><th>Su firma</th></tr></thead>
      <tbody>${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th>${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
};

/* Íconos (48×48, color = currentColor) para módulos, fichas y portadas */
window.ICON = {
  pastilla: '<g transform="rotate(-35 24 24)"><rect x="6" y="16" width="36" height="16" rx="8" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M14 16h10v16H14a8 8 0 0 1 0-16z" fill="currentColor"/></g>',
  neurona: '<circle cx="17" cy="19" r="7" fill="currentColor"/><path d="M17 12V5M11 15 5 10M10 21H3M13 25l-6 6M22 24l17 13" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="41" cy="39" r="4" fill="currentColor"/>',
  corazon: '<path d="M24 41C5 28 6 11 16 9c5-1 8 3 8 5 0-2 3-6 8-5 10 2 11 19-8 32z" fill="currentColor"/>',
  cerebro: '<path d="M23 8c-5-3-11 0-11 5-5 1-7 8-3 11-2 5 3 10 8 9 1 3 4 5 6 5z" fill="currentColor"/><path d="M25 8c5-3 11 0 11 5 5 1 7 8 3 11 2 5-3 10-8 9-1 3-4 5-6 5z" fill="currentColor" opacity=".65"/>',
  gota: '<path d="M24 5S10 21 10 30a14 14 0 0 0 28 0C38 21 24 5 24 5z" fill="currentColor"/><path d="M17 30a7 7 0 0 0 7 7" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none" stroke-linecap="round"/>',
  glandula: '<path d="M22 13c-8-6-16 0-15 10 1 9 9 12 15 8z" fill="currentColor"/><path d="M26 13c8-6 16 0 15 10-1 9-9 12-15 8z" fill="currentColor" opacity=".65"/><rect x="20" y="20" width="8" height="9" rx="4" fill="currentColor"/>',
  pulmon: '<path d="M24 5v17M24 21l-6 5M24 21l6 5" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M17 13c-6 2-11 12-11 22 0 4 3 5 6 4l7-3V16z" fill="currentColor"/><path d="M31 13c6 2 11 12 11 22 0 4-3 5-6 4l-7-3V16z" fill="currentColor" opacity=".65"/>',
  estomago: '<path d="M29 5v8c0 4 9 6 9 17 0 9-8 13-16 13S8 39 8 33c0-4 4-6 8-4 5 2 7-1 7-5V5z" fill="currentColor"/>',
  bacteria: '<g transform="rotate(-25 24 24)"><rect x="8" y="15" width="30" height="18" rx="9" fill="currentColor"/><path d="M38 24c3 0 3-4 6-4M8 24c-3 0-3 4-6 4" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="18" cy="22" r="2.4" fill="#fff" fill-opacity=".55"/><circle cx="27" cy="27" r="2" fill="#fff" fill-opacity=".55"/></g>',
  celula: '<circle cx="24" cy="24" r="18" fill="currentColor" opacity=".45"/><circle cx="24" cy="24" r="8" fill="currentColor"/><circle cx="13" cy="17" r="2.5" fill="currentColor"/><circle cx="33" cy="33" r="2.5" fill="currentColor"/>',
  frasco: '<path d="M18 4h12v8l6 6v23a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V18l6-6z" fill="currentColor"/><rect x="15" y="23" width="18" height="12" rx="2" fill="#fff" fill-opacity=".5"/><path d="M20 26l8 6M28 26l-8 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',
  familia: '<circle cx="17" cy="11" r="6" fill="currentColor"/><path d="M7 42V28a10 10 0 0 1 20 0v14z" fill="currentColor"/><circle cx="35" cy="21" r="4.5" fill="currentColor" opacity=".7"/><path d="M28 42v-8a7 7 0 0 1 14 0v8z" fill="currentColor" opacity=".7"/>',
  rinon: '<path d="M28 6c10 0 14 9 14 18s-4 18-14 18c-6 0-8-5-6-9 2-3 2-6 0-9-2-3-2-6 0-9-2-4 0-9 6-9z" fill="currentColor"/><path d="M21 24H8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  vaso: '<rect x="4" y="15" width="40" height="18" rx="9" fill="none" stroke="currentColor" stroke-width="4"/><path d="M11 24h26" stroke="currentColor" stroke-width="3" stroke-dasharray="4 4"/>',
  higado: '<path d="M5 17c0-6 9-8 21-8s17 2 17 6c0 9-11 19-23 23C12 40 5 27 5 17z" fill="currentColor"/>',
  receptor: '<path d="M3 31h42" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M24 31V18M24 18l-7-9M24 18l7-9" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="24" cy="6" r="4" fill="currentColor" opacity=".6"/><path d="M14 38h20" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".5"/>',
  reloj: '<circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" stroke-width="4"/><path d="M24 13v12l8 5" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/>',
  jeringa: '<g transform="rotate(-45 24 24)"><rect x="14" y="18" width="22" height="12" rx="2" fill="currentColor"/><path d="M36 24h9M8 24h6M8 18v12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></g>',
  dna: '<path d="M15 4c0 10 18 10 18 20s-18 10-18 20M33 4c0 10-18 10-18 20s18 10 18 20" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M18 11h12M18 37h12M20 24h8" stroke="currentColor" stroke-width="3" opacity=".6"/>',
  llave: '<circle cx="15" cy="24" r="9" fill="none" stroke="currentColor" stroke-width="4"/><path d="M24 24h20M36 24v7M42 24v5" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
  alerta: '<path d="M24 5 45 42H3z" fill="currentColor"/><path d="M24 18v12" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="36" r="2.5" fill="#fff"/>',
  ciclo: '<path d="M39 19A16 16 0 0 0 9 18M9 29a16 16 0 0 0 30 1" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M40 8v11H29M8 40V29h11" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  foco: '<path d="M24 4a14 14 0 0 0-8 25v6h16v-6A14 14 0 0 0 24 4z" fill="currentColor"/><rect x="17" y="38" width="14" height="5" rx="2.5" fill="currentColor" opacity=".7"/>',
  utero: '<path d="M14 12c-5 0-9 3-9 7 3 0 5-1 7-3l2 9c1 5 4 7 6 8v8h8v-8c2-1 5-3 6-8l2-9c2 2 4 3 7 3 0-4-4-7-9-7-4 0-6 2-10 2s-6-2-10-2z" fill="currentColor"/>',
  bisturi: '<path d="M8 40 30 18l6 6-18 18c-3 3-8 1-10-2z" fill="currentColor"/><rect x="31" y="6" width="9" height="20" rx="3" transform="rotate(45 35.5 16)" fill="currentColor" opacity=".65"/>',
  grafica: '<rect x="6" y="28" width="8" height="14" rx="2" fill="currentColor" opacity=".65"/><rect x="20" y="18" width="8" height="24" rx="2" fill="currentColor"/><rect x="34" y="8" width="8" height="34" rx="2" fill="currentColor" opacity=".8"/>',
  ojo: '<path d="M3 24C9 13 16 9 24 9s15 4 21 15c-6 11-13 15-21 15S9 35 3 24z" fill="currentColor"/><circle cx="24" cy="24" r="8" fill="#fff"/><circle cx="24" cy="24" r="4" fill="currentColor"/>',
  lupa: '<circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" stroke-width="5"/><path d="M29 29l12 12" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>',
  libro: '<path d="M6 9c7-2 13-1 17 3v29c-4-4-10-5-17-3z" fill="currentColor"/><path d="M42 9c-7-2-13-1-17 3v29c4-4 10-5 17-3z" fill="currentColor" opacity=".65"/>',
  calc: '<rect x="9" y="4" width="30" height="40" rx="6" fill="currentColor"/><rect x="14" y="9" width="20" height="9" rx="2" fill="#fff" fill-opacity=".7"/><rect x="14" y="23" width="6" height="5" rx="1.5" fill="#fff" fill-opacity=".7"/><rect x="21" y="23" width="6" height="5" rx="1.5" fill="#fff" fill-opacity=".7"/><rect x="28" y="23" width="6" height="5" rx="1.5" fill="#fff" fill-opacity=".7"/><rect x="14" y="31" width="6" height="5" rx="1.5" fill="#fff" fill-opacity=".7"/><rect x="21" y="31" width="6" height="5" rx="1.5" fill="#fff" fill-opacity=".7"/><rect x="28" y="31" width="6" height="5" rx="1.5" fill="#fff" fill-opacity=".7"/><rect x="14" y="38" width="20" height="2" rx="1" fill="#fff" fill-opacity=".4"/>',
  candado: '<rect x="9" y="21" width="30" height="23" rx="5" fill="currentColor"/><path d="M15 21v-6a9 9 0 0 1 18 0v6" stroke="currentColor" stroke-width="5" fill="none"/>',
  calendario: '<rect x="5" y="9" width="38" height="34" rx="6" fill="currentColor" opacity=".3"/><path d="M5 15a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v5H5z" fill="currentColor"/><rect x="13" y="4" width="5" height="10" rx="2.5" fill="currentColor"/><rect x="30" y="4" width="5" height="10" rx="2.5" fill="currentColor"/><rect x="12" y="26" width="7" height="6" rx="1.5" fill="currentColor"/><rect x="22" y="26" width="7" height="6" rx="1.5" fill="currentColor"/>'
};
window.icon = (k, cls) => `<svg viewBox="0 0 48 48" aria-hidden="true"${cls ? ` class="${cls}"` : ''}>${window.ICON[k] || window.ICON.pastilla}</svg>`;

/* Dibujos para las pestañas de práctica */
window.ILLU = {
  cartas: '<svg viewBox="0 0 200 150" aria-hidden="true"><rect x="42" y="30" width="120" height="84" rx="12" transform="rotate(-10 102 72)" fill="currentColor" opacity=".25"/><rect x="40" y="26" width="120" height="84" rx="12" transform="rotate(5 100 68)" fill="currentColor" opacity=".45"/><rect x="36" y="34" width="124" height="88" rx="12" fill="var(--sheet)" stroke="currentColor" stroke-width="3"/><path d="M54 60h66M54 76h88M54 92h50" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><circle cx="146" cy="36" r="16" fill="#ffb400"/><path d="M140 36l4 4 8-8" stroke="#1a1400" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 200 150" aria-hidden="true"><rect x="40" y="14" width="120" height="126" rx="12" fill="var(--sheet)" stroke="currentColor" stroke-width="3"/>' + [40, 74, 108].map((y, i) => `<rect x="56" y="${y}" width="20" height="20" rx="5" fill="${i < 2 ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="3"/>${i < 2 ? `<path d="M60 ${y + 10}l4 4 8-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>` : ''}<path d="M88 ${y + 10}h${i === 1 ? 40 : 54}" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity=".55"/>`).join('') + '</svg>',
  caso: '<svg viewBox="0 0 200 150" aria-hidden="true"><rect x="46" y="18" width="108" height="124" rx="12" fill="var(--sheet)" stroke="currentColor" stroke-width="3"/><rect x="76" y="8" width="48" height="20" rx="6" fill="currentColor"/><path d="M60 66h18l8-18 12 34 9-22 6 6h28" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M62 104h76M62 122h50" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity=".5"/></svg>'
};

/* ---------- figuras de Fundamentos ---------- */
{
  const X0 = 90, X1 = 880, Y0 = 360, Y1 = 60;
  const lx = l => X0 + (l + 2) / 5 * (X1 - X0);
  const ey = e => Y0 - e / 100 * (Y0 - Y1);
  const sig = (ec, emax) => { let d = ''; for (let i = 0; i <= 100; i++) { const l = -2 + i * 0.05, e = emax / (1 + 10 ** (ec - l)); d += (i ? 'L' : 'M') + lx(l).toFixed(1) + ' ' + ey(e).toFixed(1); } return d; };
  const axes = (ylab, xlab) => `<line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" stroke="var(--mute)" stroke-width="2"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 20}" stroke="var(--mute)" stroke-width="2"/>
    ${[0, 50, 100].map(e => `<line x1="${X0 - 6}" y1="${ey(e)}" x2="${X1}" y2="${ey(e)}" stroke="var(--line)" stroke-width="${e ? 1 : 0}"/><text x="${X0 - 12}" y="${ey(e) + 5}" text-anchor="end" class="t3">${e}%</text>`).join('')}
    <text x="${X0}" y="${Y1 - 30}" class="t3">${ylab}</text><text x="${X1}" y="${Y0 + 34}" text-anchor="end" class="t3">${xlab} →</text>`;
  const line = (d, c, w, dash) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 5}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const key = (items, x, y) => items.map(([c, t, dash], i) => `<line x1="${x}" y1="${y + i * 28}" x2="${x + 34}" y2="${y + i * 28}" stroke="${c}" stroke-width="5" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><text x="${x + 44}" y="${y + i * 28 + 6}" class="t2">${t}</text>`).join('');
  const wrap = (body, label, h) => `<div class="fx-scroll"><svg class="fx-svg" viewBox="0 0 920 ${h || 410}" style="min-width:600px" role="img" aria-label="${label}"><defs><marker id="ar2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--mute)"/></marker></defs>${body}</svg></div>`;
  const C1 = '#3b5bdb', C2 = '#0c8599', C3 = '#e67700', CR = '#d1343b', CG = '#2f9e44';

  Object.assign(window.FIGS, {
    adme() {
      const box = (x, y, w, h, t, s, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${c ? `color-mix(in srgb,${c} 14%,var(--sheet))` : 'var(--sheet)'}" stroke="${c || 'var(--line)'}" stroke-width="2"/><text x="${x + w / 2}" y="${y + (s ? 32 : h / 2 + 7)}" text-anchor="middle" class="t1">${t}</text>${(s || []).map((l, i) => `<text x="${x + w / 2}" y="${y + 56 + i * 22}" text-anchor="middle" class="t2">${l}</text>`).join('')}`;
      const ar = (d, lab, lx2, ly) => `<path d="${d}" fill="none" stroke="var(--mute)" stroke-width="2.5" marker-end="url(#ar2)"/>${lab ? `<circle cx="${lx2}" cy="${ly}" r="15" fill="${C1}"/><text x="${lx2}" y="${ly + 6}" text-anchor="middle" class="tb">${lab}</text>` : ''}`;
      return wrap(`
        ${box(10, 140, 170, 100, 'Dosis', ['vía de', 'administración'])}
        ${box(270, 110, 250, 160, 'Plasma', ['fármaco libre ⇄', 'unido a albúmina', 'solo el libre actúa'], C1)}
        ${box(610, 10, 300, 100, 'Tejidos', ['sitio de acción (receptor)', 'depósito: grasa, hueso'], C2)}
        ${box(610, 160, 140, 100, 'Hígado', ['fases I y II'], C3)}
        ${box(780, 160, 130, 100, 'Excreción', ['riñón, bilis'], CR)}
        ${box(60, 300, 420, 90, 'Vía oral: intestino → porta → hígado', ['efecto de primer paso antes del plasma'])}
        ${ar('M182 190 H264', 'A', 222, 172)}
        ${ar('M522 150 C570 150 570 60 604 60', 'D', 556, 98)}
        ${ar('M522 210 H604', 'M', 563, 192)}
        ${ar('M752 210 H774', '', 0, 0)}
        ${ar('M522 250 C620 300 790 300 845 264', 'E', 700, 292)}
        ${ar('M95 242 V296', '', 0, 0)}${ar('M330 300 V276', '', 0, 0)}
      `, 'Recorrido del fármaco: absorción, distribución, metabolismo y excreción', 400);
    },

    curva() {
      const T = 16, px = t => X0 + t / T * (X1 - X0), cy = c => Y0 - c / 0.8 * (Y0 - Y1);
      const C = t => 1.2 / (1.2 - 0.2) * (Math.exp(-0.2 * t) - Math.exp(-1.2 * t));
      let d = '', area = `M${px(0)} ${Y0}`;
      for (let i = 0; i <= 160; i++) { const t = i / 10; d += (i ? 'L' : 'M') + px(t).toFixed(1) + ' ' + cy(C(t)).toFixed(1); area += 'L' + px(t).toFixed(1) + ' ' + cy(C(t)).toFixed(1); }
      area += `L${px(T)} ${Y0}Z`;
      const tmax = Math.log(6), cmax = C(tmax), cme = 0.2, cmt = 0.5;
      return wrap(`
        <rect x="${X0}" y="${cy(cmt)}" width="${X1 - X0}" height="${cy(cme) - cy(cmt)}" fill="${CG}" opacity=".1"/>
        <path d="${area}" fill="${C1}" opacity=".1"/>
        <line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" stroke="var(--mute)" stroke-width="2"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 20}" stroke="var(--mute)" stroke-width="2"/>
        <line x1="${X0}" y1="${cy(cmt)}" x2="${X1}" y2="${cy(cmt)}" stroke="${CR}" stroke-width="2.5" stroke-dasharray="8 6"/>
        <line x1="${X0}" y1="${cy(cme)}" x2="${X1}" y2="${cy(cme)}" stroke="${CG}" stroke-width="2.5" stroke-dasharray="8 6"/>
        <text x="${X1}" y="${cy(cmt) - 10}" text-anchor="end" class="t2" fill="${CR}">Concentración mínima tóxica</text>
        <text x="${X1}" y="${cy(cme) - 10}" text-anchor="end" class="t2">Concentración mínima eficaz</text>
        <text x="${X1 - 10}" y="${(cy(cmt) + cy(cme)) / 2 + 6}" text-anchor="end" class="t1" fill="${CG}">Ventana terapéutica</text>
        ${line(d, C1, 5)}
        <circle cx="${px(tmax)}" cy="${cy(cmax)}" r="8" fill="${C1}"/>
        <text x="${px(tmax) + 14}" y="${cy(cmax) - 8}" class="t1">Cmáx</text>
        <line x1="${px(tmax)}" y1="${cy(cmax)}" x2="${px(tmax)}" y2="${Y0}" stroke="var(--mute)" stroke-dasharray="4 5"/>
        <text x="${px(tmax)}" y="${Y0 + 26}" text-anchor="middle" class="t3">Tmáx</text>
        <text x="${px(5)}" y="${cy(0.08)}" class="t2" fill="${C1}">Área bajo la curva (ABC) = exposición total</text>
        <text x="${X0}" y="${Y1 - 30}" class="t3">Concentración plasmática</text><text x="${X1}" y="${Y0 + 34}" text-anchor="end" class="t3">Tiempo (h) →</text>
        ${[0, 4, 8, 12, 16].map(t => `<text x="${px(t)}" y="${Y0 + 26}" text-anchor="middle" class="t3">${t && t !== 16 ? t : ''}</text>`).join('')}
      `, 'Curva de concentración contra tiempo después de una dosis oral, con ventana terapéutica');
    },

    acumulacion() {
      const N = 7, px = t => X0 + t / N * (X1 - X0), cy = c => Y0 - c / 2.2 * (Y0 - Y1);
      let d = '', c = 0;
      for (let k = 0; k < N; k++) {
        const top = c + 1; d += `${k ? 'L' : 'M'}${px(k)} ${cy(c)}L${px(k)} ${cy(top)}`;
        for (let i = 1; i <= 20; i++) { const t = k + i / 20; d += `L${px(t).toFixed(1)} ${cy(top * Math.pow(0.5, i / 20)).toFixed(1)}`; }
        c = top / 2;
      }
      let avg = ''; for (let i = 0; i <= 140; i++) { const t = i / 20; avg += (i ? 'L' : 'M') + px(t).toFixed(1) + ' ' + cy(1.4427 * (1 - Math.pow(0.5, t))).toFixed(1); }
      const pc = ['50%', '75%', '87.5%', '94%', '97%'];
      return wrap(`
        <line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" stroke="var(--mute)" stroke-width="2"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 20}" stroke="var(--mute)" stroke-width="2"/>
        <rect x="${px(4.4)}" y="${Y1 - 6}" width="${X1 - px(4.4)}" height="${Y0 - Y1 + 6}" fill="${CG}" opacity=".08"/>
        <text x="${(px(4.4) + X1) / 2}" y="${Y1 + 14}" text-anchor="middle" class="t1" fill="${CG}">Estado estable</text>
        ${line(d, C1, 3)}
        ${line(avg, C3, 4, '9 7')}
        ${pc.map((p, i) => `<line x1="${px(i + 1)}" y1="${Y0}" x2="${px(i + 1)}" y2="${Y0 + 8}" stroke="var(--mute)" stroke-width="2"/><text x="${px(i + 1)}" y="${Y0 + 28}" text-anchor="middle" class="t3">${i + 1} t½</text><text x="${px(i + 1)}" y="${Y0 + 50}" text-anchor="middle" class="t1" fill="${C3}">${p}</text>`).join('')}
        ${key([[C1, 'Niveles con una dosis cada vida media'], [C3, 'Nivel promedio', '9 7']], X0 + 30, Y1 - 4)}
        <text x="${X0}" y="${Y1 - 30}" class="t3">Concentración plasmática</text>
      `, 'Acumulación con dosis repetidas: el estado estable se alcanza en 4 a 5 vidas medias', 430);
    },

    ordenes() {
      const pan = (ox, title, sub, d, labs) => `<g transform="translate(${ox} 0)">
        <line x1="40" y1="300" x2="400" y2="300" stroke="var(--mute)" stroke-width="2"/><line x1="40" y1="300" x2="40" y2="50" stroke="var(--mute)" stroke-width="2"/>
        <text x="40" y="30" class="t1">${title}</text><text x="40" y="340" class="t2">${sub}</text>
        <path d="${d}" fill="none" stroke="${C1}" stroke-width="5" stroke-linecap="round"/>${labs}</g>`;
      let ex = ''; for (let i = 0; i <= 60; i++) { const t = i / 60 * 4; ex += (i ? 'L' : 'M') + (40 + t * 90).toFixed(1) + ' ' + (300 - 220 * Math.pow(0.5, t)).toFixed(1); }
      const ld = [0, 1, 2, 3].map(t => `<circle cx="${40 + t * 90}" cy="${300 - 220 * Math.pow(0.5, t)}" r="6" fill="${C1}"/><text x="${48 + t * 90}" y="${290 - 220 * Math.pow(0.5, t)}" class="t3">${[100, 50, 25, 12.5][t]}</text>`).join('');
      const l0 = [0, 1, 2, 3].map(t => `<circle cx="${40 + t * 90}" cy="${80 + t * 49.5}" r="6" fill="${C3}"/><text x="${50 + t * 90}" y="${72 + t * 49.5}" class="t3">${100 - t * 25}</text>`).join('');
      return `<div class="fx-scroll"><svg class="fx-svg" viewBox="0 0 900 360" style="min-width:600px" role="img" aria-label="Cinética de orden uno contra orden cero">
        ${pan(0, 'Orden 1 (casi todos)', 'Se elimina una fracción fija por hora', ex, ld)}
        ${pan(460, 'Orden 0 (saturada)', 'Se elimina una cantidad fija por hora', `M40 80L400 278`, l0).replace(C1, C3)}
      </svg></div>`;
    },

    dosisRespuesta() {
      return wrap(`${axes('Efecto (% del máximo)', 'Dosis (escala logarítmica)')}
        ${line(sig(-0.5, 100), C1)}${line(sig(1, 100), C2)}${line(sig(-0.5, 55), C3, 5, '10 7')}
        <line x1="${lx(-0.5)}" y1="${ey(50)}" x2="${lx(1)}" y2="${ey(50)}" stroke="var(--ink)" stroke-width="2" marker-end="url(#ar2)"/>
        <text x="${(lx(-0.5) + lx(1)) / 2}" y="${ey(50) + 26}" text-anchor="middle" class="t2">Potencia: dónde está la curva</text>
        <line x1="${lx(2.6)}" y1="${ey(55)}" x2="${lx(2.6)}" y2="${ey(99)}" stroke="var(--ink)" stroke-width="2" marker-end="url(#ar2)" marker-start="url(#ar2)"/>
        <text x="${lx(2.6) - 10}" y="${ey(78)}" text-anchor="end" class="t2">Eficacia: qué tan alto llega</text>
        ${key([[C1, 'A: agonista completo, más potente'], [C2, 'B: agonista completo, menos potente'], [C3, 'C: agonista parcial (menor eficacia)', '10 7']], X0 + 24, Y1 + 4)}
      `, 'Curvas dosis-respuesta: potencia contra eficacia');
    },

    antagonistas() {
      return wrap(`${axes('Efecto del agonista', 'Dosis del agonista (log)')}
        ${line(sig(-0.3, 100), 'var(--ink)')}${line(sig(1.2, 100), C2, 5, '10 7')}${line(sig(-0.3, 50), CR, 5)}
        <line x1="${lx(-0.3)}" y1="${ey(50)}" x2="${lx(1.15)}" y2="${ey(50)}" stroke="${C2}" stroke-width="2.5" marker-end="url(#ar2)"/>
        <text x="${lx(1.9)}" y="${ey(28)}" class="t2" fill="${C2}">Se desplaza a la derecha;</text><text x="${lx(1.9)}" y="${ey(28) + 22}" class="t2" fill="${C2}">más dosis lo supera</text>
        <text x="${lx(2.4)}" y="${ey(50) - 12}" text-anchor="middle" class="t2" fill="${CR}">El máximo baja</text>
        ${key([['var(--ink)', 'Agonista solo'], [C2, '+ antagonista competitivo', '10 7'], [CR, '+ antagonista no competitivo']], X0 + 24, Y1 + 4)}
      `, 'Efecto de un antagonista competitivo y de uno no competitivo sobre la curva del agonista');
    },

    cuantal() {
      return wrap(`${axes('% de pacientes que responde', 'Dosis (log)')}
        ${line(sig(0, 100), CG)}${line(sig(1.6, 100), CR)}
        <circle cx="${lx(0)}" cy="${ey(50)}" r="7" fill="${CG}"/><circle cx="${lx(1.6)}" cy="${ey(50)}" r="7" fill="${CR}"/>
        <text x="${lx(0) - 12}" y="${ey(50) - 12}" text-anchor="end" class="t1" fill="${CG}">DE50</text>
        <text x="${lx(1.6) + 12}" y="${ey(50) + 26}" class="t1" fill="${CR}">DT50</text>
        <line x1="${lx(0) + 10}" y1="${ey(50)}" x2="${lx(1.6) - 10}" y2="${ey(50)}" stroke="var(--ink)" stroke-width="2" marker-end="url(#ar2)" marker-start="url(#ar2)"/>
        <text x="${lx(0.8)}" y="${ey(50) - 14}" text-anchor="middle" class="t1">IT = DT50 ÷ DE50</text>
        ${key([[CG, 'Efecto terapéutico'], [CR, 'Efecto tóxico']], X0 + 24, Y1 + 4)}
        <text x="${X1}" y="${ey(14)}" text-anchor="end" class="t2">Curvas separadas = fármaco seguro</text>
        <text x="${X1}" y="${ey(14) + 22}" text-anchor="end" class="t2">Curvas juntas = índice estrecho</text>
      `, 'Curvas cuantales del efecto terapéutico y del tóxico; el índice terapéutico es la distancia entre ambas');
    },

    receptores() {
      const t = [
        ['receptor', 'Canal iónico', 'milisegundos', 'Nicotínico, GABA-A, NMDA', '#3b5bdb'],
        ['receptor', 'Acoplado a proteína G', 'segundos', 'Adrenérgicos, muscarínicos, opioides, dopamina', '#0c8599'],
        ['receptor', 'Con actividad enzimática', 'minutos', 'Insulina, factores de crecimiento (tirosina cinasa)', '#e67700'],
        ['dna', 'Intracelular (nuclear)', 'horas a días', 'Esteroides, hormona tiroidea, vitamina D', '#7048e8']
      ];
      return `<div class="fx-grid">${t.map(([ic, n, v, d, c]) => `<div class="fx-tile" style="--k:${c}"><svg viewBox="0 0 48 48" aria-hidden="true" style="color:${c}">${window.ICON[ic]}</svg><b>${n}</b><small>Respuesta en ${v}</small><span>${d}</span></div>`).join('')}</div>`;
    },

    vias() {
      const r = [
        ['Intravenosa', 'segundos', 2, '100%'],
        ['Inhalada', '1–3 min', 8, 'variable'],
        ['Sublingual', '3–5 min', 12, 'alta'],
        ['Intramuscular', '10–20 min', 30, '75–100%'],
        ['Subcutánea', '15–30 min', 40, '75–100%'],
        ['Rectal', '5–30 min', 34, '30–100%'],
        ['Oral', '30–90 min', 70, '5–100%'],
        ['Transdérmica', 'horas', 100, '80–100%']
      ];
      return `<div class="fx-ladder" style="--c:#3b5bdb"><div class="fx-lh"><span>Vía</span><span>Inicio de acción (más largo = más lento)</span><span>Inicio</span><span>Biodisp.</span></div>${r.map(([n, t, w, b]) => `<div class="fx-lr"><span>${n}</span><i style="--w:${w}%;--k:color-mix(in srgb,#3b5bdb ${100 - w * 0.5}%,#adb5bd)"></i><b>${t}</b><b>${b}</b></div>`).join('')}</div>`;
    },

    cyp() {
      const bars = [['3A4/5', 50], ['2D6', 25], ['2C9', 10], ['2C19', 6], ['1A2', 5]];
      return `<div class="fx-cyp">
        <div class="ind"><h4>Inductores</h4><p>Más enzima: el otro fármaco baja y falla. Tardan 1 a 2 semanas.</p><ul><li>Rifampicina</li><li>Carbamazepina</li><li>Fenitoína</li><li>Fenobarbital</li><li>Hierba de San Juan</li><li>Alcohol crónico, tabaco (1A2)</li></ul></div>
        <div class="enz"><h4>CYP450 en el hígado</h4><p>Fracción aproximada de fármacos que metaboliza cada isoenzima</p><div class="bars">${bars.map(([n, v]) => `<div><span>${n}</span><i style="--w:${v * 2}%"></i><b>${v}%</b></div>`).join('')}</div></div>
        <div class="inh"><h4>Inhibidores</h4><p>Menos enzima: el otro fármaco sube y causa toxicidad. Actúan en horas.</p><ul><li>Claritromicina, eritromicina</li><li>Azoles (ketoconazol, fluconazol)</li><li>Ritonavir</li><li>Amiodarona, verapamilo, diltiazem</li><li>Cimetidina, isoniazida</li><li>Jugo de toronja</li></ul></div>
      </div>`;
    },

    fases() {
      return `<div class="flujo" style="--n:3">
        <div class="fl" style="--k:#3b5bdb"><em>Fármaco liposoluble</em><b>Difícil de eliminar</b><span>Se reabsorbe en el túbulo renal.</span></div>
        <div class="fl" style="--k:#e67700"><em>Fase I · CYP450</em><b>Oxidación, reducción, hidrólisis</b><span>Expone un grupo polar. Puede activar (profármacos) o volver tóxico (NAPQI).</span></div>
        <div class="fl" style="--k:#2f9e44"><em>Fase II · conjugación</em><b>Glucuronidación, acetilación, sulfatación</b><span>Producto hidrosoluble e inactivo que se elimina por orina o bilis.</span></div>
      </div>`;
    }
  });
}

/* ---------- figuras del Sistema nervioso autónomo ---------- */
{
  const chip = (t, c) => `<i style="--k:${c || 'var(--mute)'}">${t}</i>`;
  Object.assign(window.FIGS, {

    snaMapa() {
      const col = (n, sub, c, pre, gang, post, rec, org) => `<div class="fx-col" style="--k:${c}">
        <h4>${n}<small>${sub}</small></h4>
        <div class="fx-chain">
          <div class="st"><em>Médula espinal o tallo</em><b>${pre}</b></div>
          <div class="st"><em>Ganglio</em><b>${gang}</b><span>Acetilcolina sobre receptor nicotínico (N)</span></div>
          <div class="st"><em>Fibra posganglionar</em><b>${post}</b><span>${rec}</span></div>
          <div class="st ef"><em>Órgano</em><b>${org}</b></div>
        </div></div>`;
      return `<div class="fx-sna">
        ${col('Simpático', 'pelea o corre', '#e03131', 'Sale de T1 a L2 (toracolumbar)', 'Cerca de la médula: cadena paravertebral o prevertebral', 'Larga, libera noradrenalina', 'Receptores α1, α2, β1, β2 y β3', 'Taquicardia, vasoconstricción, broncodilatación, midriasis')}
        ${col('Parasimpático', 'descansa y digiere', '#2f9e44', 'Pares III, VII, IX y X, y S2 a S4 (craneosacro)', 'Dentro de la pared del órgano', 'Corta, libera acetilcolina', 'Receptores muscarínicos M1, M2 y M3', 'Bradicardia, peristalsis, broncoconstricción, miosis')}
        <div class="fx-col exc" style="--k:#f08c00"><h4>Las tres excepciones<small>fibras simpáticas que no usan noradrenalina</small></h4>
          <ul><li><b>Glándulas sudoríparas:</b> acetilcolina sobre receptores M (por eso la atropina seca y los organofosforados hacen sudar)</li>
          <li><b>Riñón:</b> dopamina sobre receptores D1 (vasodilatación renal)</li>
          <li><b>Médula suprarrenal:</b> no hay posganglionar; libera a la sangre 80% adrenalina y 20% noradrenalina</li></ul></div>
      </div>`;
    },

    sinapsisSna() {
      const panel = (n, sub, c, pasos) => `<div class="fx-col" style="--k:${c}"><h4>${n}<small>${sub}</small></h4>
        <ol class="fx-steps">${pasos.map(([t, d, bloq]) => `<li><b>${t}</b><span>${d}</span>${bloq ? `<div class="fx-chips">${bloq.map(x => chip(x, c)).join('')}</div>` : ''}</li>`).join('')}</ol></div>`;
      return `<div class="fx-syn">
        ${panel('Sinapsis adrenérgica', 'noradrenalina', '#e03131', [
          ['1. Síntesis', 'Tirosina → DOPA → dopamina → noradrenalina (y adrenalina solo en la suprarrenal)', ['Metirosina: tirosina hidroxilasa', 'Carbidopa: DOPA descarboxilasa']],
          ['2. Almacenamiento', 'El VMAT mete la dopamina a la vesícula, donde se vuelve noradrenalina', ['Reserpina: vacía la vesícula']],
          ['3. Liberación', 'La entrada de calcio fusiona la vesícula', ['Guanetidina y bretilio: la impiden', 'Anfetamina y tiramina: la fuerzan']],
          ['4. Receptor', 'α1, α2, β1, β2 en el órgano; el α2 presináptico frena la liberación', ['Agonistas: adrenalina, fenilefrina, salbutamol', 'Bloqueadores: prazosina, propranolol']],
          ['5. Fin del efecto', 'Recaptación por NET (70 a 90%) y degradación por MAO y COMT', ['Cocaína y tricíclicos: bloquean NET', 'IMAO y entacapona: bloquean la degradación']]
        ])}
        ${panel('Sinapsis colinérgica', 'acetilcolina', '#2f9e44', [
          ['1. Síntesis', 'Colina + acetil-CoA por la colina-acetiltransferasa', ['Hemicolinio: entrada de colina']],
          ['2. Almacenamiento', 'El transportador VAT la mete a la vesícula', ['Vesamicol']],
          ['3. Liberación', 'Calcio y proteínas SNARE fusionan la vesícula', ['Toxina botulínica: parálisis flácida']],
          ['4. Receptor', 'Muscarínicos M1, M2 y M3; nicotínicos Nn (ganglio) y Nm (placa)', ['Agonistas: pilocarpina, betanecol', 'Bloqueadores: atropina, ipratropio, rocuronio']],
          ['5. Fin del efecto', 'La acetilcolinesterasa la rompe en microsegundos', ['Neostigmina, piridostigmina, fisostigmina, donepezilo', 'Organofosforados: irreversible']]
        ])}
      </div>`;
    },

    receptoresSna() {
      const t = [
        ['vaso', 'α1', 'Gq', '#e03131', 'Vaso, iris radial, esfínteres, próstata', 'Vasoconstricción, midriasis, retención urinaria'],
        ['neurona', 'α2', 'Gi', '#c2255c', 'Terminal presináptica y tallo cerebral', 'Frena la liberación de noradrenalina: baja la presión'],
        ['corazon', 'β1', 'Gs', '#f76707', 'Corazón y aparato yuxtaglomerular', '↑ frecuencia, contractilidad y conducción AV; ↑ renina'],
        ['pulmon', 'β2', 'Gs', '#1098ad', 'Bronquio, útero, músculo, hígado, páncreas', 'Broncodilata, relaja el útero, ↑ glucosa, mete K⁺ a la célula'],
        ['rinon', 'β3', 'Gs', '#0c8599', 'Detrusor y tejido adiposo', 'Relaja la vejiga (mirabegrón) y produce lipólisis'],
        ['estomago', 'M1', 'Gq', '#7048e8', 'Sistema nervioso central, ganglios, células parietales', 'Secreción de ácido gástrico y funciones cognitivas'],
        ['corazon', 'M2', 'Gi', '#9c36b5', 'Corazón (freno vagal)', '↓ frecuencia y ↓ conducción AV'],
        ['glandula', 'M3', 'Gq', '#2f9e44', 'Glándulas, músculo liso, iris esfínter, endotelio', 'Secreción, broncoconstricción, peristalsis, miosis, óxido nítrico'],
        ['receptor', 'Nn y Nm', 'Canal iónico', '#495057', 'Ganglios y médula suprarrenal (Nn); placa motora (Nm)', 'Transmisión ganglionar y contracción del músculo esquelético'],
        ['rinon', 'D1', 'Gs', '#e8590c', 'Vaso renal, mesentérico y coronario', 'Vasodilatación renal y natriuresis']
      ];
      return `<div class="fx-grid">${t.map(([ic, n, g, c, org, ef]) => `<div class="fx-tile" style="--k:${c}"><svg viewBox="0 0 48 48" aria-hidden="true" style="color:${c}">${window.ICON[ic]}</svg><b>${n}</b><small>${g}</small><span><b>${org}.</b> ${ef}</span></div>`).join('')}</div>`;
    },

    vasopresores() {
      const dots = (v, l) => `<i class="fx-dots" data-l="${l}: ">${[1, 2, 3].map(k => `<u class="${v >= k ? 'on' : ''}"></u>`).join('')}</i>`;
      const r = [
        ['Adrenalina', 3, 2, 3, 3, 'Anafilaxia y paro cardiaco', '#e03131'],
        ['Noradrenalina', 3, 3, 2, 0, 'Choque septico: primera línea', '#c2255c'],
        ['Dopamina', 2, 1, 2, 1, 'Dosis-dependiente; hoy de segunda línea', '#f76707'],
        ['Dobutamina', 0, 0, 3, 1, 'Choque cardiogénico: inotrópico', '#1098ad'],
        ['Isoproterenol', 0, 0, 3, 3, 'Bradicardia refractaria; baja la diastólica', '#0c8599'],
        ['Fenilefrina', 3, 0, 0, 0, 'Hipotensión en anestesia espinal; bradicardia refleja', '#7048e8'],
        ['Salbutamol', 0, 0, 0, 3, 'Asma e hiperpotasemia', '#2f9e44']
      ];
      return `<div class="fx-vp"><div class="fx-vph"><span>Fármaco</span><span>α1</span><span>α2</span><span>β1</span><span>β2</span><span>Para qué</span></div>
        ${r.map(([n, a1, a2, b1, b2, uso, c]) => `<div class="fx-vpr" style="--k:${c}"><span><b>${n}</b></span>${dots(a1, 'α1')}${dots(a2, 'α2')}${dots(b1, 'β1')}${dots(b2, 'β2')}<span class="uso">${uso}</span></div>`).join('')}
        <p class="fx-note">Tres puntos llenos = efecto intenso. Fíjate en que la noradrenalina casi no tiene β2 (de ahí que no exista "reversión de la noradrenalina") y que la dobutamina es β1 casi puro.</p></div>`;
    },

    betaBloq() {
      const col = (n, sub, c, fx, nota) => `<div class="fx-col" style="--k:${c}"><h4>${n}<small>${sub}</small></h4><ul>${fx.map(x => `<li>${x}</li>`).join('')}</ul><p class="fx-note">${nota}</p></div>`;
      return `<div class="fx-tri">
        ${col('Cardioselectivos β1', 'los más seguros en asma y diabetes', '#1098ad',
          ['<b>Metoprolol</b> (succinato en insuficiencia cardiaca)', '<b>Bisoprolol</b>: el más selectivo', '<b>Atenolol</b>: renal, menos efecto central', '<b>Esmolol</b>: IV ultracorto (9 min)', '<b>Nebivolol</b>: libera óxido nítrico', '<b>Acebutolol</b>: con actividad intrínseca'],
          'La selectividad es relativa: se pierde con dosis altas.')}
        ${col('No selectivos β1 y β2', 'contraindicados en asma', '#e03131',
          ['<b>Propranolol</b>: migraña, temblor, hipertiroidismo, hipertensión portal', '<b>Nadolol</b>: várices esofágicas', '<b>Timolol</b>: colirio para glaucoma', '<b>Sotalol</b>: antiarrítmico, prolonga el QT', '<b>Pindolol</b>: con actividad intrínseca'],
          'En hipertensión portal se prefieren justamente estos, por el bloqueo β2 esplácnico.')}
        ${col('Con bloqueo α1 añadido', 'además vasodilatan', '#7048e8',
          ['<b>Carvedilol</b>: insuficiencia cardiaca e hipertensión', '<b>Labetalol</b>: emergencia hipertensiva del embarazo y disección aórtica'],
          'Bajan más la presión y producen menos vasoconstricción periférica.')}
        <div class="fx-col wide" style="--k:#2f9e44"><h4>Los cuatro de la insuficiencia cardiaca<small>únicos con evidencia en FEVI reducida</small></h4>
          <div class="fx-chips big">${['Metoprolol succinato', 'Bisoprolol', 'Carvedilol', 'Nebivolol'].map(x => chip(x, '#2f9e44')).join('')}</div>
          <p class="fx-note">Se inician con el paciente compensado, en dosis baja, duplicando cada 2 semanas. Y nunca se suspenden de golpe: crisis de rebote.</p></div>
      </div>`;
    },

    anticolinesterasicos() {
      const r = [
        ['Edrofonio', 'No', '5 a 15 min', 'Diagnóstico de miastenia (histórico)', '#adb5bd'],
        ['Neostigmina', 'No', '30 min a 2 h', 'Revertir relajantes, íleo, retención urinaria', '#1098ad'],
        ['Piridostigmina', 'No', '3 a 6 h', 'Miastenia gravis: tratamiento sintomático', '#0c8599'],
        ['Fisostigmina', 'Sí', '30 min a 2 h', 'Antídoto del síndrome anticolinérgico', '#e03131'],
        ['Donepezilo', 'Sí', '24 h', 'Alzhéimer, todas las etapas', '#7048e8'],
        ['Rivastigmina', 'Sí', '12 h o parche', 'Alzhéimer y demencia por Parkinson', '#9c36b5'],
        ['Galantamina', 'Sí', '12 a 24 h', 'Alzhéimer leve a moderado', '#862e9c'],
        ['Organofosforados', 'Sí', 'Irreversible', 'Tóxicos: atropina más pralidoxima', '#c2255c']
      ];
      return `<div class="fx-vp cuatro"><div class="fx-vph"><span>Fármaco</span><span>¿Cerebro?</span><span>Duración</span><span>Para qué</span></div>
        ${r.map(([n, cr, d, uso, c]) => `<div class="fx-vpr" style="--k:${c}"><span><b>${n}</b></span><span data-l="Cerebro" class="${cr === 'Sí' ? 'si' : 'no'}">${cr}</span><span data-l="Duración">${d}</span><span class="uso">${uso}</span></div>`).join('')}
        <p class="fx-note">Las aminas cuaternarias (edrofonio, neostigmina, piridostigmina) no cruzan la barrera hematoencefálica; las terciarias sí. Por eso el antídoto del delirio anticolinérgico es la fisostigmina y no la neostigmina.</p></div>`;
    },

    antimuscarinicos() {
      const t = [
        ['ojo', 'Ojo', '#7048e8', 'Midriasis y cicloplejía', 'Fondo de ojo, refracción, uveítis', 'Visión borrosa, fotofobia, crisis de glaucoma de ángulo cerrado'],
        ['glandula', 'Glándulas', '#0c8599', 'Menos saliva, lágrima y sudor', 'Premedicación anestésica, sialorrea, hiperhidrosis', 'Boca seca, anhidrosis con hipertermia'],
        ['corazon', 'Corazón', '#e03131', 'Taquicardia (se retira el freno vagal)', 'Bradicardia sintomática: atropina', 'Palpitaciones, empeora una taquiarritmia'],
        ['pulmon', 'Bronquio', '#1098ad', 'Broncodilatación y menos secreción', 'EPOC: tiotropio. Crisis: ipratropio', 'Tos, sabor metálico'],
        ['estomago', 'Digestivo', '#f76707', 'Menos peristalsis y secreción', 'Cólico: butilhioscina', 'Estreñimiento, íleo, reflujo'],
        ['rinon', 'Vejiga', '#2f9e44', 'Relaja el detrusor', 'Vejiga hiperactiva: oxibutinina, solifenacina', 'Retención urinaria, sobre todo con próstata grande'],
        ['cerebro', 'Sistema nervioso central', '#c2255c', 'Antiemético, antiparkinsoniano, sedante', 'Cinetosis: escopolamina. Distonía: biperideno', 'Confusión, delirio, caídas en el anciano']
      ];
      return `<div class="fx-grid">${t.map(([ic, n, c, ef, uso, ram]) => `<div class="fx-tile" style="--k:${c}"><svg viewBox="0 0 48 48" aria-hidden="true" style="color:${c}">${window.ICON[ic]}</svg><b>${n}</b><small>${ef}</small><span><b>Se usa para:</b> ${uso}<br><b>Efecto adverso:</b> ${ram}</span></div>`).join('')}</div>`;
    }
  });
}
