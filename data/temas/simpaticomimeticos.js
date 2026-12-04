/* Tema: Simpaticomiméticos (agonistas adrenérgicos).
   Fuentes: Katzung, 16.ª ed., cap. 9; Goodman & Gilman, 14.ª ed., cap. 12; GPC de anafilaxia y de choque septico (CENETEC). */
window.TEMAS = window.TEMAS || {};
window.TEMAS.simpaticomimeticos = {
  id: 'simpaticomimeticos', modulo: 'm2', nombre: 'Simpaticomiméticos', color: '#fa5252',
  intro: 'Los fármacos que imitan al simpático: desde la adrenalina de la anafilaxia hasta los vasopresores de la unidad de cuidados intensivos, el salbutamol del asma y los descongestivos de farmacia. Todo se deduce de una sola pregunta: ¿qué receptor toca y en qué dosis?',
  mapa: { centro: 'Simpaticomiméticos', sub: 'Qué receptor toca y por qué vía actúa', ramas: [
    { t: 'Catecolaminas', s: 'potentes y breves', c: '#fa5252', hijos: ['**Adrenalina**: α1 α2 β1 β2', '**Noradrenalina**: α1 α2 β1 (casi sin β2)', '**Dopamina**: dosis-dependiente', '**Dobutamina**: β1 > β2', '**Isoproterenol**: β1 = β2'] },
    { t: 'Selectivos α', s: 'suben la presión', c: '#e67700', hijos: ['**α1**: fenilefrina, oximetazolina, midodrina', '**α2 central**: clonidina, alfametildopa, dexmedetomidina', 'Bradicardia refleja con α1'] },
    { t: 'Selectivos β', s: 'relajan y estimulan', c: '#0c8599', hijos: ['**β2**: salbutamol, salmeterol, terbutalina', '**β3**: mirabegrón', 'Temblor, taquicardia, ↓K⁺, hiperglucemia'] },
    { t: 'Acción indirecta', s: 'liberan o bloquean recaptación', c: '#7048e8', hijos: ['**Liberan NE**: anfetamina, tiramina, efedrina', '**Bloquean NET**: cocaína, tricíclicos', '**Bloquean MAO**: IMAO → crisis con tiramina'] },
    { t: 'Usos clave', s: 'lo que preguntan', c: '#2f9e44', hijos: ['**Anafilaxia**: adrenalina IM', '**Choque septico**: noradrenalina', '**Cardiogénico**: dobutamina', '**Asma**: salbutamol'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 9',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 12',
    'GPC Diagnóstico y tratamiento de anafilaxia, CENETEC',
    'Surviving Sepsis Campaign 2021; AHA ACLS 2020'
  ],
  secciones: [
    { id: 'clasificacion', titulo: 'Cómo se clasifican y por qué importa',
      esencial: 'Dos ejes. Por estructura: catecolaminas (adrenalina, noradrenalina, dopamina, dobutamina, isoproterenol: potentes, duran minutos, no sirven por boca porque las destruyen MAO y COMT) y no catecolaminas (efedrina, fenilefrina, anfetamina, salbutamol: activas por boca y de acción más larga). Por mecanismo: acción directa (se unen al receptor), indirecta (liberan noradrenalina o bloquean su recaptación) y mixta (efedrina).',
      bloques: [
        { tabla: { cab: ['Grupo', 'Ejemplos', 'Características clave'], filas: [
          ['Catecolaminas', 'Adrenalina, noradrenalina, dopamina, dobutamina, isoproterenol', 'Anillo catecol: se destruyen por COMT y MAO. Solo parenterales, duración de minutos, no cruzan la barrera hematoencefálica'],
          ['No catecolaminas directas', 'Fenilefrina, salbutamol, clonidina, oximetazolina', 'Activas por vía oral o tópica, acción más larga, algunas con efecto central'],
          ['Acción indirecta: liberadoras', 'Anfetamina, metanfetamina, tiramina, seudoefedrina', 'Entran por el NET y desplazan la noradrenalina de la vesícula. Producen taquifilaxia al agotarla'],
          ['Acción indirecta: inhibidoras de recaptación', 'Cocaína, tricíclicos, atomoxetina, IRSN', 'Bloquean el NET: la noradrenalina acumulada actúa más tiempo'],
          ['Acción mixta', 'Efedrina, seudoefedrina', 'Estimulan el receptor y además liberan noradrenalina']
        ] } },
        { ojo: 'Por qué ninguna catecolamina se da por boca: la **COMT de la pared intestinal y la MAO del hígado** las destruyen en el primer paso. La **adrenalina** de un autoinyector es intramuscular; la de un paro, intravenosa. La **efedrina** sí se absorbe por boca porque no tiene el anillo catecol.' },
        { p: '**Por qué la anfetamina y la tiramina pierden efecto (taquifilaxia).** Al actuar liberando la noradrenalina almacenada, las dosis repetidas vacían la vesícula y el efecto cae. Lo contrario pasa con la cocaína: mientras haya noradrenalina liberándose, el bloqueo del NET la mantiene en la sinapsis.' },
        { mnemo: 'La **tiramina** de los quesos añejos, el vino tinto y los embutidos normalmente la destruye la MAO intestinal. Si el paciente toma un **IMAO**, la tiramina pasa íntegra y libera una descarga masiva de noradrenalina: **crisis hipertensiva del queso**. Es la interacción clásica del examen.' }
      ] },
    { id: 'catecolaminas', titulo: 'Las catecolaminas, una por una',
      esencial: 'Adrenalina: todos los receptores, el fármaco de la anafilaxia y del paro. Noradrenalina: α potente con β1, el vasopresor de primera línea en choque septico. Dopamina: dosis baja D1 renal, media β1, alta α1. Dobutamina: β1 inotrópico, para el choque cardiogénico. Isoproterenol: β puro, baja la presión diastólica y sube la frecuencia.',
      bloques: [
        { fig: 'vasopresores', pie: 'Qué receptor toca cada catecolamina y el efecto neto sobre presión, frecuencia y gasto cardiaco.' },
        { ficha: { t: 'Adrenalina (epinefrina)', sub: 'Agonista α1, α2, β1 y β2 · dosis-dependiente', ic: 'jeringa', c: '#e03131', org: ['corazon', 'pulmon', 'vaso'], filas: [
          ['Mecanismo', 'Dosis baja: predomina β2 (vasodilatación, puede bajar la diastólica). Dosis alta: predomina α1 (vasoconstricción). Siempre β1 cardiaco'],
          ['Cuándo usarla', 'Anafilaxia (0.01 mg/kg IM, máx. 0.5 mg), paro cardiaco (1 mg IV cada 3 a 5 min), croup y laringitis nebulizada, con anestésicos locales para prolongar el bloqueo, hemostasia local'],
          ['Efectos adversos', 'Taquicardia, arritmias, hipertensión, angina, ansiedad, temblor, hiperglucemia, hipopotasemia, necrosis si se extravasa'],
          ['Ojo', 'En anafilaxia la vía es **intramuscular en la cara anterolateral del muslo**, nunca subcutánea ni IV en bolo salvo paro. Solución 1 mg/mL']
        ] } },
        { ficha: { t: 'Noradrenalina (norepinefrina)', sub: 'Agonista α1, α2 y β1 · casi sin acción β2', ic: 'vaso', c: '#c2255c', org: ['vaso', 'corazon'], filas: [
          ['Mecanismo', 'Vasoconstricción intensa por α1 con efecto β1 moderado. Sube la sistólica y la diastólica; la frecuencia puede bajar por barorreflejo'],
          ['Cuándo usarla', 'Vasopresor de **primera línea en choque septico** y en la mayoría de los choques vasodilatados; choque cardiogénico con hipotensión grave'],
          ['Efectos adversos', 'Isquemia distal y de dedos, isquemia mesentérica, arritmias, necrosis por extravasación (antídoto local: fentolamina)'],
          ['Ojo', 'Se infunde por vía central cuando es posible. Si se extravasa, infiltrar **fentolamina** en la zona']
        ] } },
        { tabla: { cab: ['Fármaco', 'Receptores', 'Efecto hemodinámico', 'Indicación típica'], filas: [
          ['Adrenalina', 'α1 α2 β1 β2', '↑↑ gasto, ↑ presión media; dosis baja puede ↓ diastólica', 'Anafilaxia, paro cardiaco, croup'],
          ['Noradrenalina', 'α1 α2 β1 (β2 casi nulo)', '↑↑ resistencia y presión; frecuencia estable o baja', 'Choque septico (primera línea)'],
          ['Dopamina', 'D1 (1–3 µg/kg/min) → β1 (3–10) → α1 (>10)', 'Variable según dosis', 'Hoy de segunda línea; bradicardia sintomática'],
          ['Dobutamina', 'β1 >> β2', '↑ contractilidad y gasto, ↓ ligera resistencia', 'Choque cardiogénico, insuficiencia cardiaca descompensada, ecocardiograma de estrés'],
          ['Isoproterenol', 'β1 = β2 (β puro)', '↑↑ frecuencia, ↓ resistencia y diastólica', 'Bradicardia o bloqueo AV refractario, torsades, trasplante cardiaco'],
          ['Fenilefrina', 'α1 puro', '↑ presión con bradicardia refleja; no toca el corazón', 'Hipotensión por anestesia espinal, descongestivo, midriático'],
          ['Vasopresina', 'V1 (no adrenérgico)', '↑ resistencia sin efecto β', 'Se agrega a la noradrenalina en choque septico']
        ] } },
        { ojo: 'La **dopamina ya no es el vasopresor de elección** en choque septico (más arritmias y mayor mortalidad que la noradrenalina) y la llamada "dosis renal" **no protege el riñón**: es un concepto abandonado que sigue apareciendo como distractor.' },
        { p: '**Reversión de la adrenalina.** Si antes se administra un bloqueador α (fentolamina, fenoxibenzamina), la adrenalina ya no puede vasoconstreñir y queda solo su acción β2: la presión arterial, en lugar de subir, **baja**. Con la noradrenalina esto no ocurre porque casi no tiene actividad β2: simplemente se bloquea su efecto.' },
        { mnemo: 'Para elegir el vasopresor del caso: **presión baja con corazón bueno → noradrenalina**; **presión baja con corazón malo → dobutamina (y noradrenalina si está hipotenso)**; **bradicardia que no responde a atropina → isoproterenol o dopamina**; **alergia → adrenalina IM**.' }
      ] },
    { id: 'selectivos', titulo: 'Agonistas selectivos: α1, α2, β2 y β3',
      esencial: 'α1 suben la presión y descongestionan. α2 centrales la bajan (son simpaticomiméticos que producen un efecto simpaticolítico). β2 broncodilatan y relajan el útero. β3 relaja la vejiga.',
      bloques: [
        { ficha: { t: 'Agonistas β2', sub: 'Salbutamol, terbutalina, salmeterol, formoterol, indacaterol', ic: 'pulmon', c: '#0c8599', org: ['pulmon', 'utero'], filas: [
          ['Mecanismo', 'β2 → Gs → ↑ AMPc → relaja el músculo liso bronquial y uterino; además mete potasio a la célula'],
          ['Cuándo usarlos', 'Asma y EPOC (de acción corta como rescate, de acción larga siempre con esteroide inhalado), hiperpotasemia, tocolisis'],
          ['Efectos adversos', 'Temblor fino, taquicardia y palpitaciones, cefalea, **hipopotasemia**, hiperglucemia, nerviosismo, calambres'],
          ['Ojo', 'Un β2 de acción larga **nunca** en monoterapia en asma: aumenta la mortalidad. Siempre acompañado de corticoide inhalado']
        ] } },
        { tabla: { cab: ['Fármaco', 'Receptor', 'Uso principal', 'Dato que preguntan'], filas: [
          ['Fenilefrina', 'α1', 'Hipotensión en anestesia espinal, descongestivo nasal y oral, midriasis sin cicloplejía', 'Produce bradicardia refleja. Evitar en hiperplasia prostática y glaucoma de ángulo cerrado'],
          ['Oximetazolina y xilometazolina', 'α1 (y α2)', 'Descongestivo nasal tópico', 'Más de 3 a 5 días: **rinitis medicamentosa** (congestión de rebote)'],
          ['Midodrina', 'α1 (profármaco)', 'Hipotensión ortostática neurogénica', 'Causa hipertensión en supino y piloerección; no tomarla antes de acostarse'],
          ['Clonidina', 'α2 central', 'HTA resistente, abstinencia de opioides y alcohol, tics, dolor', 'Suspensión brusca: **hipertensión de rebote**. Sedación y boca seca'],
          ['Alfametildopa', 'α2 central (falso neurotransmisor)', 'HTA en el embarazo (ya no de primera línea en PRONAM 2025)', 'Anemia hemolítica con Coombs positivo y hepatitis'],
          ['Dexmedetomidina', 'α2 central', 'Sedación en terapia intensiva sin depresión respiratoria', 'Bradicardia e hipotensión'],
          ['Brimonidina y apraclonidina', 'α2 ocular', 'Glaucoma: reducen la producción de humor acuoso', 'Pueden dar somnolencia, sobre todo en niños'],
          ['Salbutamol', 'β2 corto', 'Rescate en asma, hiperpotasemia', 'Temblor, taquicardia e hipopotasemia'],
          ['Salmeterol y formoterol', 'β2 largo', 'Control de asma y EPOC', 'Formoterol tiene inicio rápido y sirve en el esquema de mantenimiento y rescate'],
          ['Terbutalina e isoxsuprina', 'β2', 'Tocolisis', 'Edema pulmonar e hiperglucemia maternos'],
          ['Mirabegrón', 'β3', 'Vejiga hiperactiva', 'Alternativa a los antimuscarínicos; puede subir la presión arterial'],
          ['Fenoldopam', 'D1', 'Emergencia hipertensiva con daño renal', 'Vasodilata y mejora la natriuresis; cuidado en glaucoma']
        ] } },
        { ojo: 'Los **agonistas α2 son el gran truco del examen**: son simpaticomiméticos, pero su efecto clínico es **simpaticolítico** porque actúan en el receptor inhibitorio presináptico y central. Si en la pregunta un "agonista adrenérgico" baja la presión arterial, es un α2.' },
        { p: '**Rinitis medicamentosa.** Los descongestivos tópicos vasoconstriñen la mucosa; después de 3 a 5 días aparece congestión de rebote por regulación a la baja de los receptores, y el paciente usa más gotas en un círculo vicioso. El tratamiento es suspenderlas y usar esteroide nasal.' }
      ] },
    { id: 'indirectos', titulo: 'Acción indirecta y fármacos de interés',
      esencial: 'Anfetaminas y metilfenidato liberan noradrenalina y dopamina (déficit de atención, narcolepsia, abuso). Cocaína bloquea la recaptación. Modafinilo y atomoxetina son alternativas. Lo importante del ENARM son sus interacciones y sus intoxicaciones.',
      bloques: [
        { tabla: { cab: ['Fármaco', 'Mecanismo', 'Uso o relevancia'], filas: [
          ['Anfetamina y metanfetamina', 'Entran por el NET, desplazan noradrenalina y dopamina de la vesícula e inhiben la MAO', 'Abuso; psicosis, hipertermia, rabdomiólisis, hemorragia cerebral'],
          ['Metilfenidato y lisdexanfetamina', 'Liberan e inhiben recaptación de dopamina y noradrenalina', 'Déficit de atención e hiperactividad; insomnio, anorexia, retraso del crecimiento'],
          ['Efedrina y seudoefedrina', 'Mixta: agonista directo y liberadora', 'Descongestivo; hipertensión, insomnio. Precursor de metanfetamina (venta regulada en México)'],
          ['Tiramina', 'Liberadora; normalmente la destruye la MAO intestinal', 'Con IMAO: crisis hipertensiva por quesos añejos, vino tinto, embutidos'],
          ['Cocaína', 'Bloquea el NET (y canales de sodio: anestésico local)', 'Intoxicación simpaticomimética; infarto en jóvenes; no dar β-bloqueador solo'],
          ['Atomoxetina', 'Inhibidor selectivo del NET', 'Déficit de atención sin potencial de abuso'],
          ['Modafinilo', 'Mecanismo mixto dopaminérgico', 'Narcolepsia y somnolencia por turnos'],
          ['Anorexígenos (fentermina)', 'Liberadores de noradrenalina', 'Obesidad; hipertensión e insomnio. Fenfluramina se retiró por valvulopatía e hipertensión pulmonar']
        ] } },
        { mnemo: 'Las tres intoxicaciones que deben distinguirse en el examen: **cocaína y anfetaminas** (midriasis, diaforesis, hipertensión, dolor torácico), **anticolinérgico** (midriasis pero piel seca e íleo) y **síndrome serotoninérgico** (clonus, hiperreflexia, rigidez e hipertermia tras ISRS). El tratamiento del primero son las benzodiacepinas.' },
        { ojo: 'Toda crisis adrenérgica inexplicada obliga a pensar en **feocromocitoma**: cefalea, diaforesis y palpitaciones paroxísticas con hipertensión. El diagnóstico es con metanefrinas fraccionadas en plasma u orina, y el tratamiento preoperatorio es **bloqueo α primero (fenoxibenzamina o doxazosina) y después β**.' }
      ] },
    { id: 'usos', titulo: 'Cómo se decide en la urgencia',
      esencial: 'Anafilaxia: adrenalina intramuscular, siempre primero. Paro: adrenalina intravenosa. Choque septico: noradrenalina. Choque cardiogénico: dobutamina (más noradrenalina si hay hipotensión). Asma: salbutamol. Bradicardia: atropina y, si falla, dopamina, adrenalina o isoproterenol.',
      bloques: [
        { flujo: [
          { e: 'Alergia grave', t: 'Anafilaxia', d: 'Adrenalina IM 0.01 mg/kg (máx. 0.5 mg) en el muslo, repetible cada 5 a 15 min. Antihistamínico y esteroide son adyuvantes, nunca el primer paso.', c: '#e03131' },
          { e: 'Sin pulso', t: 'Paro cardiaco', d: 'Adrenalina 1 mg IV o intraósea cada 3 a 5 minutos, junto con compresiones y desfibrilación si el ritmo lo indica.', c: '#c2255c' },
          { e: 'Vasodilatado', t: 'Choque septico', d: 'Líquidos primero; si la presión media sigue menor de 65 mmHg, noradrenalina. Se agrega vasopresina y, si hace falta, adrenalina.', c: '#f76707' },
          { e: 'Bomba fallando', t: 'Choque cardiogénico', d: 'Dobutamina para subir el gasto; noradrenalina si la presión está muy baja. Milrinona si el paciente toma β-bloqueador.', c: '#0c8599' },
          { e: 'Bronquio cerrado', t: 'Crisis asmática', d: 'Salbutamol inhalado (con bromuro de ipratropio en crisis grave) más esteroide sistémico. Adrenalina IM solo si hay anafilaxia o paro inminente.', c: '#2f9e44' }
        ] },
        { tabla: { cab: ['Situación', 'Fármaco de elección', 'Por qué y cómo'], filas: [
          ['Anafilaxia', 'Adrenalina IM', 'α1 corrige la hipotensión y el edema, β1 el gasto cardiaco y β2 el broncoespasmo. 0.01 mg/kg, máximo 0.5 mg en adulto, 0.3 mg en niño'],
          ['Paro cardiaco', 'Adrenalina IV 1 mg cada 3 a 5 min', 'La vasoconstricción α1 mejora la presión de perfusión coronaria y cerebral durante la reanimación'],
          ['Choque septico', 'Noradrenalina', 'Primera línea tras la reposición de volumen; meta de presión arterial media de 65 mmHg'],
          ['Choque cardiogénico', 'Dobutamina (± noradrenalina)', 'β1 inotrópico. Si el paciente está muy hipotenso, primero el vasopresor'],
          ['Hipotensión en anestesia espinal', 'Fenilefrina o efedrina', 'Fenilefrina si hay taquicardia; efedrina si hay bradicardia'],
          ['Bradicardia sintomática', 'Atropina; si falla, dopamina, adrenalina o isoproterenol', 'Mientras se coloca marcapasos transcutáneo o transvenoso'],
          ['Crisis asmática', 'Salbutamol inhalado', 'Agonista β2 de acción corta; el esteroide sistémico cambia el curso'],
          ['Hiperpotasemia', 'Salbutamol nebulizado (con insulina y glucosa)', 'β2 mete potasio a la célula; el calcio protege la membrana'],
          ['Croup (laringotraqueítis)', 'Adrenalina nebulizada + dexametasona', 'La vasoconstricción de la mucosa reduce el edema subglótico'],
          ['Hipotensión ortostática crónica', 'Midodrina (o fludrocortisona)', 'Agonista α1; vigilar hipertensión en decúbito']
        ] } },
        { ojo: 'En anafilaxia el error más preguntado es **empezar con antihistamínico o esteroide**: no revierten el broncoespasmo ni la hipotensión. La adrenalina se aplica en el **muslo** porque ahí se absorbe más rápido que en el brazo o el subcutáneo, y la demora en aplicarla es el principal factor asociado a muerte.' },
        { p: '**Extravasación de vasopresor:** si una infusión de noradrenalina se sale de la vena, aparece una zona pálida y dolorosa que puede necrosarse. El tratamiento es infiltrar **fentolamina** (bloqueador α) alrededor, o nitroglicerina tópica. Es la misma lógica que la reversión de la adrenalina.' }
      ] }
  ],

  tarjetas: [
    { id: 'sm-t1', s: 'clasificacion', f: '¿Cuáles son las cinco catecolaminas que se usan como fármaco?', b: ['Adrenalina (epinefrina)', 'Noradrenalina (norepinefrina)', 'Dopamina', 'Dobutamina', 'Isoproterenol'] },
    { id: 'sm-t2', s: 'clasificacion', f: '¿Por qué ninguna catecolamina sirve por vía oral?', b: 'Porque la COMT intestinal y la MAO hepática las destruyen en el primer paso. Además no cruzan la barrera hematoencefálica.' },
    { id: 'sm-t3', s: 'clasificacion', f: '¿Qué es un simpaticomimético de acción indirecta y cuáles son los dos tipos?', b: ['Liberadores: entran por el NET y desplazan la noradrenalina de la vesícula (anfetamina, tiramina, efedrina)', 'Inhibidores de recaptación: bloquean el NET (cocaína, tricíclicos, atomoxetina)'] },
    { id: 'sm-t4', s: 'clasificacion', f: '¿Por qué la anfetamina produce taquifilaxia?', b: 'Porque actúa liberando la noradrenalina almacenada: con dosis repetidas la vesícula se agota y el efecto disminuye.' },
    { id: 'sm-t5', s: 'clasificacion', f: '¿Qué es la crisis hipertensiva del queso?', b: 'La tiramina de quesos añejos, vino tinto y embutidos normalmente la destruye la MAO intestinal. Con un IMAO pasa íntegra, libera noradrenalina en masa y produce crisis hipertensiva.' },
    { id: 'sm-t6', s: 'catecolaminas', f: '¿Qué receptores estimula la adrenalina y cómo cambia con la dosis?', b: 'Todos: α1, α2, β1 y β2. En dosis baja predomina β2 (puede bajar la presión diastólica); en dosis alta predomina α1 (vasoconstricción).' },
    { id: 'sm-t7', s: 'catecolaminas', f: 'Dosis y vía de la adrenalina en anafilaxia', b: ['0.01 mg/kg intramuscular de la solución 1 mg/mL', 'Máximo 0.5 mg en adulto y adolescente, 0.3 mg en niño', 'En la cara anterolateral del muslo', 'Se repite cada 5 a 15 minutos si no mejora'] },
    { id: 'sm-t8', s: 'catecolaminas', f: 'Dosis de adrenalina en paro cardiaco', b: '1 mg intravenoso o intraóseo cada 3 a 5 minutos, junto con compresiones de alta calidad.' },
    { id: 'sm-t9', s: 'catecolaminas', f: '¿Cuál es el vasopresor de primera línea en choque septico y por qué?', b: 'La noradrenalina: vasoconstricción α1 potente con efecto β1 moderado y menos arritmias que la dopamina. Meta de presión arterial media de 65 mmHg.' },
    { id: 'sm-t10', s: 'catecolaminas', f: '¿Qué receptores activa la dopamina según la dosis?', b: ['1 a 3 µg/kg/min: D1 (vasodilatación renal y mesentérica)', '3 a 10 µg/kg/min: β1 (inotrópico y cronotrópico)', 'Más de 10 µg/kg/min: α1 (vasoconstricción)'] },
    { id: 'sm-t11', s: 'catecolaminas', f: '¿Por qué se abandonó la "dosis renal" de dopamina?', b: 'Porque no previene ni mejora la lesión renal aguda y se asocia a más arritmias. La noradrenalina la sustituyó como vasopresor de elección.' },
    { id: 'sm-t12', s: 'catecolaminas', f: '¿Cuál es el inotrópico de elección en choque cardiogénico y qué receptor usa?', b: 'La dobutamina, agonista β1 predominante: aumenta la contractilidad y el gasto cardiaco con ligera vasodilatación β2. Si hay hipotensión grave se combina con noradrenalina.' },
    { id: 'sm-t13', s: 'catecolaminas', f: '¿Qué es el isoproterenol y qué efecto hemodinámico produce?', b: 'Agonista β puro (β1 = β2): sube mucho la frecuencia cardiaca y baja la resistencia periférica y la presión diastólica. Se usa en bradicardia o bloqueo AV refractario y en torsades.' },
    { id: 'sm-t14', s: 'catecolaminas', f: '¿Qué es la reversión de la adrenalina?', b: 'Si antes se dio un bloqueador α (fentolamina), la adrenalina ya no vasoconstriñe y queda solo su efecto β2: la presión arterial baja en lugar de subir. No ocurre con la noradrenalina, que casi no tiene β2.' },
    { id: 'sm-t15', s: 'catecolaminas', f: '¿Qué se hace si se extravasa una infusión de noradrenalina?', b: 'Infiltrar fentolamina (bloqueador α) alrededor de la zona, o aplicar nitroglicerina tópica, para evitar la necrosis isquémica.' },
    { id: 'sm-t16', s: 'selectivos', f: '¿Por qué la fenilefrina produce bradicardia?', b: 'Porque es α1 puro: la vasoconstricción sube la presión y el reflejo barorreceptor responde con descarga vagal. No tiene efecto cardiaco directo.' },
    { id: 'sm-t17', s: 'selectivos', f: '¿Qué es la rinitis medicamentosa y qué fármacos la causan?', b: 'Congestión nasal de rebote por uso de descongestivos tópicos (oximetazolina, xilometazolina) más de 3 a 5 días. Se trata suspendiéndolos y usando esteroide nasal.' },
    { id: 'sm-t18', s: 'selectivos', f: '¿Por qué los agonistas α2 bajan la presión arterial si son simpaticomiméticos?', b: 'Porque el α2 es un receptor inhibitorio: al estimularlo en el tallo cerebral y en la terminal presináptica reducen la liberación de noradrenalina. Su efecto clínico es simpaticolítico.' },
    { id: 'sm-t19', s: 'selectivos', f: 'Efectos adversos característicos de la clonidina', b: ['Sedación y boca seca', 'Bradicardia e hipotensión', 'Hipertensión de rebote grave si se suspende de golpe'] },
    { id: 'sm-t20', s: 'selectivos', f: '¿Qué efectos adversos tiene la alfametildopa?', b: ['Anemia hemolítica con prueba de Coombs directa positiva', 'Hepatitis y elevación de transaminasas', 'Sedación, boca seca, hiperprolactinemia'] },
    { id: 'sm-t21', s: 'selectivos', f: 'Efectos adversos de los agonistas β2', b: ['Temblor fino y nerviosismo', 'Taquicardia y palpitaciones', 'Hipopotasemia', 'Hiperglucemia', 'Calambres y cefalea'] },
    { id: 'sm-t22', s: 'selectivos', f: '¿Por qué un β2 de acción larga nunca va solo en el asma?', b: 'Porque en monoterapia aumenta las exacerbaciones graves y la mortalidad. Siempre debe acompañarse de un corticoide inhalado.' },
    { id: 'sm-t23', s: 'selectivos', f: '¿Qué agonista β2 se usa en hiperpotasemia y por qué?', b: 'El salbutamol nebulizado: β2 activa la bomba Na/K y mete potasio a la célula. Se combina con insulina y glucosa, y con calcio si hay cambios en el electrocardiograma.' },
    { id: 'sm-t24', s: 'selectivos', f: '¿Qué es el mirabegrón y qué ventaja tiene?', b: 'Agonista β3 que relaja el detrusor para la vejiga hiperactiva. No produce los efectos anticolinérgicos de la oxibutinina (boca seca, estreñimiento, confusión), pero puede subir la presión arterial.' },
    { id: 'sm-t25', s: 'selectivos', f: '¿Para qué sirve la midodrina?', b: 'Agonista α1 oral para la hipotensión ortostática neurogénica. No debe tomarse antes de acostarse por el riesgo de hipertensión en decúbito.' },
    { id: 'sm-t26', s: 'selectivos', f: '¿Para qué se usa la dexmedetomidina?', b: 'Agonista α2 para sedación en terapia intensiva y procedimientos: sedación sin depresión respiratoria. Causa bradicardia e hipotensión.' },
    { id: 'sm-t27', s: 'indirectos', f: '¿Cuál es el mecanismo de la cocaína y por qué causa infarto en jóvenes?', b: 'Bloquea el transportador NET: la noradrenalina acumulada produce vasoconstricción coronaria, taquicardia e hipertensión, con aumento de la demanda y trombosis.' },
    { id: 'sm-t28', s: 'indirectos', f: '¿Cómo se trata la intoxicación por cocaína o anfetaminas?', b: ['Benzodiacepinas (reducen la descarga simpática central)', 'Enfriamiento activo si hay hipertermia', 'Nitroglicerina o fentolamina si hay isquemia o hipertensión grave', 'Nunca β-bloqueador solo'] },
    { id: 'sm-t29', s: 'indirectos', f: '¿Qué fármacos se usan en el déficit de atención y cómo actúan?', b: ['Metilfenidato y lisdexanfetamina: liberan e inhiben la recaptación de dopamina y noradrenalina', 'Atomoxetina: inhibidor selectivo del NET, sin potencial de abuso'] },
    { id: 'sm-t30', s: 'usos', f: '¿Cuál es el primer fármaco en anafilaxia y por qué no antihistamínico?', b: 'Adrenalina intramuscular. El antihistamínico y el esteroide no revierten el broncoespasmo ni la hipotensión; son adyuvantes. La demora en dar adrenalina es el principal factor asociado a muerte.' },
    { id: 'sm-t31', s: 'usos', f: '¿Qué simpaticomimético se usa en el croup y cómo?', b: 'Adrenalina nebulizada (vasoconstricción de la mucosa subglótica), junto con dexametasona. Vigilar 2 a 4 horas por efecto de rebote.' },
    { id: 'sm-t32', s: 'usos', f: 'Hipotensión por anestesia espinal: ¿fenilefrina o efedrina?', b: 'Fenilefrina si el paciente está taquicárdico (α1 puro, produce bradicardia refleja). Efedrina si está bradicárdico (acción mixta con efecto β1).' },
    { id: 'sm-t33', s: 'usos', f: '¿Qué se hace en bradicardia sintomática que no responde a atropina?', b: 'Infusión de dopamina, adrenalina o isoproterenol mientras se coloca un marcapasos transcutáneo o transvenoso.' },
    { id: 'sm-t34', s: 'usos', f: '¿Por qué se agrega adrenalina a los anestésicos locales?', b: 'La vasoconstricción α1 reduce la absorción sistémica: el bloqueo dura más, se necesita menos dosis y hay menos toxicidad. No se usa en dedos, nariz, pene u orejas por riesgo de isquemia (concepto en revisión).' }
  ],

  quiz: [
    { id: 'sm-q1', q: 'El vasopresor de primera línea en choque septico es:', o: ['Dopamina', 'Noradrenalina', 'Dobutamina', 'Fenilefrina'], r: 1, exp: 'La noradrenalina tiene mejor perfil de mortalidad y menos arritmias que la dopamina. Se inicia tras la reposición de volumen con meta de presión arterial media de 65 mmHg.' },
    { id: 'sm-q2', q: '¿Cuál es el inotrópico de elección en el choque cardiogénico?', o: ['Fenilefrina', 'Dobutamina', 'Isoproterenol', 'Clonidina'], r: 1, exp: 'La dobutamina es agonista β1 predominante: sube la contractilidad y el gasto. Si hay hipotensión grave se combina con noradrenalina.' },
    { id: 'sm-q3', q: 'La vía y dosis correctas de adrenalina en anafilaxia en un adulto son:', o: ['Subcutánea 0.3 mg', 'Intramuscular en el muslo, 0.5 mg de la solución 1 mg/mL', 'Intravenosa en bolo de 1 mg', 'Inhalada'], r: 1, exp: 'La vía intramuscular en la cara anterolateral del muslo alcanza concentraciones más rápido. El bolo intravenoso de 1 mg se reserva para el paro cardiaco.' },
    { id: 'sm-q4', q: 'Un agonista α1 puro como la fenilefrina produce:', o: ['Taquicardia e hipertensión', 'Hipertensión con bradicardia refleja', 'Hipotensión y taquicardia', 'Broncodilatación'], r: 1, exp: 'No tiene efecto cardiaco directo: la elevación de la presión activa el barorreflejo, que responde con descarga vagal y bradicardia.' },
    { id: 'sm-q5', q: 'La hipopotasemia y el temblor fino tras nebulización se explican por estímulo de:', o: ['α1', 'α2', 'β1', 'β2'], r: 3, exp: 'β2 mete potasio a la célula y produce temblor de músculo esquelético, taquicardia e hiperglucemia.' },
    { id: 'sm-q6', q: 'Un paciente con IMAO come queso añejo y presenta crisis hipertensiva. El mecanismo es:', o: ['La tiramina no se degrada y libera noradrenalina masivamente', 'Bloqueo de receptores α2', 'Inhibición de la COMT', 'Bloqueo del NET'], r: 0, exp: 'La MAO intestinal normalmente destruye la tiramina de la dieta. Inhibida la enzima, la tiramina entra, desplaza la noradrenalina vesicular y produce una descarga adrenérgica.' },
    { id: 'sm-q7', q: 'Si se administra adrenalina a un paciente previamente tratado con fentolamina, la presión arterial:', o: ['Sube más que lo habitual', 'Baja, por el efecto β2 sin oposición', 'No cambia', 'Sube solo la diastólica'], r: 1, exp: 'Es la reversión de la adrenalina: bloqueado el α1, queda la vasodilatación β2. No ocurre con la noradrenalina, que carece de actividad β2 relevante.' },
    { id: 'sm-q8', q: 'La dopamina en dosis de 1 a 3 µg/kg/min actúa sobre receptores:', o: ['α1', 'β1', 'D1', 'β2'], r: 2, exp: 'En dosis baja predomina D1 (vasodilatación renal y mesentérica). Entre 3 y 10 predomina β1 y por arriba de 10, α1.' },
    { id: 'sm-q9', q: '¿Cuál de estos agonistas adrenérgicos BAJA la presión arterial?', o: ['Fenilefrina', 'Clonidina', 'Noradrenalina', 'Efedrina'], r: 1, exp: 'La clonidina es agonista α2: un receptor inhibitorio. Reduce la salida simpática central y la liberación presináptica de noradrenalina.' },
    { id: 'sm-q10', q: 'El uso de oximetazolina nasal por 10 días produce:', o: ['Rinitis atrófica', 'Rinitis medicamentosa (congestión de rebote)', 'Perforación septal', 'Anosmia permanente'], r: 1, exp: 'Tras 3 a 5 días aparece congestión de rebote por regulación a la baja de receptores. Se resuelve suspendiendo el descongestivo y usando esteroide nasal.' },
    { id: 'sm-q11', q: 'Paciente bradicárdico a 38 lpm con hipotensión que no responde a atropina. ¿Qué sigue?', o: ['Adenosina', 'Infusión de dopamina o adrenalina y marcapasos', 'Verapamilo', 'Esmolol'], r: 1, exp: 'Tras la atropina, el algoritmo de bradicardia indica infusión de dopamina, adrenalina o isoproterenol mientras se coloca marcapasos transcutáneo.' },
    { id: 'sm-q12', q: 'La hipotensión ortostática neurogénica se trata con:', o: ['Clonidina', 'Midodrina', 'Propranolol', 'Prazosina'], r: 1, exp: 'La midodrina es un profármaco agonista α1 que vasoconstriñe. Se evita antes de acostarse por hipertensión en decúbito.' },
    { id: 'sm-q13', q: 'Un β2 agonista de acción larga en monoterapia en el asma:', o: ['Es el tratamiento de elección', 'Aumenta el riesgo de exacerbaciones graves y muerte', 'Reemplaza al esteroide inhalado', 'Solo causa temblor'], r: 1, exp: 'Debe acompañarse siempre de corticoide inhalado: el β2 relaja el bronquio pero no toca la inflamación subyacente.' },
    { id: 'sm-q14', q: 'El tratamiento inicial de una emergencia hipertensiva por cocaína es:', o: ['Metoprolol', 'Benzodiacepinas y nitroglicerina o fentolamina', 'Propranolol', 'Atenolol'], r: 1, exp: 'Las benzodiacepinas bajan la descarga simpática central. El β-bloqueo aislado deja la vasoconstricción α1 sin oposición.' },
    { id: 'sm-q15', q: '¿Qué fármaco se infiltra cuando se extravasa noradrenalina?', o: ['Atropina', 'Fentolamina', 'Adrenalina', 'Calcio'], r: 1, exp: 'La fentolamina es un bloqueador α no selectivo: revierte localmente la vasoconstricción y evita la necrosis isquémica.' }
  ],

  casosBanco: ['sna4', 'sna8'],
  casos: [
    { id: 'sm-c1', caso: 'Mujer de 25 años acude al servicio de urgencias 10 minutos después de comer camarones. Tiene urticaria generalizada, edema de labios, disfonía, sibilancias y TA 75/40 mmHg con FC 125 lpm.',
      q: '¿Cuál es la primera acción farmacológica?', o: ['Difenhidramina 50 mg IV', 'Adrenalina 0.5 mg intramuscular en el muslo', 'Hidrocortisona 200 mg IV', 'Salbutamol nebulizado'], r: 1,
      exp: 'La adrenalina es el único fármaco que actúa sobre los tres problemas simultáneos: α1 revierte la vasodilatación y el edema de mucosas, β1 sostiene el gasto cardiaco y β2 abre el bronquio. Todo lo demás es adyuvante y puede darse después. El retraso en aplicarla es el factor más asociado a muerte por anafilaxia.',
      perla: 'Se puede repetir cada 5 a 15 minutos. Si no responde a dos o tres dosis, pensar en infusión intravenosa y en que el paciente tome β-bloqueador (en ese caso se considera glucagón).', ref: 'GPC anafilaxia CENETEC; WAO 2020' },
    { id: 'sm-c2', caso: 'Hombre de 62 años con neumonía y choque septico. Tras 30 mL/kg de cristaloides persiste con TA 78/45 mmHg, presión arterial media de 56 mmHg, lactato de 4.2 mmol/L y gasto urinario bajo.',
      q: '¿Cuál es el vasopresor indicado y la meta?', o: ['Dopamina a dosis renal para proteger el riñón', 'Noradrenalina hasta una presión arterial media de 65 mmHg', 'Dobutamina como primera línea', 'Fenilefrina en bolos'], r: 1,
      exp: 'La noradrenalina es el vasopresor de primera línea en el choque septico: α1 corrige la vasodilatación patológica y su componente β1 mantiene el gasto. La meta inicial es una presión arterial media de 65 mmHg. La "dosis renal" de dopamina no protege el riñón y aumenta las arritmias.',
      perla: 'Si con dosis crecientes de noradrenalina no se alcanza la meta, se agrega vasopresina (ahorradora de catecolaminas) y se valora hidrocortisona.', ref: 'Surviving Sepsis Campaign 2021' },
    { id: 'sm-c3', caso: 'Niño de 2 años con tos traqueal, estridor inspiratorio en reposo y tiraje supraesternal desde hace un día, afebril, con buen estado general. Se diagnostica laringotraqueítis moderada.',
      q: '¿Qué simpaticomimético está indicado y con qué objetivo?', o: ['Salbutamol inhalado para broncodilatar', 'Adrenalina nebulizada para reducir el edema subglótico', 'Fenilefrina oral como descongestivo', 'Dobutamina intravenosa'], r: 1,
      exp: 'El problema del croup es el edema de la mucosa subglótica, no el broncoespasmo. La adrenalina nebulizada produce vasoconstricción α1 local y reduce ese edema en minutos. Siempre se acompaña de dexametasona, que es la que cambia el curso, y se vigila al niño 2 a 4 horas por el efecto de rebote.',
      perla: 'El salbutamol no sirve en croup: el músculo liso bronquial no es el problema.', ref: 'GPC laringotraqueítis CENETEC' },
    { id: 'sm-c4', caso: 'Mujer de 70 años con enfermedad renal crónica llega con potasio de 7.1 mEq/L y ondas T picudas en el electrocardiograma.',
      q: '¿Qué simpaticomimético forma parte del manejo y por qué?', o: ['Fenilefrina, porque sube la presión', 'Salbutamol nebulizado, porque β2 mete potasio a la célula', 'Adrenalina, porque estimula α1', 'Dobutamina, porque mejora el gasto renal'], r: 1,
      exp: 'El salbutamol nebulizado en dosis altas activa la bomba Na/K vía β2 y desplaza potasio al interior de la célula en 30 minutos. Se combina con insulina más glucosa (mismo mecanismo) y con gluconato de calcio para estabilizar la membrana cardiaca. Nada de esto elimina potasio: para eso hacen falta diuréticos, resinas o diálisis.',
      perla: 'La secuencia mental: calcio protege, insulina y salbutamol desplazan, diurético y diálisis eliminan.', ref: 'Katzung, cap. 9; GPC hiperpotasemia' },
    { id: 'sm-c5', caso: 'Hombre de 45 años en tratamiento con fenelzina por depresión resistente. Acude a una cena y consume queso manchego, vino tinto y embutidos. Dos horas después presenta cefalea occipital intensa, rigidez de cuello, diaforesis y TA 220/130 mmHg.',
      q: '¿Cuál es el mecanismo y qué fármaco es adecuado?', o: ['Síndrome serotoninérgico; ciproheptadina', 'Crisis hipertensiva por tiramina; fentolamina o nitroprusiato', 'Feocromocitoma; propranolol', 'Crisis anticolinérgica; fisostigmina'], r: 1,
      exp: 'La fenelzina es un IMAO no selectivo e irreversible. La tiramina de los alimentos añejados, que normalmente destruye la MAO intestinal, pasa íntegra, entra a la terminal y desplaza la noradrenalina vesicular: descarga adrenérgica masiva. Se trata con un vasodilatador de acción rápida como fentolamina (bloqueo α) o nitroprusiato.',
      perla: 'Los IMAO exigen dieta baja en tiramina y tienen interacciones graves con ISRS (síndrome serotoninérgico), meperidina y simpaticomiméticos indirectos.', ref: 'Goodman & Gilman, cap. 12 y 15' },
    { id: 'sm-c6', caso: 'Mujer de 34 años recibe bloqueo espinal para cesárea. Minutos después presenta TA 80/45 mmHg con FC 110 lpm, náusea y mareo. El feto muestra desaceleraciones.',
      q: '¿Qué vasopresor es preferible en este escenario?', o: ['Efedrina, porque sube la frecuencia', 'Fenilefrina, porque es α1 puro y la paciente ya está taquicárdica', 'Dobutamina', 'Isoproterenol'], r: 1,
      exp: 'El bloqueo simpático de la anestesia espinal produce vasodilatación. La fenilefrina restaura la resistencia periférica por α1 y, por barorreflejo, baja la frecuencia elevada; además preserva mejor el pH fetal que la efedrina. Si la paciente estuviera bradicárdica, la efedrina (acción mixta con componente β1) sería la mejor opción.',
      perla: 'Antes se evitaba la fenilefrina por miedo a la perfusión uterina; los estudios demostraron mejor equilibrio ácido-base fetal con fenilefrina que con efedrina.', ref: 'Katzung, cap. 9; guías de anestesia obstétrica' }
  ]
};
