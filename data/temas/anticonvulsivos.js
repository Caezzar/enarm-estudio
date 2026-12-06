/* Tema: Anticonvulsivantes.
   Fuentes: Katzung, 16.ª ed., cap. 24; Goodman & Gilman, 14.ª ed., cap. 21; GPC epilepsia CENETEC; ILAE 2017. */
window.TEMAS = window.TEMAS || {};
window.TEMAS.anticonvulsivos = {
  id: 'anticonvulsivos', modulo: 'm3', nombre: 'Anticonvulsivantes', color: '#7048e8',
  intro: 'Se pregunta de tres formas: qué fármaco va con qué tipo de crisis, qué efecto adverso característico tiene cada uno y cómo se maneja un estado epiléptico. Si dominas esas tres cosas, el tema está resuelto.',
  mapa: { centro: 'Anticonvulsivantes', sub: 'Frenan el sodio, abren el cloro o bloquean el calcio', ramas: [
    { t: 'Canal de sodio', s: 'crisis focales y tónico-clónicas', c: '#7048e8', hijos: ['**Fenitoína**: hiperplasia gingival', '**Carbamazepina**: SIADH, Stevens-Johnson', '**Oxcarbazepina**: hiponatremia', '**Lamotrigina**: exantema grave', '**Lacosamida**'] },
    { t: 'GABA', s: 'potencian la inhibición', c: '#0c8599', hijos: ['**Benzodiacepinas**: frecuencia del canal', '**Barbitúricos**: duración del canal', '**Vigabatrina**: defectos del campo visual'] },
    { t: 'Canal de calcio T', s: 'ausencias', c: '#2f9e44', hijos: ['**Etosuximida**: de elección en ausencias', 'Valproato si además hay otras crisis'] },
    { t: 'Amplio espectro', s: 'sirven para casi todo', c: '#e67700', hijos: ['**Valproato**: teratógeno y hepatotóxico', '**Levetiracetam**: el más seguro, cambios de conducta', '**Topiramato**: litiasis, pérdida de peso, glaucoma', '**Lamotrigina**'] },
    { t: 'Urgencia', s: 'estado epiléptico', c: '#e03131', hijos: ['**1.º benzodiacepina** (diazepam, midazolam, lorazepam)', '**2.º** levetiracetam, valproato o fenitoína', '**3.º** anestesia e intubación'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 24',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 21',
    'GPC Diagnóstico y tratamiento de la epilepsia en el adulto, CENETEC',
    'Clasificación de crisis epilépticas ILAE 2017'
  ],
  secciones: [
    { id: 'mecanismos', titulo: 'Tres maneras de apagar una neurona',
      esencial: 'Una crisis es una descarga excesiva y sincrónica. Para frenarla solo hay tres caminos: bloquear el canal de sodio (impide disparos repetitivos), potenciar el GABA (abre el cloro y la neurona se hiperpolariza) o bloquear el canal de calcio tipo T del tálamo (apaga el ritmo de las ausencias). Casi todos los fármacos entran en uno de esos tres grupos.',
      bloques: [
        { fig: 'mecanismosEpilepsia', pie: 'Los tres mecanismos y los fármacos de cada uno. La columna de la derecha indica qué crisis controla.' },
        { tabla: { cab: ['Mecanismo', 'Qué hace', 'Fármacos'], filas: [
          ['Bloqueo del canal de sodio', 'Prolonga el estado inactivo del canal: la neurona no puede disparar en salvas', 'Fenitoína, carbamazepina, oxcarbazepina, lamotrigina, lacosamida, valproato (en parte)'],
          ['Potenciación del GABA-A', 'Más cloro dentro: la neurona se hiperpolariza y es más difícil excitarla', 'Benzodiacepinas (aumentan la **frecuencia** de apertura), barbitúricos (aumentan la **duración**)'],
          ['Aumento del GABA disponible', 'Más neurotransmisor inhibidor en la sinapsis', 'Valproato (inhibe la GABA transaminasa), vigabatrina, tiagabina'],
          ['Bloqueo del canal de calcio tipo T', 'Apaga el circuito tálamo-cortical que genera las ausencias', 'Etosuximida, valproato'],
          ['Unión a SV2A (vesícula sináptica)', 'Reduce la liberación de neurotransmisor excitador', 'Levetiracetam, brivaracetam'],
          ['Bloqueo del glutamato', 'Menos excitación', 'Topiramato, perampanel, felbamato'],
          ['Unión a α2δ del canal de calcio', 'Menos liberación de glutamato', 'Gabapentina, pregabalina (más usados en dolor neuropático)']
        ] } },
        { mnemo: 'La pareja que siempre se confunde: **benzodiacepinas = Frecuencia** (ambas con F) y **barbitúricos = Duración** (bar**b**itúrico, **D**uración; piensa que el barbitúrico "se queda más tiempo"). Los barbitúricos en dosis altas abren el canal por sí solos, y por eso matan por depresión respiratoria y no tienen techo.' },
        { ojo: 'Un dato que se pregunta mucho: el **valproato y la lamotrigina son de amplio espectro** (sirven para focales, tónico-clónicas, ausencias y mioclonías), mientras que **carbamazepina, oxcarbazepina, fenitoína y gabapentina pueden EMPEORAR las ausencias y las mioclonías**. Si el caso tiene epilepsia mioclónica juvenil y le dieron carbamazepina, la respuesta es que se escogió mal el fármaco.' }
      ] },
    { id: 'eleccion', titulo: 'Qué fármaco para qué crisis',
      esencial: 'Focales: carbamazepina, oxcarbazepina, lamotrigina o levetiracetam. Tónico-clónicas generalizadas: valproato (hombres) o lamotrigina y levetiracetam (mujeres en edad fértil). Ausencias: etosuximida. Mioclónicas: valproato o levetiracetam. Espasmos infantiles: vigabatrina o ACTH. Estado epiléptico: benzodiacepina primero.',
      bloques: [
        { tabla: { cab: ['Tipo de crisis', 'Primera elección', 'Alternativas', 'Qué NO usar'], filas: [
          ['Focales (con o sin alteración de la conciencia)', 'Carbamazepina, oxcarbazepina, lamotrigina o levetiracetam', 'Valproato, topiramato, lacosamida', '—'],
          ['Tónico-clónicas generalizadas', 'Valproato; en mujer en edad fértil, lamotrigina o levetiracetam', 'Topiramato', 'Etosuximida (solo cubre ausencias)'],
          ['Ausencias (típicas, de la infancia)', '**Etosuximida**', 'Valproato (si además hay tónico-clónicas), lamotrigina', 'Carbamazepina, oxcarbazepina, fenitoína, gabapentina: las empeoran'],
          ['Mioclónicas y epilepsia mioclónica juvenil', 'Valproato o levetiracetam', 'Topiramato, clonazepam', 'Carbamazepina, fenitoína, gabapentina, vigabatrina: las empeoran'],
          ['Espasmos infantiles (síndrome de West)', 'Vigabatrina (sobre todo en esclerosis tuberosa) o ACTH', 'Esteroides, topiramato', '—'],
          ['Síndrome de Lennox-Gastaut', 'Valproato', 'Lamotrigina, topiramato, rufinamida, cannabidiol', '—'],
          ['Estado epiléptico', 'Benzodiacepina intravenosa o intramuscular', 'Luego levetiracetam, valproato o fenitoína', '—'],
          ['Crisis febriles', 'Ninguno de forma crónica; control de la fiebre', 'Diazepam rectal si la crisis se prolonga', 'Tratamiento antiepiléptico continuo'],
          ['Eclampsia', '**Sulfato de magnesio**', 'Si falla, benzodiacepina o fenitoína', 'Antiepilépticos convencionales como primera opción'],
          ['Crisis por abstinencia de alcohol', 'Benzodiacepinas', 'Tiamina y corrección metabólica', 'Fenitoína (no es útil aquí)']
        ] } },
        { ojo: 'Dos trampas clásicas: en **eclampsia** el anticonvulsivante es el **sulfato de magnesio**, no un antiepiléptico; y en las **crisis por abstinencia alcohólica** son las **benzodiacepinas**, porque la fenitoína no previene esas crisis. Y nunca olvides descartar causas corregibles: hipoglucemia, hiponatremia, hipocalcemia, infección, intoxicación.' },
        { p: '**Cuándo se inicia tratamiento.** Una primera crisis no provocada no siempre se trata: se inicia si hay lesión estructural, electroencefalograma con actividad epileptiforme, crisis durante el sueño, déficit neurológico o una segunda crisis. Se empieza con **un solo fármaco**, en dosis baja que se sube despacio, y solo si fallan dos monoterapias bien llevadas se habla de epilepsia farmacorresistente (candidato a cirugía).' },
        { ul: [
          'Para **retirar** el tratamiento se exigen por lo general 2 años sin crisis, con electroencefalograma y contexto favorables, y la reducción se hace lenta, en meses.',
          'En **mujeres en edad fértil** la elección cambia por completo: se evita el valproato siempre que sea posible, se da ácido fólico y se prefieren lamotrigina o levetiracetam.',
          'La **adherencia** es la causa más frecuente de descontrol: antes de cambiar el fármaco, pregunta si lo toma y mide niveles cuando se pueda.'
        ] }
      ] },
    { id: 'clasicos', titulo: 'Los clásicos: fenitoína, carbamazepina, valproato y fenobarbital',
      esencial: 'Son los que más preguntan porque cada uno tiene una firma inconfundible: fenitoína, hiperplasia gingival e hirsutismo; carbamazepina, hiponatremia por SIADH, agranulocitosis y Stevens-Johnson en asiáticos; valproato, teratogenicidad, hepatotoxicidad y pancreatitis; fenobarbital, sedación y el inductor enzimático más potente.',
      bloques: [
        { ficha: { t: 'Fenitoína', sub: 'Hidantoína · bloquea el canal de sodio', ic: 'pastilla', c: '#7048e8', org: ['cerebro', 'higado'], filas: [
          ['Mecanismo', 'Prolonga la inactivación del canal de sodio dependiente de voltaje'],
          ['Cuándo usarla', 'Crisis focales y tónico-clónicas, estado epiléptico (segunda línea), profilaxis en traumatismo craneal grave'],
          ['Efectos adversos', '**Hiperplasia gingival**, **hirsutismo**, rasgos faciales toscos, ataxia, nistagmo, diplopía, anemia megaloblástica por déficit de folatos, osteomalacia, Stevens-Johnson, DRESS, síndrome fetal por hidantoína'],
          ['Lo que la hace especial', '**Cinética de orden cero**: a dosis terapéuticas las enzimas se saturan, así que un aumento pequeño de dosis dispara el nivel. Índice terapéutico estrecho (10 a 20 µg/mL) y potente inductor enzimático']
        ] } },
        { ojo: 'La **fenitoína intravenosa** debe pasarse lenta (menos de 50 mg/min) y nunca en solución glucosada: la infusión rápida causa hipotensión y arritmias por el propilenglicol del diluyente. La **fosfenitoína** es un profármaco hidrosoluble que evita ese problema y el síndrome del guante morado.' },
        { tabla: { cab: ['Fármaco', 'Firma clínica que preguntan', 'Otros datos'], filas: [
          ['Fenitoína', 'Hiperplasia gingival, hirsutismo, ataxia y nistagmo', 'Cinética de orden cero; inductor del CYP; niveles de 10 a 20 µg/mL'],
          ['Carbamazepina', '**Hiponatremia por SIADH**, agranulocitosis y anemia aplásica, **Stevens-Johnson** ligado a HLA-B*1502 en asiáticos', 'Autoinductor: su propio metabolismo se acelera en semanas. También trata la neuralgia del trigémino y el trastorno bipolar'],
          ['Oxcarbazepina', 'Hiponatremia todavía más frecuente que con carbamazepina', 'Menos interacciones y menos discrasias; no necesita vigilancia hematológica estrecha'],
          ['Valproato', '**Teratogenicidad** (defectos del tubo neural y menor coeficiente intelectual), hepatotoxicidad, pancreatitis, hiperamonemia, aumento de peso, temblor, alopecia', 'Inhibidor enzimático (al revés de los otros clásicos); amplio espectro; también en migraña y bipolaridad'],
          ['Fenobarbital y primidona', 'Sedación, alteración cognitiva y de conducta en niños, dependencia', 'El inductor enzimático más potente; sigue siendo muy usado en neonatos y por su bajo costo'],
          ['Etosuximida', 'Molestias digestivas, cefalea; raro: Stevens-Johnson y discrasias', 'Solo sirve para ausencias: bloquea el canal de calcio tipo T']
        ] } },
        { mnemo: 'Inductores e inhibidores en epilepsia: **"PCF inducen, el Valproato inhibe"** → **F**enobarbital, **C**arbamazepina y **F**enitoína aceleran el metabolismo de otros fármacos (anticonceptivos, warfarina, antirretrovirales) y el **valproato** lo frena. Por eso el valproato sube los niveles de lamotrigina y obliga a titularla más despacio.' },
        { p: '**El combo valproato más lamotrigina** es una pregunta frecuente: el valproato inhibe la glucuronidación de la lamotrigina y duplica su nivel, lo que aumenta mucho el riesgo de exantema grave y Stevens-Johnson. Por eso, cuando van juntos, la lamotrigina se inicia a la mitad de dosis y se sube aún más despacio.' }
      ] },
    { id: 'nuevos', titulo: 'Los nuevos: levetiracetam, lamotrigina, topiramato y compañía',
      esencial: 'Levetiracetam: el más usado hoy por su seguridad y sus pocas interacciones; su problema son los cambios de conducta. Lamotrigina: excelente en mujeres y en bipolaridad, pero exige titulación lentísima por el exantema. Topiramato: pérdida de peso, litiasis renal, parestesias y glaucoma agudo.',
      bloques: [
        { ficha: { t: 'Levetiracetam', sub: 'Se une a SV2A · amplio espectro', ic: 'pastilla', c: '#0c8599', org: ['cerebro', 'rinon'], filas: [
          ['Mecanismo', 'Se une a la proteína SV2A de la vesícula sináptica y reduce la liberación de neurotransmisores excitadores'],
          ['Cuándo usarlo', 'Crisis focales y generalizadas, mioclonías, estado epiléptico (segunda línea), epilepsia en el embarazo y en el paciente con muchos medicamentos'],
          ['Efectos adversos', 'Somnolencia y astenia; sobre todo **irritabilidad, agresividad, ansiedad y depresión** (la causa más común de cambio)'],
          ['Lo que lo hace especial', 'Eliminación renal, casi sin metabolismo hepático: prácticamente no tiene interacciones. Por eso es el favorito en el paciente complejo. Ajustar dosis si hay falla renal']
        ] } },
        { tabla: { cab: ['Fármaco', 'Ventaja', 'Efecto adverso característico'], filas: [
          ['Levetiracetam', 'Sin interacciones, intravenoso disponible, seguro en embarazo', 'Irritabilidad, agresividad, depresión'],
          ['Lamotrigina', 'Amplio espectro, seguro en embarazo, estabiliza el ánimo en bipolaridad', '**Exantema y Stevens-Johnson** si se titula rápido; peor con valproato'],
          ['Topiramato', 'Amplio espectro; también previene migraña y ayuda a bajar de peso', 'Parestesias, **litiasis renal**, pérdida de peso, **glaucoma agudo de ángulo cerrado**, lentitud mental, acidosis metabólica, oligohidrosis'],
          ['Gabapentina y pregabalina', 'Sin interacciones, útiles en dolor neuropático y ansiedad', 'Somnolencia, mareo, aumento de peso, edema; mal control de la epilepsia generalizada'],
          ['Lacosamida', 'Buena tolerancia, disponible intravenosa', 'Prolongación del PR y mareo'],
          ['Vigabatrina', 'Primera opción en espasmos infantiles con esclerosis tuberosa', '**Pérdida irreversible del campo visual periférico**: exige campimetría periódica'],
          ['Zonisamida', 'Una toma al día', 'Litiasis renal, pérdida de peso, oligohidrosis; alergia a sulfas'],
          ['Perampanel', 'Una toma al día, mecanismo distinto (AMPA)', 'Agresividad y hostilidad graves'],
          ['Cannabidiol', 'Aprobado en Dravet y Lennox-Gastaut', 'Diarrea, somnolencia, elevación de transaminasas con valproato']
        ] } },
        { ojo: 'La **lamotrigina** se titula con una lentitud que parece exagerada (semanas) justamente para evitar el exantema grave. Si el paciente la suspendió más de 5 días, hay que **reiniciar la titulación desde el principio**: no se retoma la dosis que llevaba.' },
        { mnemo: 'El topiramato en una frase: **"adelgaza, apedrea y atonta"** → pérdida de peso, litiasis renal y lentitud mental, más parestesias y riesgo de glaucoma agudo.' }
      ] },
    { id: 'estado', titulo: 'Estado epiléptico y situaciones especiales',
      esencial: 'Estado epiléptico: crisis de más de 5 minutos o crisis repetidas sin recuperar la conciencia. Primer paso siempre una benzodiacepina; a los 20 minutos, un antiepiléptico de segunda línea; si persiste a los 40 minutos, anestesia general con intubación. En paralelo: glucosa, tiamina y búsqueda de la causa.',
      bloques: [
        { flujo: [
          { e: '0 a 5 min', t: 'Estabilizar', d: 'Vía aérea, oxígeno, monitor, glucosa capilar (y tiamina antes de la glucosa en el alcohólico), acceso venoso, hora de inicio.', c: '#e03131' },
          { e: '5 a 20 min', t: 'Benzodiacepina', d: 'Lorazepam 0.1 mg/kg IV, diazepam 0.15 a 0.2 mg/kg IV o midazolam 10 mg IM si no hay vena. Se puede repetir una vez.', c: '#f76707' },
          { e: '20 a 40 min', t: 'Segunda línea', d: 'Levetiracetam 60 mg/kg, valproato 40 mg/kg o fenitoína/fosfenitoína 20 mg/kg equivalentes. Cualquiera de las tres es válida.', c: '#0c8599' },
          { e: 'Más de 40 min', t: 'Estado refractario', d: 'Intubación y anestesia en infusión: midazolam, propofol o tiopental, con electroencefalograma continuo.', c: '#7048e8' }
        ] },
        { ojo: 'El error más preguntado es **dar fenitoína primero**: la primera línea siempre es una benzodiacepina. El segundo error es **subdosificar la benzodiacepina** por miedo a la depresión respiratoria; la mayoría de los estados que no ceden es por dosis insuficiente. Y si no hay acceso venoso, **midazolam intramuscular** es tan eficaz como el lorazepam intravenoso.' },
        { tabla: { cab: ['Situación especial', 'Qué hacer', 'Por qué'], filas: [
          ['Embarazo', 'Evitar valproato; preferir lamotrigina o levetiracetam; ácido fólico 4 a 5 mg al día', 'El valproato causa defectos del tubo neural y reduce el coeficiente intelectual del hijo'],
          ['Eclampsia', 'Sulfato de magnesio intravenoso', 'Es el anticonvulsivante de elección; además se controla la presión y se resuelve el embarazo'],
          ['Recién nacido', 'Fenobarbital (clásico); levetiracetam cada vez más usado', 'Buscar siempre causas metabólicas: hipoglucemia, hipocalcemia, hiponatremia'],
          ['Abstinencia de alcohol', 'Benzodiacepinas y tiamina', 'La fenitoína no previene estas crisis'],
          ['Traumatismo craneoencefálico grave', 'Profilaxis 7 días con fenitoína o levetiracetam', 'Previene crisis tempranas, no la epilepsia postraumática'],
          ['Insuficiencia hepática', 'Levetiracetam, gabapentina, pregabalina', 'Eliminación renal: no dependen del hígado'],
          ['Paciente con muchos fármacos (oncológico, con VIH, trasplantado)', 'Levetiracetam o lacosamida', 'Evitan las interacciones de los inductores clásicos'],
          ['Mujer con anticonceptivos hormonales', 'Evitar inductores (carbamazepina, fenitoína, fenobarbital, topiramato en dosis altas)', 'Reducen la eficacia del anticonceptivo y causan embarazos no planeados']
        ] } },
        { p: '**Vigilancia a largo plazo.** Hay que explicar siempre el riesgo de exantema grave en las primeras semanas (lamotrigina, carbamazepina, fenitoína) y enseñar a suspender y consultar. Los antiepilépticos como grupo tienen una advertencia por **ideación suicida**, y varios (fenitoína, carbamazepina, fenobarbital, valproato) afectan la **densidad ósea** y los niveles de vitamina D en tratamiento prolongado.' }
      ] }
  ],

  tarjetas: [
    { id: 'ac-t1', s: 'mecanismos', f: '¿Cuáles son los tres mecanismos principales de los anticonvulsivantes?', b: ['Bloqueo del canal de sodio (prolonga su inactivación)', 'Potenciación del GABA-A (entra cloro y la neurona se hiperpolariza)', 'Bloqueo del canal de calcio tipo T del tálamo (ausencias)'] },
    { id: 'ac-t2', s: 'mecanismos', f: 'Diferencia entre benzodiacepinas y barbitúricos en el receptor GABA-A', b: 'Las benzodiacepinas aumentan la FRECUENCIA de apertura del canal de cloro; los barbitúricos aumentan la DURACIÓN. Los barbitúricos en dosis altas lo abren solos: por eso matan por depresión respiratoria.' },
    { id: 'ac-t3', s: 'mecanismos', f: '¿Qué fármacos bloquean el canal de sodio?', b: ['Fenitoína', 'Carbamazepina y oxcarbazepina', 'Lamotrigina', 'Lacosamida', 'Valproato (en parte)'] },
    { id: 'ac-t4', s: 'mecanismos', f: '¿Cuál es el mecanismo del levetiracetam?', b: 'Se une a la proteína SV2A de la vesícula sináptica y reduce la liberación de neurotransmisores excitadores.' },
    { id: 'ac-t5', s: 'mecanismos', f: '¿Qué antiepilépticos pueden EMPEORAR las ausencias y las mioclonías?', b: ['Carbamazepina y oxcarbazepina', 'Fenitoína', 'Gabapentina y pregabalina', 'Vigabatrina y tiagabina'] },
    { id: 'ac-t6', s: 'eleccion', f: '¿Cuál es el fármaco de elección en las crisis de ausencia?', b: 'La etosuximida (bloquea el canal de calcio tipo T). Si además hay crisis tónico-clónicas, valproato.' },
    { id: 'ac-t7', s: 'eleccion', f: '¿Qué fármacos se prefieren en crisis focales?', b: ['Carbamazepina', 'Oxcarbazepina', 'Lamotrigina', 'Levetiracetam'] },
    { id: 'ac-t8', s: 'eleccion', f: '¿Cuál es el tratamiento de la epilepsia mioclónica juvenil?', b: 'Valproato (o levetiracetam en mujeres en edad fértil). Carbamazepina, fenitoína y gabapentina la empeoran.' },
    { id: 'ac-t9', s: 'eleccion', f: '¿Qué antiepilépticos son de amplio espectro?', b: ['Valproato', 'Lamotrigina', 'Levetiracetam', 'Topiramato', 'Zonisamida'] },
    { id: 'ac-t10', s: 'eleccion', f: '¿Cuál es el tratamiento de los espasmos infantiles (síndrome de West)?', b: 'Vigabatrina (de elección si hay esclerosis tuberosa) o ACTH y esteroides.' },
    { id: 'ac-t11', s: 'eleccion', f: '¿Cuál es el anticonvulsivante de elección en la eclampsia?', b: 'El sulfato de magnesio intravenoso, no un antiepiléptico convencional.' },
    { id: 'ac-t12', s: 'eleccion', f: '¿Con qué se tratan las crisis por abstinencia de alcohol?', b: 'Con benzodiacepinas (más tiamina y corrección metabólica). La fenitoína no previene estas crisis.' },
    { id: 'ac-t13', s: 'eleccion', f: '¿Cuándo se inicia tratamiento tras una primera crisis no provocada?', b: ['Lesión estructural en la imagen', 'Electroencefalograma con actividad epileptiforme', 'Déficit neurológico', 'Crisis durante el sueño', 'Una segunda crisis'] },
    { id: 'ac-t14', s: 'clasicos', f: 'Efectos adversos característicos de la fenitoína', b: ['Hiperplasia gingival', 'Hirsutismo y rasgos faciales toscos', 'Ataxia, nistagmo y diplopía', 'Anemia megaloblástica por déficit de folatos', 'Osteomalacia', 'Stevens-Johnson y DRESS'] },
    { id: 'ac-t15', s: 'clasicos', f: '¿Por qué la fenitoína tiene cinética de orden cero y qué implica?', b: 'A concentraciones terapéuticas se saturan las enzimas que la metabolizan: se elimina una cantidad fija por tiempo. Un aumento pequeño de dosis produce un salto grande del nivel y toxicidad.' },
    { id: 'ac-t16', s: 'clasicos', f: '¿Cómo se administra la fenitoína intravenosa y por qué?', b: 'Lenta, a menos de 50 mg/min, y nunca en solución glucosada: la infusión rápida causa hipotensión y arritmias por el propilenglicol. La fosfenitoína evita ese problema.' },
    { id: 'ac-t17', s: 'clasicos', f: 'Efectos adversos característicos de la carbamazepina', b: ['Hiponatremia por SIADH', 'Agranulocitosis y anemia aplásica', 'Stevens-Johnson (HLA-B*1502 en asiáticos)', 'Ataxia, diplopía, somnolencia', 'Hepatotoxicidad'] },
    { id: 'ac-t18', s: 'clasicos', f: '¿Qué significa que la carbamazepina sea autoinductora?', b: 'Induce su propio metabolismo: en 2 a 4 semanas sus niveles bajan y suele hacer falta subir la dosis.' },
    { id: 'ac-t19', s: 'clasicos', f: 'Usos de la carbamazepina además de la epilepsia', b: ['Neuralgia del trigémino (de elección)', 'Trastorno bipolar'] },
    { id: 'ac-t20', s: 'clasicos', f: 'Efectos adversos característicos del valproato', b: ['Teratogenicidad: defectos del tubo neural y menor coeficiente intelectual', 'Hepatotoxicidad', 'Pancreatitis', 'Hiperamonemia', 'Aumento de peso, temblor y alopecia', 'Trombocitopenia'] },
    { id: 'ac-t21', s: 'clasicos', f: '¿Qué antiepilépticos son inductores enzimáticos y cuál es inhibidor?', b: 'Inductores: fenobarbital, carbamazepina y fenitoína (reducen anticonceptivos, warfarina, antirretrovirales). Inhibidor: valproato.' },
    { id: 'ac-t22', s: 'clasicos', f: '¿Qué pasa al combinar valproato con lamotrigina?', b: 'El valproato inhibe la glucuronidación de la lamotrigina y duplica su nivel: aumenta mucho el riesgo de exantema grave. La lamotrigina se inicia a la mitad de dosis y se titula más lento.' },
    { id: 'ac-t23', s: 'clasicos', f: '¿Qué caracteriza al fenobarbital?', b: 'Es el inductor enzimático más potente. Produce sedación y alteraciones de conducta y cognición, sobre todo en niños. Sigue usándose en neonatos y por su bajo costo.' },
    { id: 'ac-t24', s: 'nuevos', f: '¿Cuál es la principal ventaja del levetiracetam y cuál su efecto adverso típico?', b: 'Ventaja: eliminación renal sin metabolismo hepático, así que casi no tiene interacciones; hay presentación intravenosa y es seguro en el embarazo. Efecto adverso: irritabilidad, agresividad y depresión.' },
    { id: 'ac-t25', s: 'nuevos', f: '¿Por qué la lamotrigina se titula tan lento?', b: 'Para evitar el exantema grave y el síndrome de Stevens-Johnson. Si se suspendió más de 5 días, hay que reiniciar la titulación desde el principio.' },
    { id: 'ac-t26', s: 'nuevos', f: 'Efectos adversos del topiramato', b: ['Parestesias', 'Litiasis renal', 'Pérdida de peso', 'Glaucoma agudo de ángulo cerrado', 'Lentitud mental y problemas de lenguaje', 'Acidosis metabólica y oligohidrosis'] },
    { id: 'ac-t27', s: 'nuevos', f: '¿Qué efecto adverso irreversible tiene la vigabatrina?', b: 'Pérdida del campo visual periférico, que obliga a campimetrías periódicas. Aun así es de elección en espasmos infantiles con esclerosis tuberosa.' },
    { id: 'ac-t28', s: 'nuevos', f: '¿Qué antiepilépticos se prefieren en insuficiencia hepática?', b: ['Levetiracetam', 'Gabapentina', 'Pregabalina', 'Lacosamida'] },
    { id: 'ac-t29', s: 'estado', f: '¿Cómo se define el estado epiléptico?', b: 'Crisis de más de 5 minutos de duración, o crisis repetidas sin recuperación de la conciencia entre ellas.' },
    { id: 'ac-t30', s: 'estado', f: 'Secuencia del tratamiento del estado epiléptico', b: ['0 a 5 min: estabilizar, glucosa (tiamina antes en el alcohólico), vía', '5 a 20 min: benzodiacepina (lorazepam, diazepam o midazolam IM)', '20 a 40 min: levetiracetam, valproato o fenitoína', 'Más de 40 min: intubación y anestesia con midazolam, propofol o tiopental'] },
    { id: 'ac-t31', s: 'estado', f: '¿Qué hacer en estado epiléptico si no hay acceso venoso?', b: 'Midazolam 10 mg intramuscular: es tan eficaz como el lorazepam intravenoso.' },
    { id: 'ac-t32', s: 'estado', f: '¿Qué antiepilépticos se prefieren en el embarazo?', b: 'Lamotrigina y levetiracetam, con ácido fólico 4 a 5 mg al día. Se evita el valproato.' },
    { id: 'ac-t33', s: 'estado', f: '¿Qué antiepilépticos reducen la eficacia de los anticonceptivos hormonales?', b: ['Carbamazepina', 'Fenitoína', 'Fenobarbital y primidona', 'Topiramato en dosis altas', 'Oxcarbazepina'] },
    { id: 'ac-t34', s: 'estado', f: '¿Cuánto tiempo sin crisis se pide antes de retirar un antiepiléptico?', b: 'Por lo general 2 años sin crisis, con electroencefalograma y contexto favorables, y con reducción lenta durante meses.' }
  ],

  quiz: [
    { id: 'ac-q1', q: 'El fármaco de elección en las crisis de ausencia típicas es:', o: ['Carbamazepina', 'Etosuximida', 'Fenitoína', 'Gabapentina'], r: 1, exp: 'Bloquea el canal de calcio tipo T del tálamo. Carbamazepina, fenitoína y gabapentina pueden empeorar las ausencias.' },
    { id: 'ac-q2', q: 'La hiperplasia gingival y el hirsutismo son típicos de:', o: ['Valproato', 'Fenitoína', 'Levetiracetam', 'Topiramato'], r: 1, exp: 'Son la firma clásica de la fenitoína, junto con ataxia, nistagmo y rasgos faciales toscos.' },
    { id: 'ac-q3', q: 'Las benzodiacepinas actúan sobre el receptor GABA-A aumentando:', o: ['La duración de apertura del canal', 'La frecuencia de apertura del canal', 'La síntesis de GABA', 'La recaptación de GABA'], r: 1, exp: 'Frecuencia las benzodiacepinas, duración los barbitúricos. Los barbitúricos además abren el canal por sí solos en dosis altas.' },
    { id: 'ac-q4', q: 'El primer fármaco en el estado epiléptico es:', o: ['Fenitoína', 'Una benzodiacepina', 'Levetiracetam', 'Propofol'], r: 1, exp: 'Lorazepam o diazepam intravenosos, o midazolam intramuscular si no hay vena. Los de segunda línea van a los 20 minutos.' },
    { id: 'ac-q5', q: 'La hiponatremia por SIADH es característica de:', o: ['Valproato', 'Carbamazepina', 'Fenobarbital', 'Etosuximida'], r: 1, exp: 'Carbamazepina y, con más frecuencia aún, oxcarbazepina. Hay que vigilar el sodio, sobre todo en el anciano.' },
    { id: 'ac-q6', q: 'Mujer de 24 años con epilepsia generalizada que desea embarazarse. ¿Qué fármaco debe evitarse?', o: ['Lamotrigina', 'Levetiracetam', 'Valproato', 'Ácido fólico'], r: 2, exp: 'El valproato causa defectos del tubo neural y reducción del coeficiente intelectual. Se prefieren lamotrigina o levetiracetam con ácido fólico.' },
    { id: 'ac-q7', q: 'La litiasis renal, las parestesias y la pérdida de peso sugieren tratamiento con:', o: ['Topiramato', 'Carbamazepina', 'Gabapentina', 'Fenobarbital'], r: 0, exp: 'El topiramato inhibe la anhidrasa carbónica: acidosis metabólica, litiasis, parestesias y riesgo de glaucoma agudo.' },
    { id: 'ac-q8', q: 'Al combinar valproato con lamotrigina hay que:', o: ['Duplicar la dosis de lamotrigina', 'Reducir la dosis inicial de lamotrigina y titularla más lento', 'Suspender el valproato', 'No se pueden combinar nunca'], r: 1, exp: 'El valproato inhibe la glucuronidación de la lamotrigina: el nivel se duplica y aumenta el riesgo de exantema grave.' },
    { id: 'ac-q9', q: 'El antiepiléptico con prácticamente ninguna interacción, de eliminación renal, es:', o: ['Carbamazepina', 'Fenitoína', 'Levetiracetam', 'Valproato'], r: 2, exp: 'Por eso es el favorito en pacientes oncológicos, trasplantados o con VIH, y en el estado epiléptico.' },
    { id: 'ac-q10', q: 'La pérdida irreversible del campo visual periférico se asocia a:', o: ['Vigabatrina', 'Etosuximida', 'Lacosamida', 'Perampanel'], r: 0, exp: 'Obliga a campimetrías periódicas. Aun así sigue siendo de elección en espasmos infantiles con esclerosis tuberosa.' },
    { id: 'ac-q11', q: 'El anticonvulsivante de elección en la eclampsia es:', o: ['Fenitoína', 'Diazepam', 'Sulfato de magnesio', 'Levetiracetam'], r: 2, exp: 'Previene y trata las crisis eclámpticas mejor que los antiepilépticos; se acompaña de control de la presión y resolución del embarazo.' },
    { id: 'ac-q12', q: 'La cinética de orden cero de la fenitoína implica que:', o: ['Se elimina un porcentaje constante por hora', 'Un aumento pequeño de dosis eleva mucho el nivel plasmático', 'No requiere vigilancia de niveles', 'Su vida media es siempre la misma'], r: 1, exp: 'Las enzimas se saturan a dosis terapéuticas: la eliminación se vuelve una cantidad fija por tiempo y el nivel se dispara.' },
    { id: 'ac-q13', q: 'Paciente con epilepsia mioclónica juvenil que empeora tras iniciar un fármaco nuevo. El más probable es:', o: ['Valproato', 'Levetiracetam', 'Carbamazepina', 'Lamotrigina'], r: 2, exp: 'Carbamazepina, fenitoína, gabapentina y vigabatrina pueden exacerbar las mioclonías y las ausencias.' },
    { id: 'ac-q14', q: 'La agranulocitosis y la anemia aplásica obligan a vigilar biometría con:', o: ['Levetiracetam', 'Carbamazepina', 'Gabapentina', 'Etosuximida'], r: 1, exp: 'La carbamazepina puede producir discrasias sanguíneas; la oxcarbazepina tiene mucho menor riesgo.' },
    { id: 'ac-q15', q: 'Un paciente con epilepsia inicia rifampicina por tuberculosis. ¿Qué espera que ocurra con su carbamazepina?', o: ['Sus niveles suben y habrá toxicidad', 'Sus niveles bajan y puede convulsionar', 'No hay interacción', 'Se vuelve nefrotóxica'], r: 1, exp: 'La rifampicina es un inductor potente: acelera el metabolismo de la carbamazepina, bajan sus niveles y se pierde el control de las crisis.' }
  ],

  casosBanco: ['snc9', 'snc11'],
  casos: [
    { id: 'ac-c1', caso: 'Hombre de 28 años llega convulsionando en crisis tónico-clónica generalizada que ya lleva 8 minutos según los paramédicos. Glucosa capilar de 110 mg/dL, saturación de 92% con mascarilla.',
      q: '¿Cuál es el primer fármaco que debe administrarse?', o: ['Fenitoína 20 mg/kg IV', 'Lorazepam 0.1 mg/kg IV (o midazolam IM si no hay vena)', 'Propofol en infusión', 'Levetiracetam 60 mg/kg IV'], r: 1,
      exp: 'Una crisis de más de 5 minutos es estado epiléptico. La primera línea siempre es una benzodiacepina en dosis plena; el error más frecuente es subdosificarla por miedo a la depresión respiratoria. Los fármacos de segunda línea (levetiracetam, valproato o fenitoína) entran a los 20 minutos si la crisis persiste.',
      perla: 'Si no hay acceso venoso, midazolam 10 mg intramuscular es tan eficaz como el lorazepam intravenoso.', ref: 'GPC estado epiléptico; Katzung, cap. 24' },
    { id: 'ac-c2', caso: 'Niña de 7 años con episodios de desconexión de 10 segundos, varias veces al día, con parpadeo rápido, sin caída ni confusión posterior. El electroencefalograma muestra punta-onda a 3 Hz generalizada.',
      q: '¿Cuál es el tratamiento de elección?', o: ['Carbamazepina', 'Etosuximida', 'Fenitoína', 'Gabapentina'], r: 1,
      exp: 'Es una epilepsia de ausencias de la infancia. La etosuximida bloquea el canal de calcio tipo T del circuito tálamo-cortical que genera el patrón de 3 Hz y es la más eficaz con menos efectos adversos cognitivos. El valproato se reserva si además hay crisis tónico-clónicas. Carbamazepina, fenitoína y gabapentina pueden empeorar las ausencias.',
      perla: 'La hiperventilación en el consultorio puede desencadenar la ausencia y confirmar el diagnóstico clínicamente.', ref: 'Katzung, cap. 24; GPC epilepsia en el niño' },
    { id: 'ac-c3', caso: 'Hombre de 45 años con epilepsia focal en tratamiento con fenitoína 300 mg al día y nivel de 14 µg/mL. Por mal control se sube a 400 mg al día. Dos semanas después llega con ataxia, nistagmo y diplopía; el nivel es de 32 µg/mL.',
      q: '¿Qué explica este salto desproporcionado?', o: ['Interacción con otro fármaco', 'Cinética de orden cero por saturación enzimática', 'Mala adherencia previa', 'Insuficiencia renal'], r: 1,
      exp: 'A concentraciones terapéuticas las enzimas que metabolizan la fenitoína ya están saturadas, de modo que la eliminación deja de ser proporcional a la concentración. Un aumento modesto de dosis produce una elevación enorme del nivel y la toxicidad clásica: ataxia, nistagmo, diplopía y, en casos graves, encefalopatía.',
      perla: 'Por eso los ajustes de fenitoína se hacen de 25 a 30 mg y con control de niveles, no de 100 en 100 mg.', ref: 'Goodman & Gilman, cap. 21' },
    { id: 'ac-c4', caso: 'Mujer de 70 años con crisis focales inicia oxcarbazepina. Tres semanas después acude por náusea, confusión y marcha inestable. El sodio sérico es de 118 mEq/L.',
      q: '¿Cuál es el mecanismo de la hiponatremia?', o: ['Diuresis osmótica', 'Síndrome de secreción inadecuada de hormona antidiurética', 'Pérdida renal de sal por el fármaco', 'Insuficiencia suprarrenal'], r: 1,
      exp: 'Carbamazepina y, con más frecuencia, oxcarbazepina producen SIADH: aumentan el efecto de la hormona antidiurética sobre el túbulo colector, con retención de agua libre e hiponatremia dilucional. El riesgo es mayor en ancianos y con diuréticos. Se corrige con restricción hídrica y, muchas veces, cambio de fármaco.',
      perla: 'En todo anciano que inicia oxcarbazepina conviene medir el sodio a las 2 a 4 semanas.', ref: 'Katzung, cap. 24' },
    { id: 'ac-c5', caso: 'Mujer de 30 años con trastorno bipolar y epilepsia toma valproato. Se agrega lamotrigina con el esquema de titulación habitual del fabricante para monoterapia. A los 12 días aparece exantema confluente con afección de mucosas y fiebre.',
      q: '¿Qué error se cometió?', o: ['La lamotrigina está contraindicada con valproato', 'No se redujo la dosis inicial de lamotrigina ni se titularon más lento por la interacción', 'Debió usarse la dosis doble desde el inicio', 'El valproato causó el exantema'], r: 1,
      exp: 'El valproato inhibe la glucuronidación de la lamotrigina y duplica sus concentraciones. Cuando van juntas, la lamotrigina se inicia a la mitad de la dosis habitual y se titula aún más despacio. Un exantema con mucosas y fiebre obliga a suspender de inmediato por sospecha de Stevens-Johnson.',
      perla: 'Si la lamotrigina se interrumpió más de 5 días, se reinicia la titulación desde cero.', ref: 'Katzung, cap. 24; Goodman & Gilman, cap. 21' },
    { id: 'ac-c6', caso: 'Hombre de 35 años con epilepsia focal controlada con carbamazepina inicia tratamiento antituberculoso con rifampicina, isoniazida, pirazinamida y etambutol. Tres semanas después presenta dos crisis tónico-clónicas.',
      q: '¿Cuál es la causa más probable?', o: ['La isoniazida bajó el umbral convulsivo', 'La rifampicina indujo el metabolismo de la carbamazepina y bajaron sus niveles', 'La pirazinamida desplazó a la carbamazepina de la albúmina', 'Desarrolló epilepsia farmacorresistente'], r: 1,
      exp: 'La rifampicina es uno de los inductores enzimáticos más potentes: acelera el metabolismo hepático de la carbamazepina y reduce sus concentraciones hasta perder el control de las crisis. La conducta es medir niveles y ajustar la dosis, o cambiar a un antiepiléptico sin interacciones como el levetiracetam.',
      perla: 'La isoniazida sí puede causar convulsiones, pero por déficit de piridoxina y sobre todo en sobredosis; el escenario clásico aquí es la inducción por rifampicina.', ref: 'Goodman & Gilman, cap. 21 y 61' }
  ]
};
