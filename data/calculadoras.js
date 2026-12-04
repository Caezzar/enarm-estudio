/* Calculadoras clínicas. Criterios tomados de las publicaciones originales y de guías; textos propios.
   Tipos de campo:
     yn  → Sí/No (p = puntos si Sí)
     sel → opciones [etiqueta, valor]; en puntajes el valor son puntos
     num → número (u = unidad)
     date → fecha
   Un puntaje (s:true) suma puntos y usa bands [[máximo, nivel, título, texto]] o r(v, total).
   Una fórmula usa r(v) y devuelve null si faltan datos.
   Nivel: 'ok' | 'mid' | 'bad'. Resultado: { big, u, lvl, t, x, rows:[[k, v]] } */
(function () {
  const f1 = n => (Math.round(n * 10) / 10).toLocaleString('es-MX');
  const f0 = n => Math.round(n).toLocaleString('es-MX');
  const ok = (...a) => a.every(x => typeof x === 'number' && isFinite(x));
  const sem = d => Math.floor(d / 7) + ' sem ' + (d % 7) + ' d';

  window.CALC_CAT = [
    ['urg', 'Urgencias y UCI', '#c92a2a', 'alerta'],
    ['cardio', 'Cardiología', '#e03131', 'corazon'],
    ['neumo', 'Neumología y gases', '#1971c2', 'pulmon'],
    ['inf', 'Infecciones', '#2f9e44', 'bacteria'],
    ['gastro', 'Gastro e hígado', '#e8590c', 'higado'],
    ['nefro', 'Riñón y electrolitos', '#0c8599', 'rinon'],
    ['ped', 'Pediatría y neonatos', '#f76707', 'familia'],
    ['gine', 'Gineco-obstetricia', '#d6336c', 'utero'],
    ['cir', 'Cirugía', '#0b7285', 'bisturi'],
    ['psi', 'Psiquiatría', '#7048e8', 'cerebro'],
    ['gen', 'Generales', '#495057', 'grafica']
  ];

  window.CALCS = [
    /* ---------------- urgencias ---------------- */
    { id: 'glasgow', n: 'Escala de coma de Glasgow', cat: 'urg', s: true,
      d: 'Nivel de conciencia en trauma craneoencefálico y en cualquier paciente con alteración del estado de alerta.',
      f: [
        { k: 'o', t: 'sel', l: 'Apertura ocular', o: [['Espontánea', 4], ['A la orden verbal', 3], ['Al dolor', 2], ['Ninguna', 1]] },
        { k: 'v', t: 'sel', l: 'Respuesta verbal', o: [['Orientado', 5], ['Confuso', 4], ['Palabras inapropiadas', 3], ['Sonidos incomprensibles', 2], ['Ninguna', 1]] },
        { k: 'm', t: 'sel', l: 'Respuesta motora', o: [['Obedece órdenes', 6], ['Localiza el dolor', 5], ['Retira ante el dolor', 4], ['Flexión anormal (decorticación)', 3], ['Extensión (descerebración)', 2], ['Ninguna', 1]] }
      ],
      bands: [[8, 'bad', 'TCE grave', 'Glasgow de 8 o menos: protege la vía aérea (intubación) y pide TAC de cráneo urgente.'], [12, 'mid', 'TCE moderado', 'Hospitaliza, TAC de cráneo y vigilancia neurológica seriada.'], [15, 'ok', 'TCE leve', 'Valora factores de riesgo (anticoagulación, vómito, amnesia, edad) para decidir TAC.']],
      perla: 'La regla del examen: “Glasgow ≤ 8, intubar”. El mínimo es 3, nunca 0. Si el paciente está intubado se anota la verbal como “T”.',
      ref: 'Teasdale G, Jennett B. Lancet 1974.' },

    { id: 'qsofa', n: 'qSOFA', cat: 'urg', s: true,
      d: 'Detección rápida, fuera de la UCI, del paciente con infección y alto riesgo de mala evolución.',
      f: [
        { k: 'fr', t: 'yn', l: 'Frecuencia respiratoria ≥ 22/min', p: 1 },
        { k: 'ms', t: 'yn', l: 'Alteración del estado mental (Glasgow < 15)', p: 1 },
        { k: 'pas', t: 'yn', l: 'Presión sistólica ≤ 100 mmHg', p: 1 }
      ],
      bands: [[1, 'ok', 'qSOFA negativo', 'No descarta sepsis: si la sospechas, sigue buscando disfunción orgánica.'], [3, 'bad', 'qSOFA positivo (≥ 2)', 'Alto riesgo de mortalidad: calcula SOFA, mide lactato, toma hemocultivos e inicia antibiótico y líquidos sin demora.']],
      perla: 'Sepsis-3: sepsis es infección + aumento de SOFA ≥ 2. Choque séptico: vasopresor para PAM ≥ 65 y lactato > 2 pese a líquidos. Las guías 2021 no recomiendan qSOFA solo como tamizaje.',
      ref: 'Seymour CW et al. JAMA 2016; Surviving Sepsis Campaign 2021.' },

    /* ---------------- cardiología ---------------- */
    { id: 'chads', n: 'CHA₂DS₂-VASc', cat: 'cardio', s: true,
      d: 'Riesgo de evento vascular cerebral en fibrilación auricular no valvular: decide si anticoagular.',
      f: [
        { k: 'icc', t: 'yn', l: 'Insuficiencia cardiaca o disfunción del VI', p: 1 },
        { k: 'hta', t: 'yn', l: 'Hipertensión arterial', p: 1 },
        { k: 'edad', t: 'sel', l: 'Edad', o: [['Menos de 65 años', 0], ['65 a 74 años', 1], ['75 años o más', 2]] },
        { k: 'dm', t: 'yn', l: 'Diabetes mellitus', p: 1 },
        { k: 'evc', t: 'yn', l: 'EVC, AIT o tromboembolia previa', p: 2 },
        { k: 'vasc', t: 'yn', l: 'Enfermedad vascular (infarto previo, enfermedad arterial periférica, placa aórtica)', p: 1 },
        { k: 'sx', t: 'sel', l: 'Sexo', o: [['Hombre', 0], ['Mujer', 1]] }
      ],
      r: (v, t) => {
        const s = t - v.sx, risk = [0.2, 0.6, 2.2, 3.2, 4.8, 7.2, 9.7, 11.2, 10.8, 12.2][t];
        const rows = [['Riesgo anual aproximado de EVC', risk + ' %']];
        if (s === 0) return { lvl: 'ok', t: 'Riesgo bajo', x: 'No anticoagules. El sexo femenino solo no es indicación.', rows };
        if (s === 1) return { lvl: 'mid', t: 'Riesgo intermedio', x: 'Considera anticoagular, valorando el riesgo de sangrado y la preferencia del paciente.', rows };
        return { lvl: 'bad', t: 'Anticoagular', x: 'Anticoagulación oral. Prefiere un anticoagulante directo (apixabán, rivaroxabán, dabigatrán) sobre warfarina, salvo válvula mecánica o estenosis mitral moderada-grave, donde va warfarina.', rows };
      },
      perla: 'Se anticoagula con ≥ 2 en hombres y ≥ 3 en mujeres. Calcula también HAS-BLED, pero un HAS-BLED alto no es razón para no anticoagular.',
      ref: 'Lip GY et al. Chest 2010; Friberg L et al. Eur Heart J 2012.' },

    { id: 'hasbled', n: 'HAS-BLED', cat: 'cardio', s: true,
      d: 'Riesgo de sangrado mayor en pacientes con fibrilación auricular anticoagulados.',
      f: [
        { k: 'h', t: 'yn', l: 'Hipertensión no controlada (sistólica > 160 mmHg)', p: 1 },
        { k: 'r', t: 'yn', l: 'Función renal anormal (diálisis, trasplante o creatinina ≥ 2.26 mg/dL)', p: 1 },
        { k: 'l', t: 'yn', l: 'Función hepática anormal (cirrosis, o bilirrubina > 2× y transaminasas > 3× lo normal)', p: 1 },
        { k: 's', t: 'yn', l: 'EVC previo', p: 1 },
        { k: 'b', t: 'yn', l: 'Sangrado mayor previo o predisposición (anemia, plaquetopenia)', p: 1 },
        { k: 'inr', t: 'yn', l: 'INR lábil (menos de 60 % del tiempo en rango)', p: 1 },
        { k: 'e', t: 'yn', l: 'Edad mayor de 65 años', p: 1 },
        { k: 'd', t: 'yn', l: 'Fármacos que aumentan el sangrado (antiplaquetarios, AINE)', p: 1 },
        { k: 'a', t: 'yn', l: 'Alcohol (8 o más bebidas por semana)', p: 1 }
      ],
      bands: [[2, 'ok', 'Riesgo de sangrado bajo a moderado', 'Anticoagula si el CHA₂DS₂-VASc lo indica.'], [9, 'bad', 'Riesgo de sangrado alto (≥ 3)', 'Corrige lo modificable (presión, AINE, alcohol, INR lábil) y vigila más de cerca. No es por sí solo motivo para suspender la anticoagulación.']],
      ref: 'Pisters R et al. Chest 2010.' },

    { id: 'wells-tvp', n: 'Wells para trombosis venosa profunda', cat: 'cardio', s: true,
      d: 'Probabilidad clínica de TVP de miembro inferior antes de pedir dímero D o ultrasonido.',
      f: [
        { k: 'ca', t: 'yn', l: 'Cáncer activo (tratamiento en los últimos 6 meses o paliativo)', p: 1 },
        { k: 'par', t: 'yn', l: 'Parálisis, paresia o inmovilización reciente con yeso de la pierna', p: 1 },
        { k: 'enc', t: 'yn', l: 'Encamado 3 días o más, o cirugía mayor en las últimas 12 semanas', p: 1 },
        { k: 'dol', t: 'yn', l: 'Dolor localizado a lo largo del sistema venoso profundo', p: 1 },
        { k: 'ed', t: 'yn', l: 'Edema de toda la pierna', p: 1 },
        { k: 'pant', t: 'yn', l: 'Pantorrilla 3 cm más gruesa que la contralateral', p: 1 },
        { k: 'fov', t: 'yn', l: 'Edema con fóvea solo en la pierna sintomática', p: 1 },
        { k: 'col', t: 'yn', l: 'Venas superficiales colaterales (no varicosas)', p: 1 },
        { k: 'prev', t: 'yn', l: 'TVP previa documentada', p: 1 },
        { k: 'alt', t: 'yn', l: 'Otro diagnóstico es igual o más probable que TVP', p: -2 }
      ],
      bands: [[1, 'ok', 'TVP improbable (< 2)', 'Pide dímero D: si es negativo, descartas TVP. Si es positivo, ultrasonido Doppler compresivo.'], [99, 'bad', 'TVP probable (≥ 2)', 'Ultrasonido Doppler compresivo de la extremidad. Si es negativo, dímero D o repetir el ultrasonido en una semana.']],
      ref: 'Wells PS et al. N Engl J Med 2003.' },

    { id: 'pam', n: 'Presión arterial media', cat: 'cardio',
      d: 'Presión de perfusión de los órganos; la meta en choque séptico es 65 mmHg o más.',
      f: [{ k: 'pas', t: 'num', l: 'Presión sistólica', u: 'mmHg' }, { k: 'pad', t: 'num', l: 'Presión diastólica', u: 'mmHg' }],
      r: v => {
        if (!ok(v.pas, v.pad)) return null;
        const p = (v.pas + 2 * v.pad) / 3;
        return { big: f0(p), u: 'mmHg', lvl: p < 65 ? 'bad' : p > 110 ? 'mid' : 'ok', t: p < 65 ? 'Hipoperfusión' : p > 110 ? 'Elevada' : 'Adecuada', x: p < 65 ? 'Por debajo de 65 mmHg: líquidos y, si no responde, norepinefrina.' : 'PAM = (sistólica + 2 × diastólica) ÷ 3.' };
      },
      ref: 'Surviving Sepsis Campaign 2021.' },

    { id: 'qtc', n: 'QT corregido', cat: 'cardio',
      d: 'Corrige el QT por la frecuencia cardiaca (Bazett y Fridericia).',
      f: [{ k: 'qt', t: 'num', l: 'Intervalo QT medido', u: 'ms' }, { k: 'fc', t: 'num', l: 'Frecuencia cardiaca', u: 'lpm' }],
      r: v => {
        if (!ok(v.qt, v.fc) || v.fc <= 0) return null;
        const rr = 60 / v.fc, b = v.qt / Math.sqrt(rr), fr = v.qt / Math.cbrt(rr);
        return { big: f0(b), u: 'ms (Bazett)', lvl: b > 500 ? 'bad' : b > 450 ? 'mid' : 'ok', t: b > 500 ? 'Muy prolongado' : b > 450 ? 'Prolongado' : 'Normal', x: b > 500 ? 'Más de 500 ms: alto riesgo de torsade de pointes. Suspende fármacos que alargan el QT y corrige potasio y magnesio.' : 'Normal: hasta 450 ms en hombres y 460 ms en mujeres.', rows: [['Fridericia', f0(fr) + ' ms'], ['Intervalo RR', f1(rr) + ' s']] };
      },
      perla: 'Fármacos que alargan el QT y salen en el examen: macrólidos, quinolonas, haloperidol, ondansetrón, amiodarona, sotalol y antidepresivos tricíclicos. La torsade se trata con sulfato de magnesio.',
      ref: 'Bazett HC. Heart 1920.' },

    /* ---------------- neumología ---------------- */
    { id: 'wells-tep', n: 'Wells para tromboembolia pulmonar', cat: 'neumo', s: true,
      d: 'Probabilidad clínica de TEP: decide entre dímero D y angiotomografía.',
      f: [
        { k: 'tvp', t: 'yn', l: 'Signos clínicos de TVP (edema, dolor a la palpación venosa)', p: 3 },
        { k: 'dx', t: 'yn', l: 'TEP es el diagnóstico más probable', p: 3 },
        { k: 'fc', t: 'yn', l: 'Frecuencia cardiaca > 100 lpm', p: 1.5 },
        { k: 'inm', t: 'yn', l: 'Inmovilización 3 días o más, o cirugía en las 4 semanas previas', p: 1.5 },
        { k: 'prev', t: 'yn', l: 'TVP o TEP previos', p: 1.5 },
        { k: 'hem', t: 'yn', l: 'Hemoptisis', p: 1 },
        { k: 'ca', t: 'yn', l: 'Cáncer activo', p: 1 }
      ],
      r: (v, t) => {
        const tri = t < 2 ? 'baja' : t <= 6 ? 'moderada' : 'alta';
        const rows = [['Modelo de 3 niveles', 'Probabilidad ' + tri]];
        return t <= 4
          ? { lvl: 'ok', t: 'TEP improbable (≤ 4)', x: 'Pide dímero D: si es negativo, descartas TEP. Si es positivo, angiotomografía pulmonar.', rows }
          : { lvl: 'bad', t: 'TEP probable (> 4)', x: 'Angiotomografía pulmonar directa, sin esperar el dímero D. Considera anticoagular mientras llega el estudio.', rows };
      },
      perla: 'Si la sospecha es baja, aplica primero PERC: con los 8 criterios negativos no necesitas ni dímero D.',
      ref: 'Wells PS et al. Thromb Haemost 2000.' },

    { id: 'perc', n: 'Criterios PERC', cat: 'neumo', s: true,
      d: 'Descarta TEP sin estudios en pacientes con baja sospecha clínica.',
      f: [
        { k: 'e', t: 'yn', l: 'Edad 50 años o más', p: 1 },
        { k: 'fc', t: 'yn', l: 'Frecuencia cardiaca 100 lpm o más', p: 1 },
        { k: 'sat', t: 'yn', l: 'Saturación de O₂ menor de 95 %', p: 1 },
        { k: 'hem', t: 'yn', l: 'Hemoptisis', p: 1 },
        { k: 'est', t: 'yn', l: 'Uso de estrógenos', p: 1 },
        { k: 'prev', t: 'yn', l: 'TVP o TEP previos', p: 1 },
        { k: 'ed', t: 'yn', l: 'Edema unilateral de pierna', p: 1 },
        { k: 'cx', t: 'yn', l: 'Cirugía o trauma con hospitalización en las últimas 4 semanas', p: 1 }
      ],
      bands: [[0, 'ok', 'PERC negativo', 'Con sospecha previa baja (< 15 %) puedes descartar TEP sin pedir dímero D.'], [8, 'mid', 'PERC positivo', 'No puedes descartar con PERC: sigue con Wells y dímero D.']],
      perla: 'Solo sirve si tu sospecha clínica inicial ya era baja. En la altura (Ciudad de México) la saturación normal es menor, así que el criterio de saturación pierde valor.',
      ref: 'Kline JA et al. J Thromb Haemost 2004.' },

    { id: 'winter', n: 'Fórmula de Winter', cat: 'neumo',
      d: 'PaCO₂ esperada en una acidosis metabólica: dice si la compensación respiratoria es adecuada.',
      f: [{ k: 'hco3', t: 'num', l: 'Bicarbonato', u: 'mEq/L' }, { k: 'pco2', t: 'num', l: 'PaCO₂ medida (opcional)', u: 'mmHg' }],
      r: v => {
        if (!ok(v.hco3)) return null;
        const e = 1.5 * v.hco3 + 8, a = { big: f0(e - 2) + '–' + f0(e + 2), u: 'mmHg esperada', lvl: 'ok', t: 'PaCO₂ esperada', x: 'PaCO₂ = 1.5 × HCO₃ + 8 (± 2).' };
        if (ok(v.pco2)) {
          if (v.pco2 > e + 2) Object.assign(a, { lvl: 'bad', t: 'Acidosis respiratoria agregada', x: 'La PaCO₂ medida está por arriba de lo esperado: el paciente no ventila lo suficiente (fatiga, depresión respiratoria).' });
          else if (v.pco2 < e - 2) Object.assign(a, { lvl: 'mid', t: 'Alcalosis respiratoria agregada', x: 'La PaCO₂ medida está por debajo de lo esperado: hay un estímulo respiratorio extra (sepsis, salicilatos, TEP).' });
          else Object.assign(a, { t: 'Compensación adecuada', x: 'La PaCO₂ medida cae dentro de lo esperado: acidosis metabólica con compensación respiratoria adecuada.' });
        }
        return a;
      },
      ref: 'Albert MS, Dell RB, Winters RW. Ann Intern Med 1967.' },

    { id: 'aa', n: 'Gradiente alveolo-arterial de O₂', cat: 'neumo',
      d: 'Distingue hipoxemia por hipoventilación (gradiente normal) de la causada por enfermedad pulmonar.',
      f: [
        { k: 'alt', t: 'sel', l: 'Altitud', o: [['Nivel del mar (760 mmHg)', 760], ['Monterrey (≈ 715 mmHg)', 715], ['Guadalajara (≈ 640 mmHg)', 640], ['Ciudad de México (≈ 585 mmHg)', 585]] },
        { k: 'fio2', t: 'num', l: 'FiO₂', u: '%', ph: '21' },
        { k: 'pao2', t: 'num', l: 'PaO₂', u: 'mmHg' },
        { k: 'paco2', t: 'num', l: 'PaCO₂', u: 'mmHg' },
        { k: 'edad', t: 'num', l: 'Edad', u: 'años' }
      ],
      r: v => {
        if (!ok(v.alt, v.fio2, v.pao2, v.paco2)) return null;
        const PA = (v.fio2 / 100) * (v.alt - 47) - v.paco2 / 0.8, g = PA - v.pao2, n = ok(v.edad) ? v.edad / 4 + 4 : 15;
        return { big: f0(g), u: 'mmHg', lvl: g > n ? 'bad' : 'ok', t: g > n ? 'Gradiente aumentado' : 'Gradiente normal', x: g > n ? 'Problema en el pulmón: alteración V/Q (TEP, neumonía), cortocircuito o trastorno de difusión.' : 'Si hay hipoxemia, la causa es hipoventilación (opioides, neuromuscular) o baja FiO₂ (altitud).', rows: [['PAO₂ alveolar', f0(PA) + ' mmHg'], ['Gradiente normal esperado', '≤ ' + f0(n) + ' mmHg']] };
      },
      perla: 'PAO₂ = FiO₂ × (Patm − 47) − PaCO₂ ÷ 0.8. Normal ≈ edad ÷ 4 + 4.',
      ref: 'West JB. Fisiología respiratoria.' },

    { id: 'pafi', n: 'PaO₂/FiO₂ (Kirby)', cat: 'neumo',
      d: 'Índice de oxigenación; clasifica la gravedad del síndrome de dificultad respiratoria aguda (Berlín).',
      f: [{ k: 'pao2', t: 'num', l: 'PaO₂', u: 'mmHg' }, { k: 'fio2', t: 'num', l: 'FiO₂', u: '%' }],
      r: v => {
        if (!ok(v.pao2, v.fio2) || v.fio2 <= 0) return null;
        const p = v.pao2 / (v.fio2 / 100);
        const [lvl, t] = p > 300 ? ['ok', 'Sin SDRA por oxigenación'] : p > 200 ? ['mid', 'SDRA leve'] : p > 100 ? ['bad', 'SDRA moderado'] : ['bad', 'SDRA grave'];
        return { big: f0(p), u: 'mmHg', lvl, t, x: 'Berlín (con PEEP ≥ 5): leve 201–300, moderado 101–200, grave ≤ 100. Requiere inicio en menos de 1 semana, opacidades bilaterales y que no se explique por insuficiencia cardiaca.' };
      },
      perla: 'En la Ciudad de México los valores son más bajos por la altitud: algunas guías ajustan multiplicando por (presión barométrica ÷ 760).',
      ref: 'ARDS Definition Task Force. JAMA 2012.' },

    /* ---------------- infecciones ---------------- */
    { id: 'curb65', n: 'CURB-65', cat: 'inf', s: true,
      d: 'Gravedad de la neumonía adquirida en la comunidad: decide dónde tratarla.',
      f: [
        { k: 'c', t: 'yn', l: 'Confusión de nueva aparición', p: 1 },
        { k: 'u', t: 'yn', l: 'BUN > 19 mg/dL (urea > 7 mmol/L)', p: 1 },
        { k: 'r', t: 'yn', l: 'Frecuencia respiratoria ≥ 30/min', p: 1 },
        { k: 'b', t: 'yn', l: 'Sistólica < 90 o diastólica ≤ 60 mmHg', p: 1 },
        { k: 'e', t: 'yn', l: 'Edad 65 años o más', p: 1 }
      ],
      bands: [[1, 'ok', 'Riesgo bajo (mortalidad ≈ 1.5 %)', 'Tratamiento ambulatorio.'], [2, 'mid', 'Riesgo intermedio (≈ 9 %)', 'Hospitalización corta o manejo ambulatorio muy vigilado.'], [5, 'bad', 'Riesgo alto (15–40 %)', 'Hospitaliza. Con 4–5 puntos valora ingreso a terapia intensiva.']],
      perla: 'Sin laboratorio usa CRB-65 (sin la urea): 0 ambulatorio, 1–2 valorar hospital, 3–4 hospitalizar urgente.',
      ref: 'Lim WS et al. Thorax 2003.' },

    { id: 'centor', n: 'Centor modificado (McIsaac)', cat: 'inf', s: true,
      d: 'Probabilidad de faringoamigdalitis por estreptococo del grupo A: decide prueba y antibiótico.',
      f: [
        { k: 'fi', t: 'yn', l: 'Fiebre > 38 °C', p: 1 },
        { k: 'tos', t: 'yn', l: 'Ausencia de tos', p: 1 },
        { k: 'ad', t: 'yn', l: 'Adenopatías cervicales anteriores dolorosas', p: 1 },
        { k: 'ex', t: 'yn', l: 'Exudado o hipertrofia amigdalina', p: 1 },
        { k: 'e', t: 'sel', l: 'Edad', o: [['3 a 14 años', 1], ['15 a 44 años', 0], ['45 años o más', -1]] }
      ],
      bands: [[1, 'ok', 'Riesgo bajo (1–10 %)', 'Probablemente viral: ni prueba rápida ni antibiótico.'], [3, 'mid', 'Riesgo intermedio (11–35 %)', 'Prueba rápida de antígeno o cultivo; antibiótico solo si sale positiva.'], [5, 'bad', 'Riesgo alto (≈ 50 %)', 'Prueba rápida o tratamiento empírico: penicilina G benzatínica dosis única o amoxicilina 10 días.']],
      perla: 'Se trata para prevenir la fiebre reumática. En alérgicos a penicilina: macrólido o clindamicina.',
      ref: 'McIsaac WJ et al. CMAJ 1998.' },

    /* ---------------- gastro ---------------- */
    { id: 'child', n: 'Child-Pugh', cat: 'gastro', s: true,
      d: 'Reserva funcional y pronóstico en cirrosis; también guía el ajuste de dosis.',
      f: [
        { k: 'bil', t: 'sel', l: 'Bilirrubina total', o: [['Menos de 2 mg/dL', 1], ['2 a 3 mg/dL', 2], ['Más de 3 mg/dL', 3]] },
        { k: 'alb', t: 'sel', l: 'Albúmina', o: [['Más de 3.5 g/dL', 1], ['2.8 a 3.5 g/dL', 2], ['Menos de 2.8 g/dL', 3]] },
        { k: 'inr', t: 'sel', l: 'INR', o: [['Menos de 1.7', 1], ['1.7 a 2.3', 2], ['Más de 2.3', 3]] },
        { k: 'asc', t: 'sel', l: 'Ascitis', o: [['Ausente', 1], ['Leve o controlada con diuréticos', 2], ['Moderada a grave, o refractaria', 3]] },
        { k: 'enc', t: 'sel', l: 'Encefalopatía hepática', o: [['Ausente', 1], ['Grado I–II (o controlada)', 2], ['Grado III–IV (o refractaria)', 3]] }
      ],
      bands: [[6, 'ok', 'Clase A (5–6)', 'Cirrosis compensada. Supervivencia aproximada: 100 % a 1 año y 85 % a 2 años.'], [9, 'mid', 'Clase B (7–9)', 'Compromiso funcional significativo. Supervivencia ≈ 80 % a 1 año y 60 % a 2 años.'], [15, 'bad', 'Clase C (10–15)', 'Cirrosis descompensada. Supervivencia ≈ 45 % a 1 año y 35 % a 2 años. Valora trasplante.']],
      perla: 'Mnemotecnia BAIAE: bilirrubina, albúmina, INR, ascitis, encefalopatía. Para priorizar trasplante se usa MELD.',
      ref: 'Pugh RN et al. Br J Surg 1973.' },

    { id: 'meld', n: 'MELD y MELD-Na', cat: 'gastro',
      d: 'Mortalidad a 90 días en hepatopatía terminal; ordena la lista de trasplante hepático.',
      f: [
        { k: 'bil', t: 'num', l: 'Bilirrubina total', u: 'mg/dL' },
        { k: 'inr', t: 'num', l: 'INR' },
        { k: 'cr', t: 'num', l: 'Creatinina', u: 'mg/dL' },
        { k: 'na', t: 'num', l: 'Sodio (opcional)', u: 'mEq/L' },
        { k: 'dial', t: 'yn', l: 'Diálisis 2 o más veces en la última semana', p: 1 }
      ],
      r: v => {
        if (!ok(v.bil, v.inr, v.cr)) return null;
        const cr = v.dial ? 4 : Math.min(Math.max(v.cr, 1), 4), b = Math.max(v.bil, 1), i = Math.max(v.inr, 1);
        let m = Math.round(10 * (0.957 * Math.log(cr) + 0.378 * Math.log(b) + 1.120 * Math.log(i) + 0.643));
        const rows = [['MELD', String(m)]];
        if (ok(v.na) && m > 11) { const na = Math.min(Math.max(v.na, 125), 137); m = Math.round(m + 1.32 * (137 - na) - 0.033 * m * (137 - na)); rows.push(['MELD-Na', String(m)]); }
        m = Math.min(m, 40);
        const mort = m < 10 ? '≈ 2 %' : m < 20 ? '≈ 6 %' : m < 30 ? '≈ 20 %' : m < 40 ? '≈ 53 %' : '≈ 71 %';
        rows.push(['Mortalidad a 90 días', mort]);
        return { big: String(m), u: 'puntos', lvl: m < 15 ? 'ok' : m < 25 ? 'mid' : 'bad', t: m >= 15 ? 'Candidato a valorar trasplante' : 'Gravedad baja', x: 'Un MELD de 15 o más suele ser el punto para referir a centro de trasplante.', rows };
      },
      ref: 'Kamath PS et al. Hepatology 2001; Kim WR et al. N Engl J Med 2008.' },

    { id: 'ranson', n: 'Criterios de Ranson', cat: 'gastro', s: true,
      d: 'Gravedad de la pancreatitis aguda: 5 criterios al ingreso y 6 a las 48 horas.',
      f: [
        { k: 'h', t: 'head', l: 'Al ingreso' },
        { k: 'e', t: 'yn', l: 'Edad > 55 años', p: 1 },
        { k: 'leu', t: 'yn', l: 'Leucocitos > 16,000/mm³', p: 1 },
        { k: 'glu', t: 'yn', l: 'Glucosa > 200 mg/dL', p: 1 },
        { k: 'dhl', t: 'yn', l: 'DHL > 350 UI/L', p: 1 },
        { k: 'ast', t: 'yn', l: 'AST > 250 UI/L', p: 1 },
        { k: 'h2', t: 'head', l: 'A las 48 horas' },
        { k: 'hto', t: 'yn', l: 'Caída del hematocrito > 10 puntos', p: 1 },
        { k: 'bun', t: 'yn', l: 'Aumento del BUN > 5 mg/dL', p: 1 },
        { k: 'ca', t: 'yn', l: 'Calcio < 8 mg/dL', p: 1 },
        { k: 'po2', t: 'yn', l: 'PaO₂ < 60 mmHg', p: 1 },
        { k: 'db', t: 'yn', l: 'Déficit de base > 4 mEq/L', p: 1 },
        { k: 'liq', t: 'yn', l: 'Secuestro de líquidos > 6 L', p: 1 }
      ],
      r: (v, t) => t <= 2
        ? { lvl: 'ok', t: 'Pancreatitis leve', x: 'Mortalidad menor de 3 %.' }
        : { lvl: 'bad', t: 'Pancreatitis grave (≥ 3)', x: 'Mortalidad aproximada: ' + (t <= 4 ? '15 %' : t <= 6 ? '40 %' : 'cercana a 100 %') + '. Manejo en terapia intensiva, líquidos agresivos guiados por metas y vigilancia de complicaciones.' },
      perla: 'Ranson necesita 48 h. Para la gravedad temprana se usan BISAP, APACHE II y la PCR > 150 mg/L a las 48 h. La clasificación de Atlanta define grave como falla orgánica > 48 h.',
      ref: 'Ranson JH et al. Surg Gynecol Obstet 1974.' },

    /* ---------------- riñón y electrolitos ---------------- */
    { id: 'ckdepi', n: 'Tasa de filtración glomerular (CKD-EPI 2021)', cat: 'nefro',
      d: 'TFG estimada con creatinina, sin coeficiente de raza; clasifica la enfermedad renal crónica.',
      f: [{ k: 'cr', t: 'num', l: 'Creatinina sérica', u: 'mg/dL' }, { k: 'edad', t: 'num', l: 'Edad', u: 'años' }, { k: 'sx', t: 'sel', l: 'Sexo', o: [['Hombre', 'h'], ['Mujer', 'm']] }],
      r: v => {
        if (!ok(v.cr, v.edad) || !v.sx || v.cr <= 0) return null;
        const m = v.sx === 'm', k = m ? 0.7 : 0.9, a = m ? -0.241 : -0.302;
        const g = 142 * Math.pow(Math.min(v.cr / k, 1), a) * Math.pow(Math.max(v.cr / k, 1), -1.2) * Math.pow(0.9938, v.edad) * (m ? 1.012 : 1);
        const st = g >= 90 ? ['G1', 'Normal o alta', 'ok'] : g >= 60 ? ['G2', 'Levemente disminuida', 'ok'] : g >= 45 ? ['G3a', 'Leve a moderadamente disminuida', 'mid'] : g >= 30 ? ['G3b', 'Moderada a gravemente disminuida', 'mid'] : g >= 15 ? ['G4', 'Gravemente disminuida', 'bad'] : ['G5', 'Falla renal', 'bad'];
        return { big: f0(g), u: 'mL/min/1.73 m²', lvl: st[2], t: 'Estadio ' + st[0] + ' · ' + st[1], x: g < 15 ? 'Prepara terapia de sustitución renal.' : g < 30 ? 'Refiere a nefrología y prepara la sustitución renal.' : g < 60 ? 'Ajusta dosis de fármacos y evita nefrotóxicos.' : 'Para hablar de ERC en G1–G2 se necesita daño renal (albuminuria, alteraciones estructurales) por más de 3 meses.' };
      },
      perla: 'ERC: TFG < 60 o marcadores de daño por más de 3 meses. La metformina se suspende con TFG < 30.',
      ref: 'Inker LA et al. N Engl J Med 2021; KDIGO 2024.' },

    { id: 'cockcroft', n: 'Depuración de creatinina (Cockcroft-Gault)', cat: 'nefro',
      d: 'Estimación clásica de la función renal, usada para ajustar la dosis de fármacos.',
      f: [{ k: 'edad', t: 'num', l: 'Edad', u: 'años' }, { k: 'peso', t: 'num', l: 'Peso', u: 'kg' }, { k: 'cr', t: 'num', l: 'Creatinina sérica', u: 'mg/dL' }, { k: 'sx', t: 'sel', l: 'Sexo', o: [['Hombre', 'h'], ['Mujer', 'm']] }],
      r: v => {
        if (!ok(v.edad, v.peso, v.cr) || !v.sx || v.cr <= 0) return null;
        const c = (140 - v.edad) * v.peso / (72 * v.cr) * (v.sx === 'm' ? 0.85 : 1);
        return { big: f0(c), u: 'mL/min', lvl: c < 30 ? 'bad' : c < 60 ? 'mid' : 'ok', t: c < 30 ? 'Disminución grave' : c < 60 ? 'Disminución moderada' : 'Adecuada', x: 'Fórmula: (140 − edad) × peso ÷ (72 × creatinina), × 0.85 en mujeres.' };
      },
      ref: 'Cockcroft DW, Gault MH. Nephron 1976.' },

    { id: 'fena', n: 'Fracción excretada de sodio (FENa)', cat: 'nefro',
      d: 'Distingue lesión renal aguda prerrenal de necrosis tubular aguda.',
      f: [{ k: 'nau', t: 'num', l: 'Sodio urinario', u: 'mEq/L' }, { k: 'nap', t: 'num', l: 'Sodio sérico', u: 'mEq/L' }, { k: 'cru', t: 'num', l: 'Creatinina urinaria', u: 'mg/dL' }, { k: 'crp', t: 'num', l: 'Creatinina sérica', u: 'mg/dL' }],
      r: v => {
        if (!ok(v.nau, v.nap, v.cru, v.crp) || !v.nap || !v.cru) return null;
        const f = v.nau * v.crp / (v.nap * v.cru) * 100;
        return { big: f1(f), u: '%', lvl: f < 1 ? 'mid' : f > 2 ? 'bad' : 'mid', t: f < 1 ? 'Prerrenal' : f > 2 ? 'Renal (necrosis tubular aguda)' : 'Indeterminado', x: f < 1 ? 'El túbulo conserva sodio: hipoperfusión. Corrige el volumen.' : f > 2 ? 'El túbulo no reabsorbe sodio: daño tubular.' : 'Zona gris entre 1 y 2 %.' };
      },
      perla: 'Si el paciente recibió diuréticos, usa la fracción excretada de urea: menos de 35 % sugiere prerrenal.',
      ref: 'Espinel CH. JAMA 1976.' },

    { id: 'anion', n: 'Brecha aniónica', cat: 'nefro',
      d: 'Clasifica la acidosis metabólica; se corrige por albúmina.',
      f: [{ k: 'na', t: 'num', l: 'Sodio', u: 'mEq/L' }, { k: 'cl', t: 'num', l: 'Cloro', u: 'mEq/L' }, { k: 'hco3', t: 'num', l: 'Bicarbonato', u: 'mEq/L' }, { k: 'alb', t: 'num', l: 'Albúmina (opcional)', u: 'g/dL' }],
      r: v => {
        if (!ok(v.na, v.cl, v.hco3)) return null;
        const g = v.na - v.cl - v.hco3, c = ok(v.alb) ? g + 2.5 * (4 - v.alb) : g, hi = c > 12;
        const rows = ok(v.alb) ? [['Brecha corregida por albúmina', f1(c) + ' mEq/L']] : [];
        if (hi) rows.push(['Delta/delta', f1((c - 12) / Math.max(24 - v.hco3, 0.1))]);
        return { big: f1(g), u: 'mEq/L', lvl: hi ? 'bad' : 'ok', t: hi ? 'Brecha aniónica elevada' : 'Brecha aniónica normal', x: hi ? 'Causas (GOLD MARK): glicoles, oxoprolina, L-lactato, D-lactato, metanol, aspirina, falla renal, cetoacidosis. Delta/delta < 1 sugiere acidosis hiperclorémica agregada; > 2, alcalosis metabólica agregada.' : 'Si hay acidosis, es hiperclorémica: diarrea, acidosis tubular renal, solución salina en exceso.', rows };
      },
      perla: 'Normal 8–12 mEq/L. Por cada 1 g/dL que baja la albúmina, la brecha baja 2.5.',
      ref: 'Kraut JA, Madias NE. Clin J Am Soc Nephrol 2007.' },

    { id: 'osm', n: 'Osmolaridad sérica calculada', cat: 'nefro',
      d: 'Osmolaridad estimada y brecha osmolar para sospechar alcoholes tóxicos.',
      f: [{ k: 'na', t: 'num', l: 'Sodio', u: 'mEq/L' }, { k: 'glu', t: 'num', l: 'Glucosa', u: 'mg/dL' }, { k: 'bun', t: 'num', l: 'BUN', u: 'mg/dL' }, { k: 'med', t: 'num', l: 'Osmolaridad medida (opcional)', u: 'mOsm/kg' }],
      r: v => {
        if (!ok(v.na, v.glu, v.bun)) return null;
        const o = 2 * v.na + v.glu / 18 + v.bun / 2.8, rows = [['Osmolaridad efectiva (sin BUN)', f0(2 * v.na + v.glu / 18) + ' mOsm/L']];
        let x = 'Normal 275–295 mOsm/L. Más de 320 en un estado hiperosmolar hiperglucémico.';
        if (ok(v.med)) { const gap = v.med - o; rows.push(['Brecha osmolar', f0(gap)]); if (gap > 10) x = 'Brecha osmolar mayor de 10: piensa en metanol, etilenglicol, etanol o isopropanol.'; }
        return { big: f0(o), u: 'mOsm/L', lvl: o > 320 ? 'bad' : o < 275 || o > 295 ? 'mid' : 'ok', t: o > 295 ? 'Elevada' : o < 275 ? 'Baja' : 'Normal', x, rows };
      },
      ref: '2 × Na + glucosa ÷ 18 + BUN ÷ 2.8.' },

    { id: 'nacorr', n: 'Sodio corregido por glucosa', cat: 'nefro',
      d: 'Sodio real en hiperglucemia (cetoacidosis, estado hiperosmolar).',
      f: [{ k: 'na', t: 'num', l: 'Sodio medido', u: 'mEq/L' }, { k: 'glu', t: 'num', l: 'Glucosa', u: 'mg/dL' }],
      r: v => {
        if (!ok(v.na, v.glu)) return null;
        const d = Math.max(v.glu - 100, 0) / 100, k = v.na + 1.6 * d, h = v.na + 2.4 * d;
        return { big: f0(k), u: 'mEq/L (Katz)', lvl: k < 135 || k > 145 ? 'mid' : 'ok', t: k < 135 ? 'Hiponatremia verdadera' : k > 145 ? 'Hipernatremia' : 'Sodio corregido normal', x: 'Cada 100 mg/dL de glucosa arriba de 100 bajan el sodio 1.6 mEq/L (pseudohiponatremia por arrastre de agua).', rows: [['Hillier (2.4 por cada 100)', f0(h) + ' mEq/L']] };
      },
      ref: 'Katz MA. N Engl J Med 1973; Hillier TA et al. Am J Med 1999.' },

    { id: 'cacorr', n: 'Calcio corregido por albúmina', cat: 'nefro',
      d: 'Calcio total ajustado cuando la albúmina está baja.',
      f: [{ k: 'ca', t: 'num', l: 'Calcio total', u: 'mg/dL' }, { k: 'alb', t: 'num', l: 'Albúmina', u: 'g/dL' }],
      r: v => {
        if (!ok(v.ca, v.alb)) return null;
        const c = v.ca + 0.8 * (4 - v.alb);
        return { big: f1(c), u: 'mg/dL', lvl: c < 8.5 || c > 10.5 ? 'bad' : 'ok', t: c < 8.5 ? 'Hipocalcemia' : c > 10.5 ? 'Hipercalcemia' : 'Calcio normal', x: 'Normal 8.5–10.5 mg/dL. Si hay duda (pacientes graves, alteraciones ácido-base), mide calcio iónico.' };
      },
      perla: 'Por cada 1 g/dL que baja la albúmina, súmale 0.8 al calcio.',
      ref: 'Payne RB et al. BMJ 1973.' },

    { id: 'agua', n: 'Déficit de agua libre', cat: 'nefro',
      d: 'Agua que falta reponer en la hipernatremia.',
      f: [
        { k: 'na', t: 'num', l: 'Sodio sérico', u: 'mEq/L' },
        { k: 'peso', t: 'num', l: 'Peso', u: 'kg' },
        { k: 'f', t: 'sel', l: 'Paciente', o: [['Niño', 0.6], ['Hombre adulto', 0.6], ['Mujer adulta', 0.5], ['Hombre adulto mayor', 0.5], ['Mujer adulta mayor', 0.45]] }
      ],
      r: v => {
        if (!ok(v.na, v.peso, v.f)) return null;
        const act = v.f * v.peso, d = act * (v.na / 140 - 1);
        if (d <= 0) return { big: '0', u: 'L', lvl: 'ok', t: 'Sin déficit', x: 'El sodio no está elevado.' };
        return { big: f1(d), u: 'L', lvl: 'mid', t: 'Agua libre a reponer', x: 'Corrige lento: no bajes el sodio más de 10–12 mEq/L en 24 horas, porque una corrección rápida produce edema cerebral.', rows: [['Agua corporal total', f1(act) + ' L']] };
      },
      ref: 'Adrogué HJ, Madias NE. N Engl J Med 2000.' },

    /* ---------------- pediatría ---------------- */
    { id: 'apgar', n: 'Apgar', cat: 'ped', s: true,
      d: 'Adaptación del recién nacido al minuto y a los 5 minutos de vida.',
      f: [
        { k: 'fc', t: 'sel', l: 'Frecuencia cardiaca', o: [['Ausente', 0], ['Menos de 100 lpm', 1], ['100 lpm o más', 2]] },
        { k: 'r', t: 'sel', l: 'Esfuerzo respiratorio', o: [['Ausente', 0], ['Débil o irregular', 1], ['Llanto vigoroso', 2]] },
        { k: 't', t: 'sel', l: 'Tono muscular', o: [['Flácido', 0], ['Cierta flexión de extremidades', 1], ['Movimiento activo', 2]] },
        { k: 'ref', t: 'sel', l: 'Irritabilidad refleja', o: [['Sin respuesta', 0], ['Muecas', 1], ['Llanto, tos o estornudo', 2]] },
        { k: 'c', t: 'sel', l: 'Color', o: [['Cianosis o palidez generalizada', 0], ['Acrocianosis (cuerpo rosado)', 1], ['Completamente rosado', 2]] }
      ],
      bands: [[3, 'bad', 'Depresión grave', 'Recién nacido gravemente deprimido.'], [6, 'mid', 'Depresión moderada', 'Requiere estimulación y vigilancia; puede necesitar apoyo ventilatorio.'], [10, 'ok', 'Normal', 'Buena adaptación.']],
      perla: 'El Apgar no decide si reanimas: eso se decide en los primeros 30–60 segundos por respiración, tono y frecuencia cardiaca. Un Apgar bajo a los 5 minutos se asocia más con mal pronóstico que al minuto.',
      ref: 'Apgar V. Curr Res Anesth Analg 1953.' },

    { id: 'silverman', n: 'Silverman-Andersen', cat: 'ped', s: true,
      d: 'Dificultad respiratoria del recién nacido. Aquí más puntos es peor.',
      f: [
        { k: 'mov', t: 'sel', l: 'Movimientos toracoabdominales', o: [['Rítmicos y regulares', 0], ['Tórax inmóvil, abdomen en movimiento', 1], ['Disociación toracoabdominal (balanceo)', 2]] },
        { k: 'tir', t: 'sel', l: 'Tiraje intercostal', o: [['Ausente', 0], ['Apenas visible', 1], ['Marcado', 2]] },
        { k: 'xif', t: 'sel', l: 'Retracción xifoidea', o: [['Ausente', 0], ['Apenas visible', 1], ['Marcada', 2]] },
        { k: 'ale', t: 'sel', l: 'Aleteo nasal', o: [['Ausente', 0], ['Mínimo', 1], ['Marcado', 2]] },
        { k: 'que', t: 'sel', l: 'Quejido espiratorio', o: [['Ausente', 0], ['Audible con estetoscopio', 1], ['Audible sin estetoscopio', 2]] }
      ],
      bands: [[0, 'ok', 'Sin dificultad respiratoria', 'Sin datos de dificultad.'], [3, 'mid', 'Dificultad leve', 'Oxígeno suplementario y vigilancia.'], [6, 'bad', 'Dificultad moderada', 'Considera CPAP y busca la causa (taquipnea transitoria, membrana hialina, aspiración de meconio).'], [10, 'bad', 'Dificultad grave', 'Probable necesidad de ventilación mecánica.']],
      perla: 'Al revés que el Apgar: 0 es lo mejor y 10 lo peor.',
      ref: 'Silverman WA, Andersen DH. Pediatrics 1956.' },

    { id: 'capurro', n: 'Capurro (edad gestacional)', cat: 'ped', s: true,
      d: 'Edad gestacional del recién nacido por examen físico (Capurro B, somático).',
      f: [
        { k: 'piel', t: 'sel', l: 'Textura de la piel', o: [['Muy fina, gelatinosa', 0], ['Fina y lisa', 5], ['Algo más gruesa, descamación superficial discreta', 10], ['Gruesa, grietas superficiales, descamación en manos y pies', 15], ['Gruesa y apergaminada, grietas profundas', 20]] },
        { k: 'oreja', t: 'sel', l: 'Forma de la oreja', o: [['Chata, deforme, pabellón no incurvado', 0], ['Pabellón parcialmente incurvado en el borde', 8], ['Pabellón incurvado en todo el borde superior', 16], ['Pabellón totalmente incurvado', 24]] },
        { k: 'mama', t: 'sel', l: 'Tamaño de la glándula mamaria', o: [['No palpable', 0], ['Palpable, menor de 5 mm', 5], ['Entre 5 y 10 mm', 10], ['Mayor de 10 mm', 15]] },
        { k: 'pezon', t: 'sel', l: 'Formación del pezón', o: [['Apenas visible, sin areola', 0], ['Diámetro < 7.5 mm, areola lisa y chata', 5], ['Diámetro > 7.5 mm, areola punteada, borde no levantado', 10], ['Diámetro > 7.5 mm, areola punteada, borde levantado', 15]] },
        { k: 'plan', t: 'sel', l: 'Pliegues plantares', o: [['Sin pliegues', 0], ['Marcas mal definidas en la mitad anterior', 5], ['Marcas bien definidas en la mitad anterior y surcos en el tercio anterior', 10], ['Surcos en la mitad anterior', 15], ['Surcos en más de la mitad anterior', 20]] }
      ],
      r: (v, t) => {
        const d = 204 + t, w = d / 7;
        return { big: sem(d), u: '', lvl: w < 37 || w >= 42 ? 'mid' : 'ok', t: w < 37 ? 'Pretérmino' : w >= 42 ? 'Postérmino' : 'De término', x: 'Edad gestacional = (204 + puntos) ÷ 7. Término: 37 a 41.6 semanas.', rows: [['Puntos', String(t)], ['En días', d + ' días']] };
      },
      perla: 'Capurro A (con signos neurológicos) usa 200 en lugar de 204. Si el bebé está enfermo o es muy prematuro se prefiere Ballard.',
      ref: 'Capurro H et al. J Pediatr 1978.' },

    { id: 'westley', n: 'Westley (crup)', cat: 'ped', s: true,
      d: 'Gravedad de la laringotraqueítis (crup) para decidir el tratamiento.',
      f: [
        { k: 'est', t: 'sel', l: 'Estridor', o: [['Ausente', 0], ['Con agitación', 1], ['En reposo', 2]] },
        { k: 'ret', t: 'sel', l: 'Retracciones', o: [['Ausentes', 0], ['Leves', 1], ['Moderadas', 2], ['Graves', 3]] },
        { k: 'aire', t: 'sel', l: 'Entrada de aire', o: [['Normal', 0], ['Disminuida', 1], ['Muy disminuida', 2]] },
        { k: 'cia', t: 'sel', l: 'Cianosis', o: [['Ausente', 0], ['Con agitación', 4], ['En reposo', 5]] },
        { k: 'con', t: 'sel', l: 'Nivel de conciencia', o: [['Normal', 0], ['Desorientado', 5]] }
      ],
      bands: [[2, 'ok', 'Crup leve', 'Dexametasona oral dosis única (0.15–0.6 mg/kg) y manejo en casa.'], [5, 'mid', 'Crup moderado', 'Dexametasona y nebulización con epinefrina; observa 3–4 horas antes del alta.'], [11, 'bad', 'Crup grave', 'Epinefrina nebulizada, dexametasona y hospitalización.'], [17, 'bad', 'Falla respiratoria inminente', 'Manejo de vía aérea en terapia intensiva.']],
      perla: 'Crup: virus parainfluenza, tos “perruna”, signo de la torre (aguja) en la radiografía. Todo crup, aunque sea leve, recibe dexametasona.',
      ref: 'Westley CR et al. Am J Dis Child 1978.' },

    { id: 'holliday', n: 'Líquidos de mantenimiento (Holliday-Segar)', cat: 'ped',
      d: 'Requerimiento diario de líquidos según el peso (regla 100-50-20 y 4-2-1).',
      f: [{ k: 'peso', t: 'num', l: 'Peso', u: 'kg' }],
      r: v => {
        if (!ok(v.peso) || v.peso <= 0) return null;
        const p = v.peso, d = p <= 10 ? 100 * p : p <= 20 ? 1000 + 50 * (p - 10) : 1500 + 20 * (p - 20), h = p <= 10 ? 4 * p : p <= 20 ? 40 + 2 * (p - 10) : 60 + (p - 20);
        return { big: f0(d), u: 'mL/día', lvl: 'ok', t: 'Mantenimiento', x: 'Primeros 10 kg: 100 mL/kg; siguientes 10 kg: 50 mL/kg; cada kg arriba de 20: 20 mL/kg.', rows: [['Por hora (4-2-1)', f0(h) + ' mL/h']] };
      },
      perla: 'Las guías actuales recomiendan soluciones isotónicas (salina 0.9 % o Hartmann con glucosa) como mantenimiento en niños hospitalizados, para evitar hiponatremia.',
      ref: 'Holliday MA, Segar WE. Pediatrics 1957.' },

    /* ---------------- gineco-obstetricia ---------------- */
    { id: 'fpp', n: 'Fecha probable de parto y edad gestacional', cat: 'gine',
      d: 'Por fecha de última menstruación (regla de Naegele).',
      f: [{ k: 'fum', t: 'date', l: 'Fecha de última menstruación' }],
      r: v => {
        if (!v.fum) return null;
        const now = new Date(), t0 = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
        const d = Math.round((t0 - v.fum) / 864e5), fpp = new Date(v.fum + 280 * 864e5);
        if (d < 0) return { lvl: 'mid', t: 'Fecha en el futuro', x: 'Revisa la fecha de última menstruación.' };
        const w = d / 7, tri = w < 14 ? 'primer' : w < 28 ? 'segundo' : 'tercer';
        return { big: sem(d), u: '', lvl: w >= 42 ? 'bad' : w >= 41 ? 'mid' : 'ok', t: 'Edad gestacional hoy', x: w >= 42 ? 'Embarazo postérmino: hay indicación de inducir.' : w >= 41 ? 'Embarazo en vías de prolongación: vigilancia fetal y plan de inducción.' : 'Cursa el ' + tri + ' trimestre.', rows: [['Fecha probable de parto', fpp.toLocaleDateString('es-MX', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' })]] };
      },
      perla: 'Naegele: FUM + 7 días − 3 meses + 1 año. El ultrasonido del primer trimestre (longitud cráneo-caudal) es el método más exacto para fechar.',
      ref: 'Naegele FK, 1812.' },

    { id: 'bishop', n: 'Bishop', cat: 'gine', s: true,
      d: 'Madurez del cérvix: predice el éxito de la inducción del trabajo de parto.',
      f: [
        { k: 'dil', t: 'sel', l: 'Dilatación', o: [['Cerrado', 0], ['1–2 cm', 1], ['3–4 cm', 2], ['5 cm o más', 3]] },
        { k: 'bor', t: 'sel', l: 'Borramiento', o: [['0–30 %', 0], ['40–50 %', 1], ['60–70 %', 2], ['80 % o más', 3]] },
        { k: 'alt', t: 'sel', l: 'Altura de la presentación (estación)', o: [['−3', 0], ['−2', 1], ['−1 o 0', 2], ['+1 o +2', 3]] },
        { k: 'con', t: 'sel', l: 'Consistencia del cérvix', o: [['Firme', 0], ['Media', 1], ['Blanda', 2]] },
        { k: 'pos', t: 'sel', l: 'Posición del cérvix', o: [['Posterior', 0], ['Media', 1], ['Anterior', 2]] }
      ],
      bands: [[6, 'mid', 'Cérvix desfavorable', 'Madura el cérvix antes de inducir: prostaglandinas (misoprostol, dinoprostona) o sonda de balón.'], [7, 'mid', 'Cérvix intermedio', 'Valora madurar primero o inducir con oxitocina según el caso.'], [13, 'ok', 'Cérvix favorable (≥ 8)', 'Alta probabilidad de parto vaginal: inducción con oxitocina o amniotomía.']],
      perla: 'Recuerda las cinco variables: dilatación, borramiento, altura, consistencia y posición.',
      ref: 'Bishop EH. Obstet Gynecol 1964.' },

    /* ---------------- cirugía ---------------- */
    { id: 'alvarado', n: 'Alvarado (apendicitis)', cat: 'cir', s: true,
      d: 'Probabilidad de apendicitis aguda en dolor abdominal (MANTRELS).',
      f: [
        { k: 'm', t: 'yn', l: 'Migración del dolor a la fosa iliaca derecha', p: 1 },
        { k: 'a', t: 'yn', l: 'Anorexia', p: 1 },
        { k: 'n', t: 'yn', l: 'Náusea o vómito', p: 1 },
        { k: 't', t: 'yn', l: 'Dolor a la palpación en fosa iliaca derecha', p: 2 },
        { k: 'r', t: 'yn', l: 'Rebote positivo', p: 1 },
        { k: 'e', t: 'yn', l: 'Temperatura ≥ 37.3 °C', p: 1 },
        { k: 'l', t: 'yn', l: 'Leucocitosis > 10,000', p: 2 },
        { k: 's', t: 'yn', l: 'Neutrofilia > 75 % (desviación a la izquierda)', p: 1 }
      ],
      bands: [[4, 'ok', 'Apendicitis poco probable', 'Observación o alta con datos de alarma; busca otro diagnóstico.'], [6, 'mid', 'Apendicitis posible', 'Estudio de imagen (ultrasonido; TAC en adultos) y revaloración seriada.'], [8, 'bad', 'Apendicitis probable', 'Valoración por cirugía.'], [10, 'bad', 'Apendicitis muy probable', 'Apendicectomía.']],
      perla: 'MANTRELS: migración, anorexia, náusea, tenderness (dolor en FID, 2), rebote, elevación de temperatura, leucocitosis (2), shift (neutrofilia).',
      ref: 'Alvarado A. Ann Emerg Med 1986.' },

    { id: 'parkland', n: 'Parkland (quemaduras)', cat: 'cir',
      d: 'Reposición de líquidos en las primeras 24 horas de un gran quemado.',
      f: [{ k: 'peso', t: 'num', l: 'Peso', u: 'kg' }, { k: 'scq', t: 'num', l: 'Superficie corporal quemada (2.º y 3.er grado)', u: '%' }],
      r: v => {
        if (!ok(v.peso, v.scq)) return null;
        const tot = 4 * v.peso * v.scq;
        return { big: f0(tot), u: 'mL en 24 h', lvl: 'mid', t: 'Solución Hartmann (Ringer lactato)', x: 'La mitad en las primeras 8 horas desde la quemadura (no desde la llegada) y la otra mitad en las 16 siguientes. Ajusta según la diuresis.', rows: [['Primeras 8 h', f0(tot / 2) + ' mL · ' + f0(tot / 16) + ' mL/h'], ['Siguientes 16 h', f0(tot / 2) + ' mL · ' + f0(tot / 32) + ' mL/h'], ['Meta de diuresis', '0.5 mL/kg/h adulto (≈ ' + f0(v.peso * 0.5) + ' mL/h) · 1 mL/kg/h niño']] };
      },
      perla: 'Solo cuentan quemaduras de 2.º y 3.er grado. Regla de los 9 en adultos: cabeza 9, cada brazo 9, cada pierna 18, tronco anterior 18, posterior 18, genitales 1. La palma del paciente ≈ 1 %.',
      ref: 'Baxter CR, Shires T. Ann N Y Acad Sci 1968.' },

    /* ---------------- psiquiatría ---------------- */
    { id: 'phq9', n: 'PHQ-9 (depresión)', cat: 'psi', s: true,
      d: 'Tamizaje y gravedad de la depresión. Frecuencia en las últimas 2 semanas.',
      f: ['Poco interés o placer en hacer las cosas', 'Sentirse decaído, deprimido o sin esperanza', 'Problemas para dormir, o dormir demasiado', 'Cansancio o poca energía', 'Poco apetito o comer en exceso', 'Sentirse mal consigo mismo, un fracaso, o haber fallado a su familia', 'Dificultad para concentrarse', 'Moverse o hablar tan lento que otros lo notan, o lo contrario: inquietud', 'Pensamientos de que estaría mejor muerto o de hacerse daño']
        .map((l, i) => ({ k: 'q' + i, t: 'sel', l: (i + 1) + '. ' + l, o: [['Nunca', 0], ['Varios días', 1], ['Más de la mitad de los días', 2], ['Casi todos los días', 3]] })),
      r: (v, t) => {
        const b = t <= 4 ? ['ok', 'Mínima', 'Sin tratamiento; vuelve a aplicar en el seguimiento.'] : t <= 9 ? ['ok', 'Leve', 'Vigilancia activa y psicoeducación.'] : t <= 14 ? ['mid', 'Moderada', 'Psicoterapia y/o antidepresivo (ISRS).'] : t <= 19 ? ['bad', 'Moderadamente grave', 'Antidepresivo y psicoterapia.'] : ['bad', 'Grave', 'Antidepresivo y psicoterapia; valora referir a psiquiatría.'];
        const r = { lvl: b[0], t: 'Depresión ' + b[1].toLowerCase(), x: b[2] };
        if (v.q8 > 0) { r.lvl = 'bad'; r.x += ' Respuesta positiva en la pregunta 9: evalúa riesgo suicida hoy mismo.'; }
        return r;
      },
      perla: 'El PHQ-2 (las dos primeras preguntas) sirve de tamizaje rápido: con 3 o más se aplica el PHQ-9 completo.',
      ref: 'Kroenke K, Spitzer RL, Williams JB. J Gen Intern Med 2001.' },

    /* ---------------- generales ---------------- */
    { id: 'imc', n: 'Índice de masa corporal', cat: 'gen',
      d: 'Clasificación del estado nutricio del adulto (OMS).',
      f: [{ k: 'peso', t: 'num', l: 'Peso', u: 'kg' }, { k: 'talla', t: 'num', l: 'Talla', u: 'cm' }],
      r: v => {
        if (!ok(v.peso, v.talla) || v.talla <= 0) return null;
        const i = v.peso / Math.pow(v.talla / 100, 2);
        const c = i < 18.5 ? ['mid', 'Bajo peso'] : i < 25 ? ['ok', 'Peso normal'] : i < 30 ? ['mid', 'Sobrepeso'] : i < 35 ? ['bad', 'Obesidad grado I'] : i < 40 ? ['bad', 'Obesidad grado II'] : ['bad', 'Obesidad grado III'];
        return { big: f1(i), u: 'kg/m²', lvl: c[0], t: c[1], x: 'IMC = peso ÷ talla². Normal 18.5–24.9.', rows: [['Peso para IMC 24.9', f1(24.9 * Math.pow(v.talla / 100, 2)) + ' kg']] };
      },
      perla: 'Cirugía bariátrica: IMC ≥ 40, o ≥ 35 con comorbilidades (las guías recientes la abren desde 30–35 con diabetes de difícil control).',
      ref: 'OMS 2000.' },

    { id: 'sc', n: 'Superficie corporal (Mosteller)', cat: 'gen',
      d: 'Para dosificar quimioterapia y algunos fármacos pediátricos.',
      f: [{ k: 'peso', t: 'num', l: 'Peso', u: 'kg' }, { k: 'talla', t: 'num', l: 'Talla', u: 'cm' }],
      r: v => {
        if (!ok(v.peso, v.talla)) return null;
        const s = Math.sqrt(v.peso * v.talla / 3600);
        return { big: (Math.round(s * 100) / 100).toLocaleString('es-MX'), u: 'm²', lvl: 'ok', t: 'Superficie corporal', x: 'SC = √(peso × talla ÷ 3600). Un adulto promedio tiene ≈ 1.7 m².' };
      },
      ref: 'Mosteller RD. N Engl J Med 1987.' }
  ];

  /* ---------- dosis pediátricas ----------
     d: mg/kg por dosis · dd: mg/kg al día (se divide en k tomas) · k: tomas al día (0 = dosis única)
     mx: máximo por dosis (mg) · mxd: máximo al día (mg) · mn: mínimo por dosis · p: [mg, mL, presentación] */
  const PED = window.DOSIS_PED = [
    { n: 'Paracetamol', u: 'fiebre y dolor', via: 'Oral', d: 15, k: 4, f: 'cada 6 horas (puede ser cada 4–6 h)', mx: 1000, mxd: 4000, p: [160, 5, 'suspensión 160 mg/5 mL'], x: 'Gotas de 100 mg/mL: 0.15 mL/kg por dosis. Máximo 75 mg/kg al día. Intoxicación con más de 150 mg/kg en una toma: N-acetilcisteína.' },
    { n: 'Ibuprofeno', u: 'fiebre, dolor e inflamación', via: 'Oral', d: 10, k: 3, f: 'cada 6–8 horas', mx: 400, mxd: 1200, p: [100, 5, 'suspensión 100 mg/5 mL'], x: 'Solo en mayores de 6 meses. Evítalo en deshidratación, varicela y enfermedad renal. Máximo 40 mg/kg al día.' },
    { n: 'Amoxicilina dosis alta', fx: 'Amoxicilina', u: 'otitis media y neumonía', via: 'Oral', dd: 90, k: 2, f: 'cada 12 horas', mx: 2000, mxd: 4000, p: [500, 5, 'suspensión 500 mg/5 mL'], x: 'Otitis media aguda: 10 días en menores de 2 años, 5–7 días en mayores. Neumonía: 5 días.' },
    { n: 'Amoxicilina dosis estándar', fx: 'Amoxicilina', u: 'faringoamigdalitis estreptocócica', via: 'Oral', dd: 50, k: 2, f: 'cada 12 horas por 10 días', mxd: 1000, p: [250, 5, 'suspensión 250 mg/5 mL'], x: 'Máximo 1 g al día en faringitis. Alternativa: penicilina G benzatínica IM dosis única (600,000 U si pesa menos de 27 kg; 1,200,000 U si pesa más).' },
    { n: 'Amoxicilina-clavulanato', fx: 'Amoxicilina', u: 'otitis o sinusitis que no respondió', via: 'Oral', dd: 90, k: 2, f: 'cada 12 horas', mx: 2000, mxd: 4000, p: [600, 5, 'suspensión ES 600 mg/5 mL'], x: 'La dosis se calcula sobre la amoxicilina. Con la suspensión de 400 mg/5 mL se usa 45 mg/kg/día para no dar demasiado clavulanato (diarrea).' },
    { n: 'Azitromicina', u: 'neumonía atípica, tos ferina', via: 'Oral', d: 10, k: 1, f: 'una vez al día; días 2 a 5 la mitad (5 mg/kg)', mx: 500, p: [200, 5, 'suspensión 200 mg/5 mL'], x: 'Esquema de 5 días: 10 mg/kg el día 1 (máx. 500 mg) y 5 mg/kg los días 2 a 5 (máx. 250 mg). Faringitis en alérgicos a penicilina: 12 mg/kg/día por 5 días.' },
    { n: 'Cefalexina', u: 'piel y tejidos blandos, IVU', via: 'Oral', dd: 50, k: 4, f: 'cada 6 horas', mx: 1000, mxd: 4000, p: [250, 5, 'suspensión 250 mg/5 mL'], x: 'Impétigo extenso, celulitis leve, infección urinaria no complicada.' },
    { n: 'Trimetoprim-sulfametoxazol', u: 'infección urinaria', via: 'Oral', dd: 8, k: 2, f: 'cada 12 horas', mx: 160, mxd: 320, p: [40, 5, 'suspensión 40 mg TMP / 200 mg SMX por 5 mL'], x: 'La dosis se calcula sobre el trimetoprim. Contraindicado en menores de 2 meses por riesgo de kernícterus.' },
    { n: 'Metronidazol', u: 'amebiasis intestinal', via: 'Oral', dd: 35, k: 3, f: 'cada 8 horas por 7–10 días', mx: 750, mxd: 2250, p: [250, 5, 'suspensión 250 mg/5 mL'], x: 'Giardiasis: 15 mg/kg/día cada 8 horas por 5–7 días. Efecto antabuse con alcohol y sabor metálico.' },
    { n: 'Ceftriaxona', u: 'neumonía grave, pielonefritis', via: 'IV o IM', dd: 50, k: 1, f: 'cada 24 horas', mx: 2000, mxd: 2000, x: 'Meningitis: 100 mg/kg/día (máximo 4 g). No la uses en neonatos con hiperbilirrubinemia ni junto con calcio IV.' },
    { n: 'Prednisolona', u: 'crisis asmática', via: 'Oral', dd: 1, k: 1, f: 'una vez al día por 3–5 días', mx: 40, mxd: 40, p: [15, 5, 'solución 15 mg/5 mL'], x: 'Rango 1–2 mg/kg/día. Máximo 20 mg en menores de 2 años, 30 mg de 2 a 5 años y 40 mg después.' },
    { n: 'Dexametasona', u: 'crup', via: 'Oral o IM', d: 0.6, k: 0, f: 'dosis única', mx: 16, p: [4, 1, 'ampolleta 4 mg/mL (sirve por vía oral)'], x: 'En crup leve, 0.15 mg/kg también es eficaz. Todo niño con crup recibe dexametasona.' },
    { n: 'Salbutamol nebulizado', u: 'crisis asmática', via: 'Nebulizado', d: 0.15, k: 0, f: 'cada 20 minutos en la primera hora', mn: 2.5, mx: 5, p: [5, 1, 'solución para nebulizar 5 mg/mL'], x: 'Con inhalador y espaciador: 2 a 4 disparos (menores de 20 kg) o 4 a 8 disparos, cada 20 minutos.' },
    { n: 'Ondansetrón', u: 'vómito en gastroenteritis', via: 'IV, IM u oral', d: 0.15, k: 0, f: 'dosis única', mx: 4, p: [2, 1, 'ampolleta 2 mg/mL'], x: 'Solo si el vómito impide la hidratación oral. Alarga el QT.' },
    { n: 'Epinefrina (adrenalina)', u: 'anafilaxia', via: 'IM en la cara lateral del muslo', d: 0.01, k: 0, f: 'repite cada 5–15 minutos si no mejora', mx: 0.5, p: [1, 1, 'ampolleta 1 mg/mL (1:1000)'], x: 'Es el tratamiento de primera línea; los antihistamínicos y esteroides van después. Máximo 0.3 mg en niños prepúberes y 0.5 mg en adolescentes.' },
    { n: 'Naloxona', u: 'intoxicación por opioides', via: 'IV, IM o intranasal', d: 0.1, k: 0, f: 'repite cada 2–3 minutos según respuesta', mx: 2, p: [0.4, 1, 'ampolleta 0.4 mg/mL'], x: 'Dura menos que muchos opioides: vigila que no vuelva la depresión respiratoria.' },
    { n: 'Midazolam', u: 'crisis convulsiva', via: 'IM, intranasal o bucal', d: 0.2, k: 0, f: 'dosis única; puede repetirse una vez a los 5–10 minutos', mx: 10, p: [5, 1, 'ampolleta 5 mg/mL'], x: 'Para crisis de más de 5 minutos. Si sigue después de 2 dosis de benzodiazepina: levetiracetam, fenitoína o valproato IV.' }
  ];
  const fmg = n => n < 1 ? (Math.round(n * 100) / 100).toLocaleString('es-MX') : n < 10 ? f1(n) : f0(n);
  window.CALCS.push({ id: 'dosisped', n: 'Dosis pediátricas por peso', cat: 'ped',
    d: 'Dosis en mg y en mL de los fármacos pediátricos más usados (analgésicos, antibióticos, urgencias).',
    f: [{ k: 'peso', t: 'num', l: 'Peso', u: 'kg' }, { k: 'f', t: 'sel', l: 'Fármaco', o: PED.map((p, i) => [p.n + ' · ' + p.u, i]) }],
    r: v => {
      if (!ok(v.peso) || v.peso <= 0 || v.f == null) return null;
      const p = PED[v.f], w = v.peso, rows = [];
      let dose, day = null, cap = false;
      if (p.dd) { day = p.dd * w; if (p.mxd && day > p.mxd) { day = p.mxd; cap = true; } dose = day / p.k; if (p.mx && dose > p.mx) { dose = p.mx; day = dose * p.k; cap = true; } }
      else { dose = p.d * w; if (p.mx && dose > p.mx) { dose = p.mx; cap = true; } if (p.mn && dose < p.mn) dose = p.mn; if (p.k) { day = dose * p.k; if (p.mxd && day > p.mxd) { day = p.mxd; dose = day / p.k; cap = true; } } }
      rows.push(['Frecuencia', p.f]);
      if (p.p) rows.push(['Volumen por dosis', fmg(dose / p.p[0] * p.p[1]) + ' mL de ' + p.p[2]]);
      rows.push(['Cálculo', p.dd ? p.dd + ' mg/kg/día en ' + p.k + (p.k === 1 ? ' toma' : ' tomas') : p.d + ' mg/kg por dosis']);
      if (day != null && p.k > 1) rows.push(['Total al día', fmg(day) + ' mg']);
      if (cap) rows.push(['Ojo', 'Se limitó a la dosis máxima']);
      return { big: fmg(dose), u: 'mg por dosis', lvl: cap ? 'mid' : 'ok', t: p.n + ' · ' + p.via, x: p.x, rows };
    },
    perla: 'Revisa siempre la presentación que tienes a la mano: el volumen cambia con la concentración. En el examen suelen preguntar paracetamol 10–15 mg/kg/dosis, amoxicilina 80–90 mg/kg/día en otitis y epinefrina 0.01 mg/kg IM en anafilaxia.',
    ref: 'Harriet Lane Handbook; GPC pediátricas de CENETEC; fichas técnicas.' });

  /* ---------- relaciones: temas (t) y fármacos (fx) de cada calculadora ---------- */
  const REL = {
    glasgow: { t: ['parasimpaticomimeticos', 'parasimpaticoliticos', 'opioides', 'ansioliticos'], fx: ['Naloxona', 'Flumazenil', 'Atropina', 'Pralidoxima', 'Fisostigmina'] },
    qsofa: { t: ['penicilinas', 'cefalosporinas', 'simpaticomimeticos'], fx: ['Noradrenalina', 'Adrenalina'] },
    chads: { t: ['anticoagulantes', 'antiarritmicos'], fx: ['Warfarina', 'Amiodarona', 'Digoxina'] },
    hasbled: { t: ['anticoagulantes', 'antiplaquetarios'], fx: ['Warfarina', 'Clopidogrel'] },
    'wells-tvp': { t: ['anticoagulantes'], fx: ['Warfarina'] },
    pam: { t: ['antihipertensivos', 'simpaticomimeticos', 'simpaticoliticos', 'insuficiencia-cardiaca'], fx: ['Noradrenalina', 'Dobutamina', 'Nitroprusiato', 'Labetalol', 'Esmolol'] },
    qtc: { t: ['antiarritmicos', 'interacciones', 'antipsicoticos', 'macrolidos', 'antiemeticos', 'triciclicos'], fx: ['Amiodarona', 'Claritromicina', 'Fluconazol'] },
    'wells-tep': { t: ['anticoagulantes'], fx: ['Warfarina'] },
    perc: { t: ['anticoagulantes'] },
    winter: { t: ['salicilatos-paracetamol', 'antidiabeticos'] },
    aa: { t: ['asma-epoc'] },
    pafi: { t: ['asma-epoc'] },
    curb65: { t: ['penicilinas', 'cefalosporinas', 'macrolidos', 'sulfas-quinolonas'], fx: ['Claritromicina'] },
    centor: { t: ['penicilinas', 'macrolidos'] },
    child: { t: ['farmacocinetica'] },
    meld: { t: ['farmacocinetica'] },
    ranson: { t: ['antiacidos'] },
    ckdepi: { t: ['farmacocinetica', 'antidiabeticos', 'diureticos', 'antihipertensivos'], fx: ['Metformina', 'Digoxina', 'Litio', 'Espironolactona', 'Enalapril'] },
    cockcroft: { t: ['farmacocinetica', 'interacciones', 'tetraciclinas-aminoglucosidos'], fx: ['Digoxina', 'Litio', 'Metformina'] },
    fena: { t: ['diureticos'], fx: ['Furosemida'] },
    anion: { t: ['alcoholes', 'salicilatos-paracetamol', 'antidiabeticos'], fx: ['Metformina'] },
    osm: { t: ['alcoholes', 'diureticos'] },
    nacorr: { t: ['insulinas'] },
    cacorr: { t: ['hueso'] },
    agua: { t: ['diureticos'], fx: ['Litio'] },
    apgar: { t: ['embarazo'] },
    silverman: { t: ['embarazo', 'corticoides'] },
    capurro: { t: ['embarazo'] },
    westley: { t: ['corticoides', 'simpaticomimeticos'], fx: ['Adrenalina'] },
    holliday: { t: ['pediatria-geriatria'] },
    fpp: { t: ['embarazo', 'utero'] },
    bishop: { t: ['utero'] },
    alvarado: { t: ['penicilinas'] },
    parkland: {},
    phq9: { t: ['antidepresivos'] },
    imc: { t: ['antidiabeticos', 'hipolipemiantes'] },
    sc: { t: ['antineoplasicos', 'pediatria-geriatria'] },
    dosisped: { t: ['pediatria-geriatria', 'farmacocinetica', 'penicilinas', 'aine-gota'], fx: ['Paracetamol', 'Metronidazol', 'Naloxona'] }
  };
  window.CALCS.forEach(c => { c.rel = REL[c.id] || {}; });
})();
