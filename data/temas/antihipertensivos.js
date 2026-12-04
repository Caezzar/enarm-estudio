/* Tema: Antihipertensivos.
   Fuentes: PRONAM Hipertensión Arterial Sistémica (Consejo de Salubridad General, DOF 2025);
   NOM-030-SSA2-2009; GPC IMSS-076-21; Katzung, Farmacología básica y clínica.
   Bloques de teoría: {p}, {ul}, {ol}, {tabla:{cab,filas}}, {fig, pie}, {ojo}, {mnemo}. **texto** = negritas. */
window.TEMAS = window.TEMAS || {};
window.TEMAS.antihipertensivos = {
  id: 'antihipertensivos', modulo: 'm4', nombre: 'Antihipertensivos', color: '#e8435a',
  intro: 'Desde cómo se regula la presión hasta el algoritmo mexicano vigente. Al terminar podrás nombrar cada familia con sus fármacos, mecanismo, efectos adversos y cuándo usarla.',
  mapa: { centro: 'Antihipertensivos', sub: 'PA = gasto cardiaco × resistencia vascular periférica', ramas: [
    { t: 'Bloquean el SRAA', s: 'riñón y vasos', c: '#7048e8', hijos: ['**IECA** (-pril): tos, angioedema, ↑K⁺', '**ARA II** (-sartán): casi sin tos', '**Aliskireno**: inhibe la renina', 'Nunca en embarazo ni combinados'] },
    { t: 'Vasodilatan', s: 'arteriolas', c: '#1c7ed6', hijos: ['**Calcioantagonistas DHP** (-dipino): edema maleolar', '**Bloqueadores α1** (-zosina): síncope con la 1.ª dosis', '**Hidralazina**: lupus inducido', '**Minoxidil**: hirsutismo'] },
    { t: 'Quitan volumen', s: 'diuréticos', c: '#2f9e44', hijos: ['**Tiazidas**: 1.ª línea; ↓K⁺, ↑glucosa, ↑ácido úrico, ↑Ca²⁺', '**De asa**: solo con congestión o ERC avanzada', '**Espironolactona**: HTA resistente; ginecomastia'] },
    { t: 'Frenan el corazón', s: 'gasto cardiaco', c: '#e03131', hijos: ['**β-bloqueadores** (-olol): cardiopatía isquémica, IC, FA, embarazo', '**Verapamilo y diltiazem**: bradicardia, estreñimiento'] },
    { t: 'Acción central', s: 'agonistas α2', c: '#f76707', hijos: ['**Alfametildopa**: embarazo, 2.ª línea; Coombs positivo', '**Clonidina**: rebote al suspender'] }
  ] },
  fuentes: [
    'PRONAM Hipertensión Arterial Sistémica, Consejo de Salubridad General (DOF, 2025)',
    'NOM-030-SSA2-2009, prevención, detección, diagnóstico, tratamiento y control de la HAS',
    'GPC IMSS-076-21, HTA en el primer nivel de atención (actualización 2021)',
    'Katzung, Farmacología básica y clínica, cap. 11'
  ],
  secciones: [
    { id: 'bases', titulo: 'De qué depende la presión arterial',
      esencial: 'PA = gasto cardiaco × resistencia vascular periférica. Cada familia de antihipertensivos baja uno de esos dos factores actuando en el corazón, los vasos, el riñón o el sistema renina-angiotensina-aldosterona.',
      bloques: [
        { p: 'La presión arterial sube si el corazón bombea más sangre (**gasto cardiaco** = frecuencia × volumen latido) o si las arteriolas se cierran (**resistencia vascular periférica**). El cuerpo la regula con tres sistemas: el **simpático** (reacción en segundos), el **sistema renina-angiotensina-aldosterona** (SRAA, minutos a horas) y el **riñón**, que controla el volumen de sangre (días).' },
        { fig: 'palancas', pie: 'Las cuatro "palancas" de la presión y las familias que actúan en cada una.' },
        { tabla: { cab: ['Dónde actúa', 'Qué hace', 'Familias'], filas: [
          ['Corazón', 'Baja frecuencia y contractilidad', 'β-bloqueadores, calcioantagonistas no dihidropiridínicos'],
          ['Arteriolas', 'Vasodilatan', 'Calcioantagonistas dihidropiridínicos, bloqueadores α1, hidralazina, minoxidil'],
          ['Riñón', 'Eliminan sodio y agua', 'Diuréticos (tiazidas, de asa, ahorradores de potasio)'],
          ['SRAA', 'Bloquean la angiotensina II o la aldosterona', 'IECA, ARA II, aliskireno, antagonistas de aldosterona'],
          ['Sistema nervioso central', 'Bajan la salida simpática', 'Alfametildopa, clonidina']
        ] } },
        { ojo: 'Para el ENARM, aprende cada familia con cinco datos: sufijo o ejemplos, mecanismo, efectos adversos, contraindicaciones y cuándo es de elección.' }
      ] },
    { id: 'diagnostico', titulo: 'Clasificación, metas y cuándo tratar',
      esencial: 'Hipertensión: PA confirmada de 140/90 mmHg o más. Meta general según el PRONAM 2025: menos de 130/80 mmHg.',
      bloques: [
        { p: 'El diagnóstico se confirma con mediciones fuera del consultorio (monitoreo en casa o MAPA) o al menos con una segunda visita. La NOM-030-SSA2-2009 clasifica así:' },
        { fig: 'clasificacion', pie: 'Clasificación de la NOM-030-SSA2-2009. La hipertensión sistólica aislada es PAS de 140 o más con PAD menor de 90.' },
        { tabla: { cab: ['Grupo', 'Meta de PA (PRONAM 2025)'], filas: [
          ['Población general, jóvenes, diabetes, ERC', 'Menos de 130/80 mmHg'],
          ['Embarazo', 'Menos de 140/80–90 mmHg'],
          ['Adultos mayores sin fragilidad', 'PAS 130–139 y PAD no menor de 80'],
          ['Frágiles o con dependencia severa', 'PAS 140 y PAD 80'],
          ['Mayores de 85 años o frágiles', 'Iniciar tratamiento solo si la PA es mayor de 140/90']
        ] } },
        { ul: [
          'Urgencia hipertensiva: PA de 180/110 o más **sin** daño agudo a órgano blanco.',
          'Emergencia hipertensiva: PA de 180/110 o más **con** daño agudo a órgano blanco (cerebro, corazón, riñón, retina).',
          'En menores de 40 años hay que buscar causas secundarias (renales, endocrinas, apnea del sueño, drogas).'
        ] },
        { ojo: 'Todo paciente hipertenso recibe medidas no farmacológicas: sal de 2 a 5 g/día, bajar 5 a 10% de peso, nada de alcohol, refrescos ni bebidas energéticas, no fumar y 30 minutos de actividad física al día.' }
      ] },
    { id: 'sraa', titulo: 'El sistema renina-angiotensina-aldosterona',
      esencial: 'La renina convierte angiotensinógeno en angiotensina I; la ECA la convierte en angiotensina II, que contrae los vasos y libera aldosterona. La misma ECA destruye bradicinina.',
      bloques: [
        { p: 'Cuando baja la perfusión renal o hay estímulo simpático (β1), las células yuxtaglomerulares liberan **renina**. La renina corta el angiotensinógeno (hecho en el hígado) y forma **angiotensina I**. La **enzima convertidora de angiotensina (ECA)**, abundante en el endotelio pulmonar, la transforma en **angiotensina II**.' },
        { fig: 'sraa', pie: 'Cascada del SRAA y punto exacto donde actúa cada fármaco.' },
        { p: 'La angiotensina II actúa sobre el **receptor AT1**: contrae arteriolas, estimula la secreción de **aldosterona** (retiene sodio y agua y pierde potasio), libera ADH, da sed y favorece la hipertrofia y fibrosis del corazón y los vasos.' },
        { p: 'Dato clave: la ECA también se llama **cininasa II** porque degrada la **bradicinina**, un vasodilatador. Si se bloquea la ECA, la bradicinina se acumula. Eso explica la tos y el angioedema de los IECA.' }
      ] },
    { id: 'ieca', titulo: 'IECA: inhibidores de la enzima convertidora de angiotensina',
      esencial: 'Sufijo -pril. Bajan la angiotensina II y la aldosterona y suben la bradicinina. Efectos clave: tos seca, angioedema, hiperpotasemia y teratogenicidad.',
      bloques: [
        { ficha: { t: 'IECA', sub: 'Sufijo -pril · enalapril, captopril, lisinopril, ramipril', ic: 'pastilla', c: '#7048e8', org: ['rinon', 'vaso'], filas: [['Mecanismo', 'Inhiben la ECA: ↓ angiotensina II y aldosterona, ↑ bradicinina'], ['Cuándo usarlos', 'HTA (1.ª línea en dupla), diabetes con albuminuria, ERC, IC con FEVI reducida, posinfarto'], ['Efectos adversos', 'Tos seca, angioedema, hiperpotasemia, hipotensión de 1.ª dosis, lesión renal aguda'], ['Contraindicaciones', 'Embarazo, angioedema previo, estenosis bilateral de arterias renales, K⁺ mayor de 5.5']] } },
        { tabla: { cab: ['Los 10 IECA', 'Dosis orientativa en adulto', 'Dato que preguntan'], filas: [
          ['Captopril', '25–50 mg cada 8–12 h', 'No es profármaco; grupo sulfhidrilo; acción corta'],
          ['Enalapril', '5–40 mg/día en 1–2 tomas', 'Profármaco (enalaprilato); el más usado en México'],
          ['Lisinopril', '10–40 mg/día', 'No es profármaco; eliminación renal sin metabolismo'],
          ['Ramipril', '2.5–10 mg/día', 'Evidencia en prevención cardiovascular (HOPE)'],
          ['Perindopril', '4–8 mg/día', 'Profármaco'],
          ['Quinapril', '10–80 mg/día', 'Profármaco'],
          ['Benazepril', '10–40 mg/día', 'Profármaco'],
          ['Fosinopril', '10–40 mg/día', 'Eliminación hepática y renal (útil en ERC)'],
          ['Trandolapril', '1–4 mg/día', 'Vida media larga'],
          ['Moexipril', '7.5–30 mg/día', 'Profármaco']
        ] } },
        { mnemo: 'Los que NO son profármacos: "Captopril y Lisinopril llegan listos" (C y L). Todos los demás se activan en el hígado.' },
        { p: '**Mecanismo:** inhiben la ECA. Resultado: menos angiotensina II (vasodilatación), menos aldosterona (natriuresis, retienen potasio) y más bradicinina (más vasodilatación, pero también tos). En el riñón dilatan la **arteriola eferente**: baja la presión intraglomerular y la proteinuria. Por eso protegen el riñón a largo plazo, aunque al inicio la creatinina suba un poco.' },
        { ul: [
          '**Tos seca** (5 a 20%): por bradicinina y sustancia P. Es efecto de clase; se cambia a ARA II.',
          '**Angioedema** (0.1 a 0.7%): puede aparecer meses o años después; es más frecuente en afrodescendientes y puede ser mortal.',
          '**Hiperpotasemia**: por menos aldosterona; vigilar con ERC, ahorradores de potasio o AINE.',
          '**Hipotensión de primera dosis**: sobre todo con depleción de volumen o diuréticos.',
          '**Lesión renal aguda** con estenosis bilateral de arterias renales (o monorreno).',
          '**Teratogenicidad**: disgenesia renal, oligohidramnios, hipoplasia pulmonar y de la bóveda craneal.',
          'Propios del captopril (grupo sulfhidrilo): disgeusia, exantema, neutropenia y proteinuria.'
        ] },
        { ojo: 'Al iniciar un IECA o un ARA II se tolera una subida de creatinina de hasta 30%. Si sube más, suspéndelo y piensa en estenosis bilateral de arterias renales.' },
        { tabla: { cab: ['Contraindicaciones', 'Indicaciones preferentes'], filas: [
          ['Embarazo', 'Diabetes, sobre todo con albuminuria'],
          ['Angioedema previo', 'ERC con proteinuria'],
          ['Estenosis bilateral de arterias renales', 'Insuficiencia cardiaca con FEVI reducida'],
          ['Hiperpotasemia (K mayor de 5.5)', 'Después de un infarto; EVC'],
          ['Combinarlo con ARA II o aliskireno', 'Prevención cardiovascular en alto riesgo']
        ] } }
      ] },
    { id: 'ara', titulo: 'ARA II, ARNI y aliskireno',
      esencial: 'Sufijo -sartán. Bloquean el receptor AT1 sin tocar la bradicinina: mismos beneficios y riesgos que los IECA, pero casi sin tos. Nunca se combinan con un IECA.',
      bloques: [
        { ficha: { t: 'ARA II', sub: 'Sufijo -sartán · losartán, valsartán, telmisartán', ic: 'pastilla', c: '#7048e8', org: ['rinon', 'vaso'], filas: [['Mecanismo', 'Bloquean el receptor AT1 de la angiotensina II; no tocan la bradicinina'], ['Cuándo usarlos', 'Las mismas indicaciones que los IECA, sobre todo si el IECA dio tos'], ['Efectos adversos', 'Hiperpotasemia, lesión renal aguda, hipotensión; tos y angioedema muy raros'], ['Contraindicaciones', 'Embarazo, estenosis bilateral de arterias renales, combinarlos con IECA o aliskireno']] } },
        { tabla: { cab: ['Los 8 ARA II', 'Dosis orientativa', 'Dato que preguntan'], filas: [
          ['Losartán', '50–100 mg/día', 'Único uricosúrico (baja el ácido úrico); profármaco'],
          ['Valsartán', '80–320 mg/día', 'Se combina con sacubitrilo (ARNI)'],
          ['Irbesartán', '150–300 mg/día', 'Evidencia en nefropatía diabética'],
          ['Candesartán', '8–32 mg/día', 'Evidencia en insuficiencia cardiaca'],
          ['Telmisartán', '40–80 mg/día', 'Vida media más larga (unas 24 h)'],
          ['Olmesartán', '20–40 mg/día', 'Enteropatía tipo esprúe (rara)'],
          ['Eprosartán', '400–800 mg/día', 'Poco usado'],
          ['Azilsartán', '40–80 mg/día', 'El más potente']
        ] } },
        { p: '**Mecanismo:** antagonizan el receptor AT1. La angiotensina II que sigue circulando estimula los receptores AT2 (vasodilatación). Como la ECA sigue funcionando, la bradicinina no se acumula: la tos es rara y el angioedema mucho menos frecuente.' },
        { p: '**Efectos adversos:** los mismos que los IECA excepto la tos: hiperpotasemia, lesión renal aguda con estenosis bilateral, hipotensión y teratogenicidad.' },
        { ul: [
          '**ARNI (sacubitrilo/valsartán):** el sacubitrilo inhibe la neprilisina y aumenta los péptidos natriuréticos. Indicación: insuficiencia cardiaca con FEVI reducida. Hay que suspender el IECA 36 h antes por riesgo de angioedema.',
          '**Aliskireno:** inhibidor directo de la renina. Poco usado; contraindicado combinarlo con IECA o ARA II en diabetes o ERC.'
        ] },
        { ojo: 'Doble bloqueo prohibido: IECA + ARA II (o cualquiera de los dos + aliskireno) no da más protección y sí más hiperpotasemia y lesión renal.' }
      ] },
    { id: 'caa', titulo: 'Calcioantagonistas',
      esencial: 'Bloquean canales de calcio tipo L. Dihidropiridínicos (-dipino) dilatan arteriolas y causan edema maleolar; no dihidropiridínicos (verapamilo, diltiazem) frenan el corazón.',
      bloques: [
        { ficha: { t: 'Calcioantagonistas', sub: 'DHP (-dipino): amlodipino, nifedipino · No DHP: verapamilo, diltiazem', ic: 'vaso', c: '#1c7ed6', org: ['vaso', 'corazon'], filas: [['Mecanismo', 'Bloquean canales de calcio tipo L: los DHP dilatan arteriolas; los no DHP frenan el corazón'], ['Cuándo usarlos', 'HTA 1.ª línea (DHP), adultos mayores, angina; no DHP para control de frecuencia en FA'], ['Efectos adversos', 'DHP: edema maleolar, cefalea, rubor, taquicardia refleja. No DHP: bradicardia, bloqueo AV, estreñimiento'], ['Contraindicaciones', 'No DHP: IC con FEVI reducida, bloqueo AV, junto con β-bloqueador. Nifedipino de acción rápida en crisis']] } },
        { tabla: { cab: ['', 'Dihidropiridínicos (DHP)', 'No dihidropiridínicos'], filas: [
          ['Ejemplos', 'Amlodipino, nifedipino, felodipino, nicardipino, nimodipino, lercanidipino', 'Verapamilo (fenilalquilamina), diltiazem (benzotiazepina)'],
          ['Actúan sobre todo en', 'Músculo liso arteriolar', 'Corazón: nodo SA, nodo AV, miocardio'],
          ['Frecuencia cardiaca', 'Sube (taquicardia refleja)', 'Baja'],
          ['Efectos típicos', 'Edema maleolar, cefalea, rubor, hiperplasia gingival', 'Bradicardia, bloqueo AV, estreñimiento (verapamilo)'],
          ['Usos', 'HTA de primera línea, angina, Raynaud; nimodipino en hemorragia subaracnoidea', 'Control de frecuencia en FA, angina, taquicardia supraventricular'],
          ['Evitar en', 'Nifedipino de liberación inmediata en crisis', 'IC con FEVI reducida, bloqueo AV, junto con β-bloqueador']
        ] } },
        { p: '**Dosis orientativas:** amlodipino 5–10 mg/día (vida media de 30 a 50 h, una toma); nifedipino de liberación prolongada 30–90 mg/día; felodipino 5–10 mg/día; verapamilo 120–360 mg/día; diltiazem 120–360 mg/día.' },
        { p: 'El **edema maleolar** de los DHP no se debe a retención de sodio. La arteriola precapilar se dilata y la vénula no, así que sube la presión capilar y el líquido sale al intersticio. Por eso **no mejora con diuréticos**, y sí al bajar la dosis o al agregar un IECA o ARA II, que dilatan también el lado venoso.' },
        { ojo: 'El nifedipino sublingual o de liberación inmediata para "bajar la presión rápido" está proscrito: la caída brusca y la taquicardia refleja pueden causar infarto o EVC. En la urgencia hipertensiva, el PRONAM indica amlodipino oral de 5 a 10 mg.' }
      ] },
    { id: 'diureticos', titulo: 'Diuréticos en hipertensión',
      esencial: 'Tiazidas y tipo tiazida (clortalidona, indapamida) son primera línea: inhiben el cotransportador Na-Cl del túbulo distal. Efectos metabólicos: hipopotasemia, hiponatremia, hiperglucemia, hiperuricemia, hiperlipidemia e hipercalcemia.',
      bloques: [
        { ficha: { t: 'Tiazidas y tipo tiazida', sub: 'Hidroclorotiazida, clortalidona, indapamida', ic: 'rinon', c: '#2f9e44', org: ['rinon'], filas: [['Mecanismo', 'Inhiben el cotransportador Na-Cl del túbulo contorneado distal'], ['Cuándo usarlas', 'HTA en combinación, litiasis por hipercalciuria, diabetes insípida nefrogénica'], ['Efectos adversos', '↓K⁺, ↓Na⁺, ↓Mg²⁺, ↑glucosa, ↑lípidos, ↑ácido úrico, ↑Ca²⁺'], ['Contraindicaciones', 'Gota; evitarlas en síndrome metabólico; pierden efecto con TFG menor de 30']] } },
        { fig: 'nefrona', pie: 'Sitio de acción de cada diurético a lo largo de la nefrona.' },
        { tabla: { cab: ['Grupo', 'Ejemplos y dosis', 'Sitio y mecanismo', 'Uso en HTA'], filas: [
          ['Tiazídicos', 'Hidroclorotiazida 12.5–25 mg/día', 'Túbulo contorneado distal: inhibe el cotransportador Na-Cl (NCC)', 'Primera línea, en combinación'],
          ['Tipo tiazida', 'Clortalidona 12.5–25 mg/día; indapamida 1.25–2.5 mg/día', 'Igual que las tiazidas; acción más larga', 'Preferidos por mejor evidencia en desenlaces'],
          ['De asa', 'Furosemida, bumetanida, torasemida', 'Asa ascendente gruesa: inhibe el cotransportador Na-K-2Cl (NKCC2)', 'Solo con congestión, IC o ERC avanzada'],
          ['Antagonistas de aldosterona', 'Espironolactona 25–50 mg/día; eplerenona', 'Túbulo colector: bloquean el receptor mineralocorticoide', 'HTA resistente, hiperaldosteronismo, IC'],
          ['Bloqueadores de ENaC', 'Amilorida, triamtereno', 'Túbulo colector: bloquean el canal de sodio', 'Asociados para evitar hipopotasemia']
        ] } },
        { mnemo: 'Tiazidas = "hiper-GLUC": hiper**G**lucemia, hiper**L**ipidemia, hiper**U**ricemia, hiper**C**alcemia. Y "todo lo demás hipo": hipopotasemia, hiponatremia, hipomagnesemia (con alcalosis metabólica).' },
        { ul: [
          'La **hipercalcemia** es una ventaja: se usan en litiasis cálcica por hipercalciuria y ayudan en la osteoporosis. Los diuréticos de asa hacen lo contrario (hipocalcemia).',
          'Las tiazidas pierden eficacia con TFG menor de 30 mL/min (la clortalidona conserva algo de efecto).',
          'La **hiperuricemia** puede desencadenar gota: evitarlas en pacientes con gota.',
          'El PRONAM recomienda evitarlas en obesidad, diabetes y síndrome metabólico por sus efectos metabólicos; ahí se prefiere IECA/ARA + calcioantagonista.',
          'Las tiazidas también tratan la diabetes insípida nefrogénica (por ejemplo, la causada por litio).',
          'Espironolactona: hiperpotasemia, ginecomastia, disminución de libido e irregularidad menstrual (es antiandrogénica). La eplerenona casi no causa ginecomastia.'
        ] },
        { ojo: 'Hipertensión resistente: PA fuera de meta con 3 fármacos a dosis plenas, uno de ellos diurético. Se agrega espironolactona y se refiere al especialista, después de descartar mala adherencia y causas secundarias como el hiperaldosteronismo primario.' }
      ] },
    { id: 'bb', titulo: 'β-bloqueadores',
      esencial: 'Sufijo -olol. Ya no son primera línea en la HTA sin complicaciones; se eligen cuando además hay cardiopatía isquémica, insuficiencia cardiaca, FA o embarazo. El PRONAM pide evitarlos en adultos mayores.',
      bloques: [
        { ficha: { t: 'β-bloqueadores', sub: 'Sufijo -olol · metoprolol, bisoprolol, carvedilol, propranolol', ic: 'corazon', c: '#e03131', org: ['corazon', 'pulmon'], filas: [['Mecanismo', 'Bloquean β1 (± β2): ↓ frecuencia, contractilidad y renina'], ['Cuándo usarlos', 'Cardiopatía isquémica, IC con FEVI reducida, FA, embarazo (metoprolol, labetalol)'], ['Efectos adversos', 'Bradicardia, broncoespasmo, fatiga, disfunción eréctil, ocultan la hipoglucemia, rebote'], ['Contraindicaciones', 'Asma, bloqueo AV de 2.º o 3.er grado, cocaína, feocromocitoma sin bloqueo α']] } },
        { tabla: { cab: ['Grupo', 'Fármacos', 'Nota'], filas: [
          ['Cardioselectivos (β1)', 'Atenolol, bisoprolol, metoprolol, nebivolol, esmolol', 'Preferibles en asma o EPOC; esmolol IV de acción ultracorta'],
          ['No selectivos (β1 + β2)', 'Propranolol, nadolol, timolol', 'Contraindicados en asma; propranolol en hipertensión portal, temblor, migraña, hipertiroidismo'],
          ['Con bloqueo α1', 'Carvedilol, labetalol', 'Vasodilatan; labetalol en embarazo y emergencias; carvedilol en IC'],
          ['Vasodilatador (óxido nítrico)', 'Nebivolol', 'β1 muy selectivo']
        ] } },
        { mnemo: 'De la A a la M, cardioselectivos (atenolol, bisoprolol, esmolol, metoprolol). De la N a la Z, no selectivos (nadolol, propranolol, timolol), con nebivolol como excepción. Los que tienen "doble letra" en medio bloquean también α: car-VE-dilol y la-BE-talol.' },
        { p: '**Dosis orientativas:** metoprolol tartrato 50–100 mg cada 12 h (succinato 25–200 mg/día); bisoprolol 2.5–10 mg/día; carvedilol 6.25–25 mg cada 12 h; atenolol 25–100 mg/día; labetalol oral 100–400 mg cada 12 h.' },
        { ul: [
          '**Efectos adversos:** bradicardia, bloqueo AV, broncoespasmo, fatiga, disfunción eréctil, depresión, frialdad distal, aumento de triglicéridos.',
          '**Enmascaran la hipoglucemia** (temblor, palpitaciones), pero no la diaforesis.',
          '**Rebote** si se suspenden de golpe: taquicardia, angina o infarto. Se retiran de forma gradual.',
          '**Contraindicaciones:** asma (sobre todo no selectivos), bloqueo AV de 2.º o 3.er grado, bradicardia sintomática, choque cardiogénico, intoxicación por cocaína, feocromocitoma sin bloqueo α previo.',
          'En **IC con FEVI reducida** solo tres reducen la mortalidad: carvedilol, bisoprolol y metoprolol succinato.'
        ] },
        { ojo: 'Embarazo (PRONAM 2025): metoprolol, bisoprolol o labetalol son primera línea. No atenolol, porque se asocia a restricción del crecimiento fetal.' }
      ] },
    { id: 'otros', titulo: 'Otros: acción central, bloqueadores α1 y vasodilatadores',
      esencial: 'Alfametildopa (embarazo, 2.ª línea; anemia hemolítica Coombs positiva), clonidina (rebote al suspender), prazosina y doxazosina (hipotensión de primera dosis), hidralazina (lupus inducido) y minoxidil (hirsutismo).',
      bloques: [
        { tabla: { cab: ['Fármaco', 'Mecanismo', 'Efectos que preguntan', 'Uso'], filas: [
          ['Alfametildopa', 'Agonista α2 central (falso neurotransmisor)', 'Sedación, anemia hemolítica con Coombs positivo, hepatitis, hiperprolactinemia', 'Embarazo, 2.ª línea (250–500 mg cada 8–12 h)'],
          ['Clonidina', 'Agonista α2 central', 'Hipertensión de rebote al suspender, sedación, boca seca', 'HTA resistente, abstinencia de opioides, TDAH'],
          ['Prazosina, doxazosina, terazosina', 'Bloqueo α1 periférico', 'Síncope e hipotensión ortostática con la primera dosis', 'HTA con hiperplasia prostática; evitar en adultos mayores'],
          ['Hidralazina', 'Vasodilatador arteriolar directo', 'Taquicardia refleja, retención de líquidos, lupus inducido (acetiladores lentos)', 'Crisis en embarazo (IV); IC con nitratos en afrodescendientes'],
          ['Minoxidil', 'Abre canales de potasio en la arteriola', 'Hirsutismo, derrame pericárdico, retención hídrica', 'HTA grave refractaria; alopecia (tópico)'],
          ['Nitroprusiato', 'Libera óxido nítrico (arterial y venoso)', 'Intoxicación por cianuro en infusión prolongada', 'Emergencias, IV en terapia intensiva']
        ] } },
        { p: 'Los vasodilatadores directos causan **taquicardia refleja** y **retención de sodio**. Por eso se combinan con un β-bloqueador y un diurético.' }
      ] },
    { id: 'algoritmo', titulo: 'Algoritmo de tratamiento PRONAM 2025',
      esencial: 'Se inicia con terapia dual a dosis bajas (IECA o ARA II + calcioantagonista, o IECA o ARA II + diurético tipo tiazida), de preferencia en una sola tableta. Si a 1 mes no hay meta, se suben a dosis máxima tolerada; si sigue sin meta, se refiere.',
      bloques: [
        { fig: 'algoritmo', pie: 'Algoritmo de tratamiento para el primer nivel, simplificado del PRONAM Hipertensión Arterial Sistémica (2025).' },
        { ul: [
          'La **monoterapia debe evitarse**: la terapia dual controla mejor con menos efectos de las dosis altas.',
          'Excepciones en las que se considera monoterapia: fragilidad moderada o severa, hipotensión ortostática y mayores de 85 años.',
          'Si el riesgo cardiovascular es alto, se agrega estatina y se valora ácido acetilsalicílico.',
          'Se revisa la adherencia en cada cita y se prefieren combinaciones fijas.',
          'Seguimiento trimestral una vez controlado.'
        ] },
        { tabla: { cab: ['Situación (PRONAM 2025)', 'Combinación preferida'], filas: [
          ['Obesidad, diabetes, síndrome metabólico', 'IECA/ARA + calcioantagonista; si no basta, IECA/ARA + diurético. Evitar tiazidas por efectos metabólicos'],
          ['Cardiopatía isquémica crónica', 'IECA/ARA + β-bloqueador o calcioantagonista; luego calcioantagonista no DHP'],
          ['Insuficiencia cardiaca crónica', 'IECA o ARNI + calcioantagonista DHP (amlodipino), con las mismas metas; nunca verapamilo ni diltiazem con FEVI reducida'],
          ['Fibrilación auricular', 'IECA/ARA + β-bloqueador o calcioantagonista no DHP'],
          ['EVC previo', 'IECA/ARA + calcioantagonista; si no basta, + diurético'],
          ['Enfermedad renal crónica', 'IECA/ARA + calcioantagonista; si no basta, + diurético'],
          ['Adultos mayores', 'Calcioantagonista DHP o IECA/ARA; 2.ª línea diurético a dosis bajas; evitar β-bloqueadores y bloqueadores α'],
          ['Embarazo', '1.ª: β-bloqueador (metoprolol, bisoprolol, labetalol) o calcioantagonista (nifedipino, felodipino, amlodipino); 2.ª: alfametildopa. Nunca IECA ni ARA. Referir a 2.º o 3.er nivel'],
          ['HTA resistente', 'Agregar espironolactona y referir']
        ] } }
      ] },
    { id: 'crisis', titulo: 'Urgencia y emergencia hipertensiva',
      esencial: 'Urgencia (sin daño agudo): fármaco oral y bajar en 24 a 48 h. Emergencia (con daño agudo): fármaco IV, bajar 25% en 1 a 2 h y referir de inmediato.',
      bloques: [
        { tabla: { cab: ['', 'Urgencia', 'Emergencia'], filas: [
          ['PA', '180/110 o más', '180/110 o más'],
          ['Daño agudo a órgano blanco', 'No', 'Sí: encefalopatía, EVC, síndrome coronario, edema pulmonar, disección aórtica, lesión renal aguda, retinopatía, eclampsia'],
          ['Objetivo', 'Bajar de forma controlada en 24–48 h', 'Bajar 25% en 1–2 h, sin hipoperfusión'],
          ['Vía', 'Oral (amlodipino 5–10 mg según PRONAM)', 'Intravenosa'],
          ['Dónde', 'Referir a 2.º o 3.er nivel', 'Referencia inmediata']
        ] } },
        { tabla: { cab: ['Emergencia', 'Fármaco IV preferido'], filas: [
          ['Disección aórtica', 'Esmolol o labetalol primero (FC menor de 60), luego vasodilatador; meta PAS menor de 120 y FC menor de 60 en la primera hora'],
          ['Edema agudo de pulmón', 'Nitroglicerina o nitroprusiato + diurético de asa'],
          ['Síndrome coronario agudo', 'Nitroglicerina; β-bloqueador si no hay IC'],
          ['Preeclampsia grave o eclampsia', 'Labetalol IV, hidralazina IV o nifedipino oral + sulfato de magnesio'],
          ['Feocromocitoma o cocaína', 'Fentolamina o benzodiacepinas; nunca β-bloqueador solo'],
          ['Encefalopatía hipertensiva', 'Labetalol, nicardipino o nitroprusiato']
        ] } },
        { ojo: 'Excepciones a "bajar 25%": en la disección aórtica se baja rápido; en el EVC isquémico se tolera PA alta (hasta 220/120, o 185/110 si se va a trombolizar).' }
      ] },
    { id: 'comparativa', titulo: 'Repaso visual: efectos metabólicos por familia',
      esencial: 'Si un caso clínico menciona potasio, ácido úrico, glucosa o tos, esta tabla te dice qué fármaco lo causó.',
      bloques: [
        { fig: 'efectos', pie: 'Efecto de cada familia sobre los parámetros que más se preguntan.' },
        { tabla: { cab: ['Si el caso dice…', 'Piensa en…'], filas: [
          ['Tos seca', 'IECA'],
          ['Angioedema', 'IECA (y menos frecuente ARA II o ARNI)'],
          ['Edema de tobillos', 'Calcioantagonista DHP'],
          ['Estreñimiento', 'Verapamilo'],
          ['Ataque de gota', 'Tiazida o diurético de asa'],
          ['Ginecomastia', 'Espironolactona'],
          ['Bradicardia o bloqueo AV', 'β-bloqueador, verapamilo, diltiazem'],
          ['Hipertensión de rebote', 'Clonidina (y β-bloqueadores)'],
          ['Anemia hemolítica con Coombs positivo', 'Alfametildopa'],
          ['Lupus inducido', 'Hidralazina'],
          ['Hirsutismo', 'Minoxidil'],
          ['Síncope con la primera dosis', 'Prazosina u otro bloqueador α1'],
          ['Creatinina se dispara al iniciar', 'IECA o ARA II con estenosis bilateral de arterias renales']
        ] } }
      ] }
  ],

  /* Flashcards: f = frente, b = respuesta (texto o lista) */
  tarjetas: [
    { id: 'hta-t1', s: 'bases', f: '¿De qué dos factores depende la presión arterial?', b: 'Gasto cardiaco × resistencia vascular periférica.' },
    { id: 'hta-t2', s: 'diagnostico', f: 'Clasificación de la PA según la NOM-030', b: ['Óptima: menos de 120/80', 'Normal: 120–129 / 80–84', 'Normal alta (fronteriza): 130–139 / 85–89', 'HAS grado 1: 140–159 / 90–99', 'HAS grado 2: 160–179 / 100–109', 'HAS grado 3: 180 o más / 110 o más'] },
    { id: 'hta-t3', s: 'diagnostico', f: 'Meta de PA general según el PRONAM 2025', b: 'Menos de 130/80 mmHg (también en jóvenes, diabetes y ERC).' },
    { id: 'hta-t4', s: 'diagnostico', f: 'Meta de PA en embarazo y en adultos mayores (PRONAM)', b: ['Embarazo: menos de 140/80–90', 'Adulto mayor sin fragilidad: PAS 130–139 y PAD no menor de 80', 'Frágil o con dependencia severa: PAS 140, PAD 80'] },
    { id: 'hta-t5', s: 'diagnostico', f: 'Diferencia entre urgencia y emergencia hipertensiva', b: 'Ambas con PA de 180/110 o más. La emergencia tiene daño agudo a órgano blanco (cerebro, corazón, riñón, retina); la urgencia no.' },
    { id: 'hta-t6', s: 'sraa', f: 'Pasos del SRAA, de angiotensinógeno a aldosterona', b: ['Angiotensinógeno (hígado)', 'Renina (riñón) → angiotensina I', 'ECA (pulmón) → angiotensina II', 'Receptor AT1 → vasoconstricción, aldosterona, ADH, sed'] },
    { id: 'hta-t7', s: 'sraa', f: '¿Qué otra sustancia degrada la ECA y qué pasa si se bloquea?', b: 'Degrada la bradicinina (es la cininasa II). Con IECA se acumula: vasodilatación, tos y angioedema.' },
    { id: 'hta-t8', s: 'ieca', f: 'Menciona los 10 IECA', b: ['Captopril', 'Enalapril', 'Lisinopril', 'Ramipril', 'Perindopril', 'Quinapril', 'Benazepril', 'Fosinopril', 'Trandolapril', 'Moexipril'] },
    { id: 'hta-t9', s: 'ieca', f: 'Mecanismo de los IECA', b: 'Inhiben la ECA: bajan la angiotensina II y la aldosterona, suben la bradicinina y dilatan la arteriola eferente (baja la proteinuria).' },
    { id: 'hta-t10', s: 'ieca', f: '¿Qué IECA NO son profármacos?', b: 'Captopril y lisinopril. Los demás se activan en el hígado (enalapril → enalaprilato).' },
    { id: 'hta-t11', s: 'ieca', f: 'Efectos adversos de los IECA', b: ['Tos seca (bradicinina)', 'Angioedema', 'Hiperpotasemia', 'Hipotensión de primera dosis', 'Lesión renal aguda con estenosis bilateral de arterias renales', 'Teratogenicidad'] },
    { id: 'hta-t12', s: 'ieca', f: 'Efectos propios del captopril y por qué', b: 'Tiene un grupo sulfhidrilo: disgeusia, exantema, neutropenia y proteinuria. Además dura poco (cada 8–12 h).' },
    { id: 'hta-t13', s: 'ieca', f: 'Contraindicaciones de los IECA', b: ['Embarazo', 'Angioedema previo', 'Estenosis bilateral de arterias renales o monorreno', 'Hiperpotasemia', 'Combinación con ARA II o aliskireno'] },
    { id: 'hta-t14', s: 'ieca', f: '¿Cuánto puede subir la creatinina al iniciar un IECA o ARA II?', b: 'Hasta 30% se tolera. Si sube más: suspender y buscar estenosis de arterias renales.' },
    { id: 'hta-t15', s: 'ieca', f: 'Indicaciones preferentes de IECA o ARA II', b: ['Diabetes con albuminuria', 'ERC con proteinuria', 'IC con FEVI reducida', 'Después de un infarto', 'EVC previo'] },
    { id: 'hta-t16', s: 'ara', f: 'Menciona los 8 ARA II', b: ['Losartán', 'Valsartán', 'Irbesartán', 'Candesartán', 'Telmisartán', 'Olmesartán', 'Eprosartán', 'Azilsartán'] },
    { id: 'hta-t17', s: 'ara', f: '¿Por qué los ARA II casi no dan tos?', b: 'Bloquean el receptor AT1 sin inhibir la ECA, así que no se acumula bradicinina.' },
    { id: 'hta-t18', s: 'ara', f: '¿Qué ARA II baja el ácido úrico?', b: 'Losartán (efecto uricosúrico).' },
    { id: 'hta-t19', s: 'ara', f: '¿Se pueden combinar IECA + ARA II?', b: 'No. El doble bloqueo no da más beneficio y aumenta la hiperpotasemia y la lesión renal.' },
    { id: 'hta-t20', s: 'ara', f: '¿Qué es el sacubitrilo/valsartán y qué precaución tiene?', b: 'Un ARNI (inhibidor de neprilisina + ARA II) para IC con FEVI reducida. Suspender el IECA 36 h antes por riesgo de angioedema.' },
    { id: 'hta-t21', s: 'ara', f: 'Inhibidor directo de la renina', b: 'Aliskireno.' },
    { id: 'hta-t22', s: 'caa', f: 'Los dos grupos de calcioantagonistas con ejemplos', b: ['Dihidropiridínicos (-dipino): amlodipino, nifedipino, felodipino, nicardipino, nimodipino', 'No dihidropiridínicos: verapamilo, diltiazem'] },
    { id: 'hta-t23', s: 'caa', f: 'Efecto adverso más frecuente de los DHP y por qué ocurre', b: 'Edema maleolar por vasodilatación arteriolar precapilar (no por retención de sodio). No mejora con diurético; mejora con IECA o ARA II o al bajar la dosis.' },
    { id: 'hta-t24', s: 'caa', f: 'Otros efectos de los calcioantagonistas DHP', b: ['Cefalea', 'Rubor facial', 'Taquicardia refleja', 'Hiperplasia gingival'] },
    { id: 'hta-t25', s: 'caa', f: 'Efectos adversos de verapamilo y diltiazem', b: ['Bradicardia', 'Bloqueo AV', 'Menor contractilidad', 'Estreñimiento (verapamilo)'] },
    { id: 'hta-t26', s: 'caa', f: 'Contraindicaciones de verapamilo y diltiazem', b: ['IC con FEVI reducida', 'Bloqueo AV de 2.º o 3.er grado', 'Bradicardia', 'Junto con β-bloqueador', 'FA con preexcitación (WPW)'] },
    { id: 'hta-t27', s: 'caa', f: '¿Qué calcioantagonista se usa en la hemorragia subaracnoidea?', b: 'Nimodipino, para prevenir el vasoespasmo.' },
    { id: 'hta-t28', s: 'caa', f: '¿Qué indica el PRONAM en la urgencia hipertensiva?', b: 'Amlodipino oral 5–10 mg y bajar la PA de forma controlada en 24–48 h; referir. Nunca nifedipino sublingual.' },
    { id: 'hta-t29', s: 'diureticos', f: 'Sitio y mecanismo de las tiazidas', b: 'Túbulo contorneado distal: inhiben el cotransportador Na-Cl (NCC).' },
    { id: 'hta-t30', s: 'diureticos', f: 'Ejemplos de tiazídicos y tipo tiazida', b: ['Tiazídico: hidroclorotiazida', 'Tipo tiazida: clortalidona, indapamida (acción más larga, mejor evidencia)'] },
    { id: 'hta-t31', s: 'diureticos', f: 'Alteraciones metabólicas de las tiazidas', b: ['Hiperglucemia, hiperlipidemia, hiperuricemia, hipercalcemia ("hiper-GLUC")', 'Hipopotasemia, hiponatremia, hipomagnesemia', 'Alcalosis metabólica'] },
    { id: 'hta-t32', s: 'diureticos', f: 'Usos de las tiazidas aparte de la HTA', b: ['Litiasis cálcica por hipercalciuria', 'Osteoporosis (retienen calcio)', 'Diabetes insípida nefrogénica', 'Edema'] },
    { id: 'hta-t33', s: 'diureticos', f: 'Sitio y mecanismo de los diuréticos de asa', b: 'Asa de Henle ascendente gruesa: inhiben el cotransportador Na-K-2Cl (NKCC2). Ejemplos: furosemida, bumetanida, torasemida.' },
    { id: 'hta-t34', s: 'diureticos', f: 'Los dos tipos de diuréticos ahorradores de potasio', b: ['Antagonistas de aldosterona: espironolactona, eplerenona', 'Bloqueadores de ENaC: amilorida, triamtereno'] },
    { id: 'hta-t35', s: 'diureticos', f: 'Efectos adversos de la espironolactona', b: ['Hiperpotasemia', 'Ginecomastia', 'Disminución de la libido e impotencia', 'Irregularidad menstrual'] },
    { id: 'hta-t36', s: 'diureticos', f: 'Definición de HTA resistente y qué se agrega', b: 'PA fuera de meta con 3 fármacos a dosis plenas, uno de ellos diurético. Se agrega espironolactona y se refiere, después de descartar mala adherencia y causas secundarias.' },
    { id: 'hta-t37', s: 'bb', f: 'β-bloqueadores cardioselectivos (β1)', b: ['Atenolol', 'Bisoprolol', 'Metoprolol', 'Nebivolol', 'Esmolol'] },
    { id: 'hta-t38', s: 'bb', f: 'β-bloqueadores no selectivos', b: ['Propranolol', 'Nadolol', 'Timolol'] },
    { id: 'hta-t39', s: 'bb', f: 'β-bloqueadores que también bloquean α1', b: 'Carvedilol y labetalol.' },
    { id: 'hta-t40', s: 'bb', f: '¿Cuándo se eligen β-bloqueadores en un hipertenso?', b: ['Cardiopatía isquémica o post-infarto', 'IC con FEVI reducida (carvedilol, bisoprolol, metoprolol succinato)', 'Fibrilación auricular o taquiarritmias', 'Embarazo (metoprolol, bisoprolol, labetalol)'] },
    { id: 'hta-t41', s: 'bb', f: 'Efectos adversos de los β-bloqueadores', b: ['Bradicardia y bloqueo AV', 'Broncoespasmo', 'Fatiga y disfunción eréctil', 'Enmascaran la hipoglucemia (no la diaforesis)', 'Rebote al suspender de golpe', 'Aumento de triglicéridos'] },
    { id: 'hta-t42', s: 'bb', f: '¿Qué β-bloqueador NO se usa en el embarazo según el PRONAM?', b: 'Atenolol (restricción del crecimiento fetal).' },
    { id: 'hta-t43', s: 'otros', f: 'Antihipertensivos de elección en el embarazo (PRONAM 2025)', b: ['1.ª línea: β-bloqueador (metoprolol, bisoprolol, labetalol) o calcioantagonista (nifedipino, felodipino, amlodipino)', '2.ª línea: alfametildopa', 'Nunca IECA ni ARA II'] },
    { id: 'hta-t44', s: 'otros', f: 'Alfametildopa: mecanismo y efectos adversos', b: 'Agonista α2 central (falso neurotransmisor). Sedación, anemia hemolítica con Coombs positivo, hepatitis, hiperprolactinemia.' },
    { id: 'hta-t45', s: 'otros', f: '¿Qué antihipertensivo da hipertensión de rebote al suspenderlo?', b: 'Clonidina (agonista α2 central).' },
    { id: 'hta-t46', s: 'otros', f: 'Hidralazina: mecanismo y efectos adversos', b: 'Vasodilatador arteriolar directo. Taquicardia refleja, retención de líquidos, cefalea y lupus inducido en acetiladores lentos.' },
    { id: 'hta-t47', s: 'otros', f: 'Efectos adversos del minoxidil', b: ['Hirsutismo', 'Derrame pericárdico', 'Retención de líquidos', 'Taquicardia refleja'] },
    { id: 'hta-t48', s: 'otros', f: 'Bloqueadores α1 y su efecto clásico', b: 'Prazosina, doxazosina, terazosina. Síncope o hipotensión ortostática con la primera dosis. Útiles con hiperplasia prostática.' },
    { id: 'hta-t49', s: 'otros', f: 'Toxicidad del nitroprusiato y su tratamiento', b: 'Intoxicación por cianuro (y tiocianato) en infusión prolongada. Se trata con hidroxocobalamina.' },
    { id: 'hta-t50', s: 'algoritmo', f: '¿Con qué inicia el tratamiento el PRONAM 2025?', b: 'Terapia dual a dosis bajas: IECA/ARA + calcioantagonista o IECA/ARA + diurético tipo tiazida, de preferencia en una sola tableta.' },
    { id: 'hta-t51', s: 'algoritmo', f: 'Pasos del algoritmo PRONAM si no se llega a la meta', b: ['Paso 1: dual a dosis bajas', 'Al mes sin meta → paso 2: dual a dosis máxima tolerada', 'Sin meta → referir al siguiente nivel (triple terapia; si es resistente, espironolactona)'] },
    { id: 'hta-t52', s: 'algoritmo', f: '¿Cuándo se considera monoterapia (PRONAM)?', b: ['Fragilidad moderada o severa', 'Hipotensión ortostática', 'Mayores de 85 años'] },
    { id: 'hta-t53', s: 'algoritmo', f: 'Tratamiento de HTA en adultos mayores (PRONAM)', b: '1.ª línea calcioantagonista DHP o IECA/ARA; 2.ª línea diurético a dosis bajas. Evitar β-bloqueadores y bloqueadores α.' },
    { id: 'hta-t54', s: 'algoritmo', f: 'Combinación preferida en diabetes, obesidad, ERC o EVC (PRONAM)', b: 'IECA/ARA + calcioantagonista; si no basta, IECA/ARA + diurético.' },
    { id: 'hta-t55', s: 'crisis', f: 'Objetivo de descenso en la emergencia hipertensiva', b: 'Bajar 25% en 1–2 h con fármaco IV, sin hipoperfusión. Excepciones: disección aórtica (rápido, PAS menor de 120) y EVC isquémico (se tolera PA alta).' },
    { id: 'hta-t56', s: 'crisis', f: 'Fármaco IV de elección en la disección aórtica', b: 'Esmolol o labetalol primero (FC menor de 60) y después un vasodilatador.' }
  ],

  /* Preguntas directas de teoría (no casos) */
  quiz: [
    { id: 'hta-q1', q: '¿Cuál de estos IECA NO requiere activación hepática?', o: ['Enalapril', 'Ramipril', 'Captopril', 'Perindopril'], r: 2, exp: 'Captopril y lisinopril se administran en forma activa. El resto son profármacos (por ejemplo, enalapril → enalaprilato).' },
    { id: 'hta-q2', q: 'La tos por IECA se debe a la acumulación de:', o: ['Angiotensina II', 'Bradicinina', 'Aldosterona', 'Histamina'], r: 1, exp: 'La ECA (cininasa II) degrada la bradicinina. Al inhibirla, la bradicinina y la sustancia P se acumulan en la vía aérea.' },
    { id: 'hta-q3', q: '¿Cuál de estas alteraciones NO producen las tiazidas?', o: ['Hiperuricemia', 'Hipopotasemia', 'Hipocalcemia', 'Hiperglucemia'], r: 2, exp: 'Las tiazidas aumentan la reabsorción de calcio y producen HIPERcalcemia. Los diuréticos de asa son los que causan hipocalcemia.' },
    { id: 'hta-q4', q: 'El edema maleolar por amlodipino se debe a:', o: ['Retención renal de sodio', 'Vasodilatación arteriolar precapilar', 'Hipoalbuminemia', 'Insuficiencia cardiaca'], r: 1, exp: 'Dilata la arteriola y no la vénula: sube la presión capilar. Por eso no responde a diuréticos y sí a agregar un IECA o ARA II.' },
    { id: 'hta-q5', q: 'Según el PRONAM 2025, el tratamiento farmacológico inicial de la mayoría de los hipertensos es:', o: ['Monoterapia con tiazida', 'Monoterapia con IECA', 'Terapia dual a dosis bajas', 'Triple terapia a dosis plenas'], r: 2, exp: 'Dual a dosis bajas: IECA/ARA + calcioantagonista o IECA/ARA + diurético, idealmente en una sola tableta. La monoterapia se reserva para frágiles, mayores de 85 años o con hipotensión ortostática.' },
    { id: 'hta-q6', q: 'Meta de PA para la población general según el PRONAM 2025:', o: ['Menos de 150/90', 'Menos de 140/90', 'Menos de 130/80', 'Menos de 120/70'], r: 2, exp: 'Un objetivo menor de 130/80 es deseable para todas las personas que viven con hipertensión, también en diabetes y ERC.' },
    { id: 'hta-q7', q: '¿Cuál de estos fármacos está contraindicado en el embarazo?', o: ['Labetalol', 'Nifedipino', 'Losartán', 'Alfametildopa'], r: 2, exp: 'IECA y ARA II son fetotóxicos: disgenesia renal, oligohidramnios e hipoplasia pulmonar.' },
    { id: 'hta-q8', q: '¿Qué combinación está contraindicada?', o: ['Enalapril + amlodipino', 'Losartán + clortalidona', 'Enalapril + losartán', 'Amlodipino + clortalidona'], r: 2, exp: 'Es el doble bloqueo del SRAA: no da beneficio y aumenta la hiperpotasemia y la lesión renal.' },
    { id: 'hta-q9', q: '¿Cuál es un β-bloqueador cardioselectivo?', o: ['Propranolol', 'Nadolol', 'Bisoprolol', 'Timolol'], r: 2, exp: 'Cardioselectivos: atenolol, bisoprolol, metoprolol, nebivolol, esmolol. Propranolol, nadolol y timolol no son selectivos.' },
    { id: 'hta-q10', q: 'La espironolactona actúa en:', o: ['Túbulo proximal', 'Asa ascendente gruesa', 'Túbulo distal, cotransportador Na-Cl', 'Túbulo colector, receptor mineralocorticoide'], r: 3, exp: 'Es un antagonista competitivo de la aldosterona en el túbulo colector, por eso ahorra potasio.' },
    { id: 'hta-q11', q: '¿Qué ARA II tiene efecto uricosúrico?', o: ['Valsartán', 'Telmisartán', 'Losartán', 'Candesartán'], r: 2, exp: 'El losartán aumenta la excreción de ácido úrico; es útil en hipertensos con hiperuricemia o gota.' },
    { id: 'hta-q12', q: 'Efecto adverso gastrointestinal típico del verapamilo:', o: ['Diarrea', 'Estreñimiento', 'Pancreatitis', 'Hepatitis colestásica'], r: 1, exp: 'El verapamilo relaja el músculo liso intestinal: el estreñimiento es su efecto adverso más común.' },
    { id: 'hta-q13', q: 'Se habla de HTA resistente cuando no hay control con:', o: ['2 fármacos cualquiera', '3 fármacos a dosis plenas, uno de ellos diurético', '3 fármacos sin diurético', '4 fármacos incluida espironolactona'], r: 1, exp: 'Y el siguiente paso es agregar espironolactona y referir, tras descartar mala adherencia y causas secundarias.' },
    { id: 'hta-q14', q: '¿Qué fármaco provoca hipertensión de rebote si se suspende bruscamente?', o: ['Amlodipino', 'Clonidina', 'Hidroclorotiazida', 'Losartán'], r: 1, exp: 'Al retirar el agonista α2 central hay una descarga simpática con hipertensión, taquicardia y ansiedad.' },
    { id: 'hta-q15', q: 'Efecto adverso inmunológico de la alfametildopa:', o: ['Lupus inducido', 'Anemia hemolítica con Coombs positivo', 'Agranulocitosis', 'Angioedema'], r: 1, exp: 'Produce un Coombs directo positivo en 10 a 20% de los pacientes y anemia hemolítica en una minoría. El lupus inducido es de la hidralazina.' },
    { id: 'hta-q16', q: 'Según el PRONAM, en adultos mayores se deben evitar:', o: ['Calcioantagonistas DHP', 'IECA', 'β-bloqueadores y bloqueadores α', 'ARA II'], r: 2, exp: 'Aumentan caídas, bradicardia e hipotensión ortostática. La primera línea es calcioantagonista DHP o IECA/ARA.' },
    { id: 'hta-q17', q: 'Fármaco que indica el PRONAM para la urgencia hipertensiva en primer nivel:', o: ['Nifedipino sublingual', 'Captopril sublingual', 'Amlodipino oral 5–10 mg', 'Furosemida IV'], r: 2, exp: 'No hace falta un descenso rápido: se baja de forma controlada en 24 a 48 h y se refiere.' },
    { id: 'hta-q18', q: '¿Qué antihipertensivo se asocia a lupus inducido por fármacos?', o: ['Hidralazina', 'Minoxidil', 'Prazosina', 'Enalapril'], r: 0, exp: 'Sobre todo en acetiladores lentos; da anticuerpos antihistona positivos.' }
  ],

  /* Casos clínicos propios del tema + casos del banco general (por id) */
  casosBanco: ['cv1', 'cv2', 'cv3', 'cv8'],
  casos: [
    { id: 'hta-c1', caso: 'Hombre de 52 años con DM2 de 6 años y relación albúmina/creatinina de 120 mg/g. En dos visitas tiene PA de 152/94 mmHg. No toma antihipertensivos.',
      q: 'Según el PRONAM 2025, ¿cuál es el tratamiento inicial más adecuado?', o: ['Monoterapia con hidroclorotiazida', 'Enalapril + amlodipino a dosis bajas', 'Metoprolol + clortalidona', 'Solo cambios en el estilo de vida por 6 meses'], r: 1,
      exp: 'Se inicia con terapia dual a dosis bajas. En diabetes se prefiere IECA/ARA + calcioantagonista: el IECA reduce la albuminuria y se evitan los efectos metabólicos de las tiazidas. La meta es menos de 130/80.',
      perla: 'La albuminuria es una indicación clara de IECA o ARA II, aun con PA normal-alta.', ref: 'PRONAM Hipertensión Arterial Sistémica (2025)' },
    { id: 'hta-c2', caso: 'Mujer de 88 años, frágil, usa andadera y tuvo dos caídas. Al ponerse de pie su PA baja de 158/80 a 132/70 mmHg con mareo.',
      q: '¿Cuál es la conducta antihipertensiva más adecuada?', o: ['Terapia dual a dosis plenas', 'Monoterapia con calcioantagonista dihidropiridínico a dosis baja', 'Doxazosina por la noche', 'Atenolol'], r: 1,
      exp: 'En mayores de 85 años, frágiles o con hipotensión ortostática, el PRONAM considera monoterapia. La primera línea es calcioantagonista DHP o IECA/ARA. Deben evitarse β-bloqueadores y bloqueadores α, que aumentan las caídas. Meta: PAS alrededor de 140 y PAD de 80.',
      perla: 'En frágiles se inicia tratamiento solo si la PA es mayor de 140/90.', ref: 'PRONAM Hipertensión Arterial Sistémica (2025)' },
    { id: 'hta-c3', caso: 'Mujer de 60 años inicia amlodipino 10 mg. A las 4 semanas tiene edema bilateral de tobillos, sin disnea, con albúmina y función renal normales.',
      q: '¿Qué conducta es la más adecuada?', o: ['Agregar furosemida', 'Bajar la dosis de amlodipino y agregar un IECA o ARA II', 'Cambiar a verapamilo', 'Solicitar ecocardiograma urgente y suspender todo'], r: 1,
      exp: 'El edema por DHP se debe a vasodilatación precapilar, no a retención de sodio, por lo que el diurético no sirve. El IECA o ARA II dilata la vénula y equilibra la presión capilar, y además completa la terapia dual.',
      perla: 'Es dependiente de la dosis: con 10 mg de amlodipino es mucho más frecuente que con 5 mg.', ref: 'Katzung, cap. 11 y 12' },
    { id: 'hta-c4', caso: 'Hombre de 58 años con HTA tratada con losartán + clortalidona. Acude con dolor, rubor y aumento de volumen en la primera articulación metatarsofalángica. Potasio de 3.2 mEq/L.',
      q: '¿Qué fármaco favoreció el cuadro y qué ajuste conviene?', o: ['Losartán; cambiarlo por enalapril', 'Clortalidona; cambiarla por un calcioantagonista', 'Losartán; suspenderlo', 'Ninguno; es gota primaria sin relación'], r: 1,
      exp: 'Los diuréticos tiazídicos y tipo tiazida compiten con el urato en el túbulo proximal y causan hiperuricemia e hipopotasemia. Lo ideal es pasar a IECA/ARA + calcioantagonista. Conviene mantener el losartán, que es uricosúrico.',
      perla: 'Los diuréticos de asa también causan hiperuricemia.', ref: 'Katzung, cap. 15' },
    { id: 'hta-c5', caso: 'Hombre de 70 años, fumador, con claudicación intermitente. Inicia enalapril y a las 2 semanas su creatinina sube de 1.1 a 2.0 mg/dL y su potasio a 5.9 mEq/L.',
      q: '¿Qué diagnóstico debe sospecharse?', o: ['Nefritis intersticial alérgica', 'Estenosis bilateral de arterias renales', 'Necrosis tubular aguda por contraste', 'Nefropatía por IgA'], r: 1,
      exp: 'Con estenosis bilateral, la filtración depende de que la angiotensina II contraiga la arteriola eferente. Al bloquearla con un IECA la filtración se desploma. Si la creatinina sube más de 30%, se suspende el fármaco y se estudian las arterias renales.',
      perla: 'Sospecha estenosis renovascular en aterosclerosis difusa, soplo abdominal o edema pulmonar súbito.', ref: 'Katzung, cap. 11' },
    { id: 'hta-c6', caso: 'Hombre de 55 años acude por PA de 194/116 mmHg detectada en una farmacia. Está asintomático; fondo de ojo, ECG, examen neurológico y creatinina normales. Suspendió su tratamiento hace 2 semanas.',
      q: '¿Cuál es el manejo inicial adecuado?', o: ['Nifedipino sublingual 10 mg', 'Nitroprusiato IV en urgencias', 'Amlodipino oral 5–10 mg, reiniciar el tratamiento y bajar la PA en 24–48 h', 'Captopril sublingual cada 15 minutos hasta normalizar'], r: 2,
      exp: 'Es una urgencia hipertensiva: PA de 180/110 o más sin daño agudo a órgano blanco. No requiere descenso rápido ni fármacos IV. El PRONAM indica amlodipino oral, reanudar el tratamiento y referir.',
      perla: 'Lo peligroso en la urgencia es bajar la PA demasiado rápido, no dejarla alta unas horas.', ref: 'PRONAM Hipertensión Arterial Sistémica (2025)' },
    { id: 'hta-c7', caso: 'Mujer de 49 años con buen apego toma telmisartán 80 mg, amlodipino 10 mg y clortalidona 25 mg. En el MAPA su promedio es de 146/92 mmHg. Potasio de 3.4 mEq/L.',
      q: '¿Cuál es el siguiente paso farmacológico?', o: ['Agregar enalapril', 'Agregar espironolactona y referir para descartar hiperaldosteronismo primario', 'Cambiar clortalidona por furosemida', 'Agregar atenolol'], r: 1,
      exp: 'Cumple criterios de HTA resistente: 3 fármacos a dosis plenas con diurético, adherencia confirmada y MAPA alterado (descarta efecto de bata blanca). Se agrega espironolactona. La hipopotasemia hace sospechar hiperaldosteronismo primario: se refiere para medir la relación aldosterona/renina.',
      perla: 'Nunca agregues un IECA a un ARA II.', ref: 'PRONAM Hipertensión Arterial Sistémica (2025)' },
    { id: 'hta-c8', caso: 'Primigesta de 34 semanas con PA de 168/112 mmHg, cefalea intensa y proteinuria de 2+.',
      q: '¿Cuál es el manejo farmacológico inmediato?', o: ['Enalapril oral', 'Labetalol IV (o hidralazina IV o nifedipino oral) + sulfato de magnesio', 'Furosemida IV', 'Atenolol oral y vigilancia ambulatoria'], r: 1,
      exp: 'Es preeclampsia con datos de severidad: se baja la PA con labetalol IV, hidralazina IV o nifedipino oral, se previenen las convulsiones con sulfato de magnesio y se refiere a 3.er nivel para interrumpir el embarazo cuando la paciente esté estable.',
      perla: 'Meta en el embarazo: menos de 140/80–90, sin bajar de forma brusca (se compromete el flujo placentario).', ref: 'PRONAM Hipertensión Arterial Sistémica (2025); GPC Enfermedades hipertensivas del embarazo' }
  ]
};
