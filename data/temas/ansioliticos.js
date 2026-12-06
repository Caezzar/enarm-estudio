/* Tema: Ansiolíticos, hipnóticos e insomnio.
   Fuentes: Katzung, 16.ª ed., cap. 22; Goodman & Gilman, 14.ª ed., cap. 19; GPC insomnio CENETEC. */
window.TEMAS = window.TEMAS || {};
window.TEMAS.ansioliticos = {
  id: 'ansioliticos', modulo: 'm3', nombre: 'Ansiolíticos, hipnóticos e insomnio', color: '#7950f2',
  intro: 'Las benzodiacepinas abren una sola puerta —el receptor GABA-A— y de ahí sale todo: ansiólisis, sueño, relajación muscular, anticonvulsión y amnesia. El examen pregunta cuál elegir según su vida media, cómo se retiran, por qué no deben darse al anciano y qué hacer en la intoxicación y en la abstinencia alcohólica.',
  mapa: { centro: 'Ansiolíticos e hipnóticos', sub: 'Casi todos actúan en el receptor GABA-A', ramas: [
    { t: 'Benzodiacepinas', s: 'aumentan la frecuencia de apertura', c: '#7950f2', hijos: ['**Corta**: midazolam, triazolam', '**Intermedia**: lorazepam, alprazolam, clonazepam', '**Larga**: diazepam, clordiazepóxido', '5 efectos: ansiólisis, sueño, relajación, anticonvulsión, amnesia'] },
    { t: 'Fármacos Z', s: 'selectivos de la subunidad α1', c: '#0c8599', hijos: ['**Zolpidem, zopiclona, zaleplón**', 'Solo hipnóticos: no relajan ni anticonvulsionan', 'Menos tolerancia y dependencia', 'Parasomnias y conducta compleja del sueño'] },
    { t: 'Sin GABA', s: 'sin dependencia', c: '#2f9e44', hijos: ['**Buspirona**: agonista parcial 5-HT1A, tarda 2 semanas', '**ISRS e IRSN**: tratamiento de fondo de la ansiedad', '**Propranolol**: síntomas físicos, ansiedad de desempeño', '**Melatonina y ramelteón**: trastornos del ritmo'] },
    { t: 'Antídoto y riesgos', s: 'lo que preguntan', c: '#e03131', hijos: ['**Flumazenil**: antagonista competitivo', 'No usarlo si hay dependencia o tricíclicos (convulsiones)', 'Depresión respiratoria si se suman opioides o alcohol', 'Abstinencia: convulsiones y delirium'] },
    { t: 'Insomnio', s: 'primero sin fármacos', c: '#f08c00', hijos: ['**Terapia cognitivo-conductual**: primera línea', 'Higiene del sueño y restricción de tiempo en cama', 'Fármaco: dosis mínima, menos de 4 semanas', 'Criterios de Beers: evitarlas en mayores de 65 años'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 22',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 19',
    'GPC Diagnóstico y tratamiento del insomnio en el adulto, CENETEC'
  ],
  secciones: [
    { id: 'benzo', titulo: 'Benzodiacepinas: un receptor, cinco efectos',
      esencial: 'Se unen a un sitio del receptor GABA-A y aumentan la **frecuencia** con que se abre el canal de cloro cuando hay GABA (los barbitúricos aumentan la **duración**). No abren el canal por sí solas, y de ahí su techo de seguridad: solas casi no matan, pero con alcohol u opioides sí.',
      bloques: [
        { fig: 'benzodiacepinas', pie: 'El receptor GABA-A y quién se sienta en cada sitio: benzodiacepinas, fármacos Z, barbitúricos, alcohol y propofol.' },
        { ficha: { t: 'Benzodiacepinas', sub: 'Diazepam, lorazepam, midazolam, alprazolam, clonazepam', ic: 'cerebro', c: '#7950f2', org: ['cerebro', 'pulmon'], filas: [
          ['Mecanismo', 'Moduladores alostéricos positivos del receptor GABA-A: aumentan la **frecuencia** de apertura del canal de cloro. Necesitan GABA para actuar'],
          ['Cinco efectos', '**Ansiólisis, hipnosis, relajación muscular, anticonvulsión y amnesia anterógrada**'],
          ['Cuándo usarlas', 'Crisis de ansiedad y pánico (a corto plazo), insomnio (menos de 4 semanas), estado epiléptico, abstinencia alcohólica, sedación para procedimientos, espasticidad, premedicación'],
          ['Efectos adversos', 'Somnolencia, deterioro cognitivo, caídas y fracturas en el anciano, amnesia, tolerancia y dependencia, depresión respiratoria si se combinan con opioides o alcohol'],
          ['Antídoto', '**Flumazenil**, antagonista competitivo del sitio benzodiacepínico']
        ] } },
        { tabla: { cab: ['Duración', 'Fármacos', 'Para qué sirven', 'Riesgo'], filas: [
          ['Corta', 'Midazolam, triazolam', 'Sedación para procedimientos e inducción del sueño', 'Amnesia marcada, rebote de ansiedad y dependencia rápida'],
          ['Intermedia', 'Lorazepam, alprazolam, clonazepam, oxazepam, temazepam', 'Ansiedad, pánico, estado epiléptico (lorazepam), abstinencia', 'Alprazolam: el de mayor potencial adictivo y peor retirada'],
          ['Larga', 'Diazepam, clordiazepóxido, flurazepam', 'Abstinencia alcohólica, espasticidad, crisis convulsivas', 'Acumulación y sedación residual, sobre todo en el anciano'] ] } },
        { mnemo: '**LOT** son las que **no pasan por el hígado en fase I**: **L**orazepam, **O**xazepam y **T**emazepam se conjugan directamente con glucurónido, así que son las elegidas en **hepatopatía y en el anciano**. El lorazepam además se absorbe bien por vía intramuscular, a diferencia del diazepam.' },
        { ojo: 'El **diazepam intramuscular se absorbe de forma errática**: si no hay vía intravenosa, se usa lorazepam intramuscular, midazolam intramuscular o intranasal, o diazepam rectal. Es una pregunta frecuente en crisis convulsivas sin acceso venoso.' },
        { p: '**Barbitúricos.** Aumentan la **duración** de apertura del canal y, a dosis altas, lo abren sin GABA: por eso no tienen techo y su índice terapéutico es bajo. Son potentes **inductores del CYP450** y están contraindicados en la porfiria. Hoy quedan el fenobarbital (crisis neonatales, estado epiléptico refractario) y el tiopental.' }
      ] },
    { id: 'z-otros', titulo: 'Fármacos Z, buspirona y lo que no da dependencia',
      esencial: 'Los fármacos Z (zolpidem, zopiclona, zaleplón) son selectivos de la subunidad α1: solo dan sueño, no relajan ni anticonvulsionan, y producen menos tolerancia. La buspirona es el ansiolítico sin dependencia, pero tarda 2 semanas, así que no sirve para una crisis.',
      bloques: [
        { tabla: { cab: ['Fármaco', 'Mecanismo', 'Cuándo se usa', 'Dato clave'], filas: [
          ['Zolpidem', 'Agonista selectivo α1 del GABA-A', 'Insomnio de inicio del sueño', '**Conductas complejas del sueño**: sonambulismo, comer o conducir dormido. Mayor efecto en mujeres (dosis menor)'],
          ['Zopiclona y eszopiclona', 'Agonista α1', 'Insomnio de mantenimiento', 'Sabor metálico característico'],
          ['Zaleplón', 'Agonista α1, vida media muy corta', 'Despertares de madrugada', 'Se puede tomar aún con 4 horas por delante'],
          ['Buspirona', 'Agonista parcial 5-HT1A', 'Ansiedad generalizada crónica, sobre todo en paciente con adicciones', '**Tarda 1 a 2 semanas**: no sirve para una crisis. No da dependencia, sedación ni depresión respiratoria'],
          ['ISRS e IRSN', 'Inhiben recaptación', '**Tratamiento de fondo** de ansiedad generalizada, pánico, fobia social y estrés postraumático', 'Son la primera línea a largo plazo; la benzodiacepina solo cubre las primeras semanas'],
          ['Propranolol', 'β-bloqueador', 'Ansiedad de desempeño (hablar en público), temblor, palpitaciones', 'Quita los síntomas físicos, no la angustia'],
          ['Hidroxicina', 'Antihistamínico H1', 'Ansiedad con insomnio cuando se quiere evitar benzodiacepinas', 'Sedante y anticolinérgica; prolonga el QT'],
          ['Melatonina y ramelteón', 'Agonistas MT1 y MT2', 'Trastornos del ritmo circadiano, trabajo por turnos, jet lag, anciano', 'Sin dependencia; efecto modesto en el insomnio común'],
          ['Suvorexant y lemborexant', 'Antagonistas de orexina', 'Insomnio de mantenimiento', 'Somnolencia diurna; alternativa sin GABA']
        ] } },
        { ojo: 'Pregunta clásica: paciente con **ansiedad generalizada y antecedente de alcoholismo o adicción**. La respuesta no es una benzodiacepina, sino **buspirona** o un **ISRS**, precisamente porque no producen dependencia.' },
        { flujo: [
          { e: 'Paso 1', t: 'Tratar la ansiedad de fondo', d: 'ISRS o IRSN (sertralina, escitalopram, venlafaxina) más terapia cognitivo-conductual: es el tratamiento a largo plazo.', c: '#2f9e44' },
          { e: 'Paso 2', t: 'Cubrir las primeras semanas', d: 'Una benzodiacepina mientras el ISRS hace efecto (2 a 4 semanas), con fecha de retiro desde el inicio.', c: '#0c8599' },
          { e: 'Paso 3', t: 'Crisis de pánico aguda', d: 'Alprazolam o lorazepam, dosis única, además de tranquilizar y explicar. No es tratamiento de mantenimiento.', c: '#f59f00' },
          { e: 'Paso 4', t: 'Retirar', d: 'Reducción lenta de 10 a 25 % cada 1 o 2 semanas; conviene pasar de una de vida media corta a una larga para suavizar la retirada.', c: '#7950f2' }
        ] }
      ] },
    { id: 'riesgos', titulo: 'Intoxicación, abstinencia e insomnio',
      esencial: 'Intoxicación: somnolencia, ataxia, nistagmo y habla arrastrada con pupilas normales; el soporte es lo esencial y el flumazenil se reserva. Abstinencia: ansiedad, temblor, insomnio y hasta convulsiones y delirium, igual que la del alcohol, porque el mecanismo es el mismo.',
      bloques: [
        { tabla: { cab: ['Situación', 'Cómo se ve', 'Qué hacer'], filas: [
          ['Intoxicación por benzodiacepinas', 'Somnolencia, ataxia, nistagmo, disartria; pupilas normales y respiración conservada si están solas', 'Soporte y vigilancia. **Flumazenil** solo en sobredosis aislada en paciente sin dependencia ni convulsiones'],
          ['Benzodiacepina + opioide o alcohol', 'Depresión respiratoria real, miosis si hay opioide', 'Vía aérea y ventilación; naloxona si hay opioide'],
          ['Abstinencia', 'Ansiedad, insomnio de rebote, temblor, sudoración, taquicardia, **convulsiones** y delirium; es peor con las de vida media corta', 'Reinstalar y retirar lentamente; nunca suspender de golpe'],
          ['Uso crónico en el anciano', 'Caídas, fracturas, confusión, deterioro cognitivo, accidentes de tránsito', 'Están en los **criterios de Beers**: deprescribir con reducción gradual']
        ] } },
        { ojo: 'El **flumazenil puede provocar convulsiones** en pacientes con uso crónico de benzodiacepinas (abstinencia brusca) o con coingesta de tricíclicos, al desenmascarar su efecto proconvulsivo. Por eso en la mayoría de las sobredosis mixtas la respuesta correcta es soporte ventilatorio, no antídoto.' },
        { ficha: { t: 'Abstinencia alcohólica', sub: 'Dónde las benzodiacepinas sí son el tratamiento', ic: 'cerebro', c: '#0c8599', org: ['cerebro'], filas: [
          ['Por qué funcionan', 'El alcohol también potencia el GABA-A: una benzodiacepina sustituye su efecto y previene convulsiones y delirium'],
          ['Qué se usa', '**Diazepam o clordiazepóxido** (vida media larga, retirada más suave); **lorazepam u oxazepam** si hay hepatopatía o es un anciano'],
          ['Cómo se dosifica', 'Por síntomas, con escala **CIWA-Ar**, en lugar de esquema fijo'],
          ['Qué agregar', '**Tiamina antes de la glucosa** para prevenir encefalopatía de Wernicke; folato, magnesio y corrección de electrolitos'],
          ['Ojo', 'El delirium tremens aparece a las 48 a 96 horas y es mortal sin tratamiento. Los antipsicóticos solo se añaden si hay alucinaciones, nunca en lugar de la benzodiacepina']
        ] } },
        { flujo: [
          { e: 'Paso 1', t: 'Insomnio: buscar la causa', d: 'Depresión, ansiedad, apnea del sueño, dolor, cafeína, alcohol, nicotina, fármacos (esteroides, β-agonistas), síndrome de piernas inquietas.', c: '#f59f00' },
          { e: 'Paso 2', t: 'Terapia cognitivo-conductual', d: 'Es la primera línea: control de estímulos, restricción del tiempo en cama, higiene del sueño. Más eficaz a largo plazo que cualquier fármaco.', c: '#2f9e44' },
          { e: 'Paso 3', t: 'Fármaco solo si hace falta', d: 'Dosis mínima y menos de 4 semanas: fármaco Z o benzodiacepina de vida media corta. Trazodona o mirtazapina si además hay depresión.', c: '#0c8599' },
          { e: 'Paso 4', t: 'Anciano', d: 'Evitar benzodiacepinas y fármacos Z (Beers). Preferir medidas no farmacológicas, melatonina o dosis bajas de trazodona.', c: '#7950f2' }
        ] }
      ] }
  ],

  tarjetas: [
    { id: 'bz-t1', s: 'benzo', f: '¿Cuál es el mecanismo de las benzodiacepinas?', b: 'Son moduladores alostéricos positivos del receptor GABA-A: aumentan la frecuencia de apertura del canal de cloro. Necesitan GABA para actuar, por eso tienen techo de seguridad.' },
    { id: 'bz-t2', s: 'benzo', f: '¿Qué diferencia a los barbitúricos de las benzodiacepinas en el receptor GABA-A?', b: 'Los barbitúricos aumentan la duración de apertura del canal y a dosis altas lo abren sin GABA: no tienen techo, de ahí su bajo índice terapéutico.' },
    { id: 'bz-t3', s: 'benzo', f: '¿Cuáles son los cinco efectos de las benzodiacepinas?', b: ['Ansiólisis', 'Hipnosis', 'Relajación muscular', 'Anticonvulsión', 'Amnesia anterógrada'] },
    { id: 'bz-t4', s: 'benzo', f: '¿Qué benzodiacepinas se prefieren en hepatopatía y en el anciano?', b: 'Lorazepam, oxazepam y temazepam (LOT): se conjugan directamente con glucurónido, sin metabolismo oxidativo de fase I ni metabolitos activos.' },
    { id: 'bz-t5', s: 'benzo', f: '¿Por qué no se usa diazepam intramuscular?', b: 'Porque su absorción intramuscular es errática. Sin vía intravenosa se usa lorazepam intramuscular, midazolam intramuscular o intranasal, o diazepam rectal.' },
    { id: 'bz-t6', s: 'benzo', f: '¿Cuál es la benzodiacepina de elección en el estado epiléptico?', b: 'Lorazepam intravenoso por su duración de acción cerebral más prolongada; si no hay vía, midazolam intramuscular o diazepam rectal.' },
    { id: 'bz-t7', s: 'benzo', f: '¿Qué benzodiacepina tiene mayor potencial adictivo?', b: 'El alprazolam: inicio rápido, vida media intermedia y rebote de ansiedad entre dosis, con un síndrome de retirada particularmente difícil.' },
    { id: 'bz-t8', s: 'benzo', f: '¿Qué caracteriza a los barbitúricos además de su mecanismo?', b: 'Son potentes inductores del CYP450, están contraindicados en la porfiria y tienen índice terapéutico bajo. Hoy solo quedan fenobarbital y tiopental.' },
    { id: 'bz-t9', s: 'benzo', f: '¿Cuánto tiempo se recomienda usar una benzodiacepina para insomnio o ansiedad?', b: 'Menos de 4 semanas, en la dosis mínima eficaz y con plan de retiro desde el inicio, por tolerancia y dependencia.' },
    { id: 'bz-t10', s: 'z-otros', f: '¿En qué se diferencian los fármacos Z de las benzodiacepinas?', b: 'Son selectivos de la subunidad α1: solo hipnóticos, sin efecto relajante muscular ni anticonvulsivo, con menos tolerancia y dependencia.' },
    { id: 'bz-t11', s: 'z-otros', f: '¿Cuál es el efecto adverso característico del zolpidem?', b: 'Conductas complejas del sueño: sonambulismo, comer o incluso conducir dormido, con amnesia del episodio. Obliga a suspenderlo.' },
    { id: 'bz-t12', s: 'z-otros', f: '¿Cuál es el mecanismo y la limitación de la buspirona?', b: 'Agonista parcial 5-HT1A. Tarda 1 a 2 semanas en hacer efecto, así que no sirve para una crisis de ansiedad; a cambio no da dependencia, sedación ni depresión respiratoria.' },
    { id: 'bz-t13', s: 'z-otros', f: '¿Qué ansiolítico se elige en un paciente con antecedente de adicción?', b: 'Buspirona o un ISRS: no producen dependencia. Las benzodiacepinas se evitan en ese perfil.' },
    { id: 'bz-t14', s: 'z-otros', f: '¿Cuál es el tratamiento de fondo de la ansiedad generalizada?', b: 'ISRS o IRSN más terapia cognitivo-conductual. La benzodiacepina solo cubre las primeras 2 a 4 semanas mientras el antidepresivo actúa.' },
    { id: 'bz-t15', s: 'z-otros', f: '¿Para qué sirve el propranolol en la ansiedad?', b: 'Para los síntomas físicos de la ansiedad de desempeño (temblor, palpitaciones, sudoración), como hablar en público. No quita la angustia.' },
    { id: 'bz-t16', s: 'z-otros', f: '¿Qué opciones no gabaérgicas existen para el insomnio?', b: ['Melatonina y ramelteón (agonistas MT1 y MT2)', 'Trazodona en dosis bajas', 'Mirtazapina si hay depresión', 'Antagonistas de orexina: suvorexant, lemborexant', 'Hidroxicina'] },
    { id: 'bz-t17', s: 'z-otros', f: '¿Cómo se retira una benzodiacepina de uso crónico?', b: 'Reducción de 10 a 25 % cada 1 o 2 semanas, pasando antes de una de vida media corta a una larga (diazepam) para suavizar los síntomas.' },
    { id: 'bz-t18', s: 'riesgos', f: '¿Cómo se ve la intoxicación por benzodiacepinas solas?', b: 'Somnolencia, ataxia, nistagmo y disartria, con pupilas normales y respiración conservada. La depresión respiratoria aparece al sumar alcohol u opioides.' },
    { id: 'bz-t19', s: 'riesgos', f: '¿Cuál es el antídoto de las benzodiacepinas y cuándo NO se usa?', b: 'Flumazenil, antagonista competitivo. No se usa si hay dependencia (abstinencia y convulsiones), antecedente de epilepsia o coingesta de tricíclicos.' },
    { id: 'bz-t20', s: 'riesgos', f: '¿Cómo es la abstinencia de benzodiacepinas?', b: 'Ansiedad, insomnio de rebote, temblor, sudoración, taquicardia, hipersensibilidad sensorial y, en casos graves, convulsiones y delirium. Es peor con las de vida media corta.' },
    { id: 'bz-t21', s: 'riesgos', f: '¿Por qué las benzodiacepinas están en los criterios de Beers?', b: 'Porque en mayores de 65 años aumentan caídas, fracturas, confusión, deterioro cognitivo y accidentes de tránsito. Se recomienda deprescribir de forma gradual.' },
    { id: 'bz-t22', s: 'riesgos', f: '¿Qué benzodiacepinas se usan en la abstinencia alcohólica?', b: 'Diazepam o clordiazepóxido (vida media larga, retirada más suave); lorazepam u oxazepam si hay hepatopatía o es un anciano.' },
    { id: 'bz-t23', s: 'riesgos', f: '¿Cómo se dosifican las benzodiacepinas en la abstinencia alcohólica?', b: 'Por síntomas, usando la escala CIWA-Ar, en lugar de un esquema fijo. Se agrega tiamina antes de la glucosa, además de folato y magnesio.' },
    { id: 'bz-t24', s: 'riesgos', f: '¿Cuándo aparece el delirium tremens y cómo se trata?', b: 'A las 48 a 96 horas de la última copa. Tratamiento: benzodiacepinas en dosis altas tituladas, soporte y tiamina; los antipsicóticos solo se agregan si hay alucinaciones.' },
    { id: 'bz-t25', s: 'riesgos', f: '¿Cuál es el tratamiento de primera línea del insomnio crónico?', b: 'La terapia cognitivo-conductual para el insomnio (control de estímulos, restricción de tiempo en cama, higiene del sueño): más eficaz a largo plazo que cualquier fármaco.' },
    { id: 'bz-t26', s: 'riesgos', f: '¿Qué hay que descartar antes de tratar un insomnio con fármacos?', b: ['Depresión y ansiedad', 'Apnea obstructiva del sueño', 'Dolor crónico', 'Cafeína, alcohol, nicotina', 'Fármacos: esteroides, β-agonistas, estimulantes', 'Síndrome de piernas inquietas'] },
    { id: 'bz-t27', s: 'riesgos', f: '¿Qué hipnótico se prefiere en un anciano con insomnio?', b: 'Ninguno gabaérgico de primera intención: medidas no farmacológicas, melatonina o dosis bajas de trazodona. Se evitan benzodiacepinas y fármacos Z.' },
    { id: 'bz-t28', s: 'riesgos', f: '¿Por qué es peligrosa la combinación de benzodiacepina con opioide?', b: 'Porque suman depresión respiratoria por mecanismos distintos y es una causa frecuente de muerte por sobredosis. Lleva advertencia en ficha técnica.' },
    { id: 'bz-t29', s: 'riesgos', f: '¿Qué benzodiacepina se usa como relajante muscular en espasticidad?', b: 'Diazepam, por su efecto relajante y su vida media larga. Alternativas: baclofeno, tizanidina, ciclobenzaprina.' },
    { id: 'bz-t30', s: 'riesgos', f: '¿Son seguras las benzodiacepinas en el embarazo?', b: 'No se recomiendan: se asocian a síndrome del lactante hipotónico y a abstinencia neonatal si se usan cerca del parto. Se prefieren alternativas no farmacológicas o ISRS.' }
  ],

  quiz: [
    { id: 'bz-q1', q: 'Las benzodiacepinas actúan en el receptor GABA-A aumentando:', o: ['La duración de apertura del canal de cloro', 'La frecuencia de apertura del canal de cloro', 'La conductancia al sodio', 'La síntesis de GABA'], r: 1, exp: 'Las benzodiacepinas aumentan la frecuencia; los barbitúricos, la duración. De ahí que las benzodiacepinas tengan techo y los barbitúricos no.' },
    { id: 'bz-q2', q: '¿Qué benzodiacepina se prefiere en un paciente con cirrosis?', o: ['Diazepam', 'Clordiazepóxido', 'Lorazepam', 'Midazolam'], r: 2, exp: 'Lorazepam, oxazepam y temazepam solo requieren glucuronidación, sin metabolismo oxidativo ni metabolitos activos.' },
    { id: 'bz-q3', q: 'Paciente con crisis convulsiva prolongada y sin acceso venoso. La mejor opción es:', o: ['Diazepam intramuscular', 'Midazolam intramuscular o intranasal', 'Fenitoína oral', 'Esperar el acceso venoso'], r: 1, exp: 'El diazepam intramuscular se absorbe de forma errática. El midazolam intramuscular o intranasal tiene absorción confiable y rápida.' },
    { id: 'bz-q4', q: 'El efecto adverso característico del zolpidem es:', o: ['Sabor metálico', 'Conductas complejas del sueño', 'Hipertensión', 'Priapismo'], r: 1, exp: 'Sonambulismo, comer o conducir dormido con amnesia del episodio. Obliga a suspender el fármaco; el sabor metálico es de la zopiclona.' },
    { id: 'bz-q5', q: 'Mujer de 30 años con ansiedad generalizada y antecedente de dependencia al alcohol. El tratamiento más adecuado es:', o: ['Alprazolam', 'Buspirona o un ISRS', 'Diazepam en horario fijo', 'Zolpidem'], r: 1, exp: 'Ninguno de los dos produce dependencia, a diferencia de las benzodiacepinas, que están contraindicadas de forma relativa en este perfil.' },
    { id: 'bz-q6', q: 'El flumazenil debe evitarse cuando:', o: ['Se trata de una sobredosis aislada en paciente sin tratamiento previo', 'Hay dependencia a benzodiacepinas o coingesta de tricíclicos', 'El paciente está somnoliento', 'Hay hipotensión leve'], r: 1, exp: 'Puede desencadenar convulsiones por abstinencia brusca o al desenmascarar el efecto proconvulsivo de los tricíclicos.' },
    { id: 'bz-q7', q: 'La principal limitación de la buspirona es:', o: ['Producir dependencia', 'Tardar 1 a 2 semanas en hacer efecto', 'Causar depresión respiratoria', 'Prolongar el QT'], r: 1, exp: 'Por eso no sirve para una crisis de ansiedad, donde se requiere una benzodiacepina de inicio rápido.' },
    { id: 'bz-q8', q: 'En la abstinencia alcohólica, el tratamiento de elección es:', o: ['Haloperidol', 'Benzodiacepinas tituladas por síntomas (CIWA-Ar)', 'Fenitoína', 'Clonidina'], r: 1, exp: 'Sustituyen el efecto gabaérgico del alcohol y previenen convulsiones y delirium. El haloperidol solo se agrega si hay alucinaciones.' },
    { id: 'bz-q9', q: 'Antes de administrar glucosa a un paciente alcohólico hay que dar:', o: ['Piridoxina', 'Tiamina', 'Ácido fólico', 'Cianocobalamina'], r: 1, exp: 'Para prevenir la encefalopatía de Wernicke, que la carga de glucosa puede precipitar al consumir las reservas de tiamina.' },
    { id: 'bz-q10', q: 'El tratamiento de primera línea del insomnio crónico es:', o: ['Zolpidem', 'Terapia cognitivo-conductual para el insomnio', 'Clonazepam', 'Melatonina'], r: 1, exp: 'Tiene mayor eficacia sostenida que los fármacos y no genera tolerancia ni dependencia; los fármacos son adyuvantes breves.' },
    { id: 'bz-q11', q: '¿Cuál de las siguientes NO es un efecto de las benzodiacepinas?', o: ['Relajación muscular', 'Anticonvulsión', 'Analgesia', 'Amnesia anterógrada'], r: 2, exp: 'No tienen efecto analgésico: pueden reducir la angustia asociada al dolor, pero no el dolor en sí.' },
    { id: 'bz-q12', q: 'Hombre de 78 años en tratamiento crónico con clonazepam presenta caídas repetidas y confusión. La conducta correcta es:', o: ['Subir la dosis para mejorar el sueño', 'Suspender bruscamente el fármaco', 'Deprescribir con reducción gradual y medidas no farmacológicas', 'Cambiar a alprazolam'], r: 2, exp: 'Están en los criterios de Beers por caídas y deterioro cognitivo, pero suspenderlas de golpe puede provocar convulsiones: la retirada es gradual.' },
    { id: 'bz-q13', q: 'La benzodiacepina de elección en el estado epiléptico por vía intravenosa es:', o: ['Diazepam', 'Lorazepam', 'Midazolam', 'Clonazepam'], r: 1, exp: 'El lorazepam tiene menor redistribución desde el cerebro, por lo que su efecto anticonvulsivo dura más que el del diazepam.' },
    { id: 'bz-q14', q: 'Los barbitúricos están contraindicados en:', o: ['Epilepsia', 'Porfiria', 'Insomnio', 'Ansiedad'], r: 1, exp: 'Inducen la ALA-sintasa y pueden desencadenar una crisis porfírica. Además son potentes inductores del CYP450.' },
    { id: 'bz-q15', q: 'La combinación con mayor riesgo de muerte por depresión respiratoria es:', o: ['Benzodiacepina con ISRS', 'Benzodiacepina con opioide', 'Benzodiacepina con metformina', 'Benzodiacepina con buspirona'], r: 1, exp: 'Deprimen la respiración por mecanismos distintos y su suma es una causa frecuente de muerte por sobredosis; lleva advertencia en ficha técnica.' }
  ],

  casosBanco: [],
  casos: [
    { id: 'bz-c1', caso: 'Hombre de 55 años, bebedor de un litro de destilado diario, ingresa por fractura y lleva 36 horas sin beber. Presenta temblor, diaforesis, FC 118 lpm, TA 160/95 mmHg, ansiedad intensa y alucinaciones visuales incipientes.',
      q: '¿Cuál es el manejo?', o: ['Haloperidol intravenoso y observación', 'Diazepam o clordiazepóxido titulado por escala CIWA-Ar, más tiamina', 'Fenitoína profiláctica', 'Propranolol y clonidina'], r: 1,
      exp: 'La abstinencia alcohólica se trata con benzodiacepinas, que sustituyen el efecto gabaérgico del alcohol y previenen convulsiones y delirium tremens. La dosificación guiada por síntomas con CIWA-Ar es superior al esquema fijo. Se agrega tiamina antes de cualquier carga de glucosa, además de folato, magnesio y corrección de electrolitos. El haloperidol solo se añade si las alucinaciones persisten, nunca en lugar de la benzodiacepina, porque baja el umbral convulsivo.',
      perla: 'Si hay hepatopatía avanzada o es un anciano, se usa lorazepam u oxazepam, que no requieren oxidación hepática.', ref: 'Katzung, cap. 23' },
    { id: 'bz-c2', caso: 'Mujer de 24 años llega a urgencias somnolienta tras ingerir un frasco de clonazepam. Está arrousable al estímulo verbal, con nistagmo y disartria, pupilas de 3 mm reactivas, FC 76 lpm, saturación de 96 % al aire ambiente. No refiere otras ingestas ni toma otros fármacos.',
      q: '¿Cuál es la conducta inicial?', o: ['Flumazenil en bolo de inmediato', 'Soporte, vigilancia de la vía aérea y observación', 'Lavado gástrico y carbón activado forzado', 'Naloxona empírica'], r: 1,
      exp: 'Las benzodiacepinas solas raramente producen depresión respiratoria significativa porque necesitan GABA para actuar: la mayoría de las intoxicaciones aisladas se resuelven con soporte y vigilancia. El flumazenil se reserva para casos seleccionados con depresión respiratoria en pacientes sin uso crónico, sin antecedente de epilepsia y sin sospecha de coingesta de proconvulsivos, porque puede desencadenar convulsiones y tiene vida media más corta que la benzodiacepina (riesgo de resedación).',
      perla: 'Si hubiera miosis puntiforme y bradipnea, hay que pensar en opioide coingerido y dar naloxona.', ref: 'Goodman & Gilman, cap. 19' },
    { id: 'bz-c3', caso: 'Mujer de 34 años con trastorno de ansiedad generalizada de 2 años. Se inicia sertralina y, por la intensidad de los síntomas, también alprazolam. A las 6 semanas está mucho mejor y pregunta si puede dejar de golpe el alprazolam, que toma tres veces al día.',
      q: '¿Qué le indicas?', o: ['Suspenderlo ese día, ya que el ISRS cubre el cuadro', 'Reducirlo de forma gradual, con posible cambio previo a diazepam', 'Mantenerlo de por vida', 'Duplicar la sertralina y suspender el alprazolam de golpe'], r: 1,
      exp: 'Tras 6 semanas de uso regular ya existe dependencia fisiológica. Una suspensión brusca puede producir ansiedad de rebote, insomnio, temblor y hasta convulsiones, sobre todo con el alprazolam, de vida media intermedia y rebote entre dosis. Se reduce 10 a 25 % cada 1 o 2 semanas, y a menudo se cambia primero a una benzodiacepina de vida media larga para suavizar la retirada. El ISRS ya instalado es el tratamiento de fondo.',
      perla: 'Lo ideal es poner fecha de retiro desde el día en que se prescribe la benzodiacepina.', ref: 'Katzung, cap. 22; GPC ansiedad CENETEC' },
    { id: 'bz-c4', caso: 'Hombre de 80 años con insomnio de mantenimiento. Vive solo, usa bastón y ya tuvo una caída este año. Su hija pide "algo para dormir".',
      q: '¿Cuál es la opción más apropiada?', o: ['Zolpidem nocturno', 'Clonazepam en dosis baja', 'Medidas de higiene del sueño, melatonina o trazodona en dosis baja', 'Difenhidramina'], r: 2,
      exp: 'En mayores de 65 años las benzodiacepinas y los fármacos Z figuran en los criterios de Beers por caídas, fracturas, confusión y deterioro cognitivo, y este paciente ya tiene un antecedente de caída. La difenhidramina también está en Beers por su carga anticolinérgica. Lo adecuado es intervenir sobre hábitos de sueño y, si hace falta un fármaco, melatonina o trazodona en dosis bajas.',
      perla: 'Antes de medicar hay que descartar apnea del sueño, nicturia, dolor y depresión, muy frecuentes en este grupo.', ref: 'Criterios de Beers; GPC insomnio CENETEC' },
    { id: 'bz-c5', caso: 'Paciente de 45 años con dolor crónico lumbar en tratamiento con oxicodona de liberación prolongada. Acude por insomnio y ansiedad y solicita que se le agregue clonazepam.',
      q: '¿Cuál es la consideración más importante?', o: ['Es una combinación segura si la dosis es baja', 'La combinación opioide-benzodiacepina aumenta el riesgo de depresión respiratoria y muerte', 'Solo hay riesgo si se agrega alcohol', 'Hay que duplicar la dosis del opioide'], r: 1,
      exp: 'Los opioides deprimen el centro respiratorio por receptores μ y las benzodiacepinas por el GABA-A: la suma es sinérgica y es una de las combinaciones más frecuentes en muertes por sobredosis, con advertencia específica en ficha técnica. Si el insomnio y la ansiedad requieren tratamiento, se prefieren opciones no gabaérgicas como ISRS, trazodona en dosis bajas o abordaje conductual, y se revisa la dosis del opioide.',
      perla: 'Cuando la combinación es inevitable, se usa la dosis más baja posible, el menor tiempo posible, y se entrega naloxona para uso domiciliario.', ref: 'Goodman & Gilman, cap. 19' },
    { id: 'bz-c6', caso: 'Estudiante de 21 años tiene que presentar su tesis en una semana. Refiere que en exposiciones previas ha presentado temblor de manos, palpitaciones y voz quebrada, aunque no tiene ansiedad en otros contextos ni síntomas depresivos.',
      q: '¿Cuál es la mejor opción farmacológica?', o: ['Alprazolam diario desde hoy', 'Propranolol una hora antes de la presentación', 'Sertralina', 'Zolpidem las noches previas'], r: 1,
      exp: 'Se trata de ansiedad de desempeño limitada a una situación concreta, en la que predominan los síntomas físicos mediados por la descarga adrenérgica. Un β-bloqueador como el propranolol, tomado 30 a 60 minutos antes, controla temblor, taquicardia y sudoración sin sedación ni deterioro cognitivo, a diferencia de una benzodiacepina. El ISRS se reserva para la fobia social generalizada.',
      perla: 'Hay que preguntar por asma y bradiarritmias antes de indicar propranolol.', ref: 'Katzung, cap. 22' }
  ]
};
