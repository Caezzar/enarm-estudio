/* Tema: Bases del sistema nervioso autónomo.
   Fuentes: Katzung, 16.ª ed., cap. 6; Goodman & Gilman, 14.ª ed., cap. 8 y 9. */
window.TEMAS = window.TEMAS || {};
window.TEMAS['sna-bases'] = {
  id: 'sna-bases', modulo: 'm2', nombre: 'Bases del sistema autónomo', color: '#f76707',
  intro: 'El módulo entero se sostiene en este tema. Si sabes qué receptor hay en cada órgano y qué pasa al estimularlo o bloquearlo, puedes deducir el efecto y los adversos de casi cualquier fármaco de cardio, anestesia, urología, oftalmología y toxicología sin memorizarlos uno por uno.',
  mapa: { centro: 'Sistema nervioso autónomo', sub: 'Dos divisiones, dos neurotransmisores, cinco familias de receptores', ramas: [
    { t: 'Anatomía', s: 'cómo está armado', c: '#f76707', hijos: ['Siempre **dos neuronas**: pre y posganglionar', '**Simpático**: toracolumbar (T1–L2), ganglio cerca de la médula', '**Parasimpático**: craneosacro (III, VII, IX, X y S2–S4), ganglio en el órgano', '**Médula suprarrenal**: ganglio modificado que libera adrenalina a la sangre'] },
    { t: 'Neurotransmisores', s: 'qué se libera', c: '#0c8599', hijos: ['**Todas** las preganglionares: acetilcolina sobre **N**', 'Posganglionar parasimpática: acetilcolina sobre **M**', 'Posganglionar simpática: **norepinefrina**', 'Excepciones: **sudor** (M) y **riñón** (dopamina D1)'] },
    { t: 'Receptores', s: 'dónde actúa', c: '#7048e8', hijos: ['**α1** Gq: vasoconstricción, midriasis, esfínteres', '**α2** Gi: frena la salida simpática', '**β1** Gs: corazón y renina', '**β2** Gs: bronquio, útero, músculo, metabolismo', '**M1 M2 M3** y **N**'] },
    { t: 'Efectos por órgano', s: 'qué se ve', c: '#2f9e44', hijos: ['Ojo, corazón, bronquio, intestino, vejiga', '**Pupila**: α1 midriasis · M3 miosis', '**Vejiga**: β3 llena · M3 vacía'] },
    { t: 'Síntesis y degradación', s: 'dónde pegan los fármacos', c: '#e03131', hijos: ['Tirosina → DOPA → dopamina → NE → **adrenalina**', 'Recaptación por **NET** (cocaína, tricíclicos)', 'Degradan **MAO** y **COMT**', 'Acetilcolina: **colina + acetil-CoA**, la rompe la **acetilcolinesterasa**'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 6',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 8 y 9',
    'Ganong, Fisiología médica, 26.ª ed., cap. 17'
  ],
  secciones: [
    { id: 'anatomia', titulo: 'Cómo está armado el autónomo',
      esencial: 'Del sistema nervioso central al órgano siempre hay dos neuronas con un ganglio en medio. El simpático sale de T1 a L2 y hace sinapsis cerca de la médula (fibra preganglionar corta, posganglionar larga): una señal se difunde a todo el cuerpo. El parasimpático sale del tallo (III, VII, IX, X) y de S2 a S4, y hace sinapsis dentro del órgano (preganglionar larga, posganglionar corta): su respuesta es puntual.',
      bloques: [
        { fig: 'snaMapa', pie: 'Las dos divisiones del autónomo: de dónde salen, dónde está el ganglio, qué se libera y sobre qué receptor.' },
        { tabla: { cab: ['', 'Simpático', 'Parasimpático'], filas: [
          ['Origen', 'Toracolumbar: T1 a L2', 'Craneosacro: pares III, VII, IX, X y S2 a S4'],
          ['Fibra preganglionar', 'Corta (ganglio paravertebral o prevertebral)', 'Larga (el ganglio está en la pared del órgano)'],
          ['Fibra posganglionar', 'Larga', 'Corta'],
          ['Divergencia', 'Alta: una fibra contacta muchas neuronas, respuesta difusa', 'Baja: respuesta localizada'],
          ['Función global', '"Pelea o corre": gasta energía', '"Descansa y digiere": ahorra energía'],
          ['Tono en reposo', 'Predomina en vasos sanguíneos', 'Predomina en corazón, bronquio, pupila e intestino']
        ] } },
        { ojo: 'En el **corazón** y en el **ojo** domina el tono parasimpático: por eso la atropina (que lo bloquea) sube la frecuencia y dilata la pupila. En los **vasos** casi no hay fibras parasimpáticas: el tono es simpático α1, y ahí actúan los antihipertensivos que vasodilatan.' },
        { p: 'La **médula suprarrenal** es un ganglio simpático modificado: la fibra preganglionar llega directo y, en lugar de una neurona, encuentra células cromafines que liberan a la sangre 80% de **adrenalina** y 20% de **norepinefrina**. Por eso es la única "sinapsis" simpática que produce un efecto hormonal en todo el cuerpo.' },
        { ul: [
          'El **sudor** es la gran excepción: la fibra es anatómicamente simpática, pero libera **acetilcolina** sobre receptores **M**. Por eso la atropina seca y los organofosforados provocan diaforesis, y por eso un β-bloqueador no quita la sudoración de la hipoglucemia.',
          'Las **glándulas sudoríparas apocrinas** de palmas y plantas (estrés) sí responden a adrenérgicos.',
          'El **riñón** recibe fibras simpáticas que liberan **dopamina** sobre receptores **D1**: vasodilatación renal y natriuresis.',
          'El **músculo esquelético** no es autónomo: la placa neuromuscular es somática, con acetilcolina sobre receptores **nicotínicos Nm**.'
        ] }
      ] },
    { id: 'neurotransmisores', titulo: 'Síntesis, liberación y degradación',
      esencial: 'Noradrenalina: tirosina → DOPA → dopamina → norepinefrina (y en la suprarrenal → adrenalina). Lo que termina su acción no es una enzima, es la recaptación por el transportador NET; después la degradan MAO y COMT. Acetilcolina: colina + acetil-CoA por la colina-acetiltransferasa, y la destruye en milisegundos la acetilcolinesterasa.',
      bloques: [
        { fig: 'sinapsisSna', pie: 'La sinapsis adrenérgica y la colinérgica, con el punto donde pega cada grupo de fármacos.' },
        { tabla: { cab: ['Paso', 'Enzima o transportador', 'Fármaco o tóxico que lo bloquea'], filas: [
          ['Tirosina → DOPA', 'Tirosina hidroxilasa (paso limitante)', 'Metirosina (feocromocitoma)'],
          ['DOPA → dopamina', 'DOPA descarboxilasa', 'Carbidopa y benseracida (en parkinson, fuera del cerebro)'],
          ['Dopamina dentro de la vesícula', 'VMAT', 'Reserpina (vacía la vesícula)'],
          ['Dopamina → norepinefrina', 'Dopamina β-hidroxilasa (dentro de la vesícula)', '—'],
          ['Norepinefrina → adrenalina', 'PNMT (solo en médula suprarrenal, necesita cortisol)', '—'],
          ['Liberación de la vesícula', 'Entrada de calcio', 'Guanetidina y bretilio la impiden; anfetamina y tiramina la fuerzan al revés'],
          ['Fin del efecto', 'Recaptación por NET (70 a 90%)', 'Cocaína, tricíclicos, IRSN: la noradrenalina se acumula'],
          ['Degradación', 'MAO (en la neurona) y COMT (fuera)', 'IMAO, entacapona, tolcapona']
        ] } },
        { mnemo: 'La vía de síntesis en orden: **Ti**rosina → **D**OPA → **D**opamina → **N**orepinefrina → **A**drenalina. "**Ti D D N A**". Y recuerda que la última flecha solo ocurre en la suprarrenal, porque es la única con PNMT.' },
        { p: '**El autorreceptor α2 es clave.** La propia noradrenalina liberada estimula receptores α2 presinápticos que **frenan** su liberación (retroalimentación negativa). Un agonista α2 (clonidina, alfametildopa, dexmedetomidina) aprovecha esto: baja la salida simpática y con ella la presión. Un antagonista α2 (fentolamina, mirtazapina) la aumenta.' },
        { ojo: 'La **cocaína** bloquea el NET: la noradrenalina se queda en la sinapsis y produce vasoconstricción, taquicardia, hipertensión e isquemia. Por eso en intoxicación por cocaína **no se dan β-bloqueadores solos** (quedaría el α1 sin oposición): se usan benzodiacepinas y vasodilatadores.' },
        { ul: [
          'La **acetilcolina** se sintetiza en el citoplasma (colina-acetiltransferasa) y entra a la vesícula por **VAT**; el **hemicolinio** bloquea la entrada de colina y la **toxina botulínica** impide la fusión de la vesícula (de ahí la parálisis flácida).',
          'La **acetilcolinesterasa** de la sinapsis la rompe en colina y acetato en microsegundos. Es la enzima que inhiben neostigmina, piridostigmina, fisostigmina, donepezilo y los organofosforados.',
          'La **pseudocolinesterasa (butirilcolinesterasa)** del plasma degrada succinilcolina, ésteres anestésicos locales y mivacurio. Si está deficiente por genética, la succinilcolina produce apnea prolongada.'
        ] }
      ] },
    { id: 'receptores', titulo: 'Los receptores: α, β, M, N y D',
      esencial: 'Cinco familias que debes tener grabadas. α1 (Gq) vasoconstricción, midriasis y contracción de esfínteres. α2 (Gi) frena la salida simpática. β1 (Gs) corazón y renina. β2 (Gs) relaja bronquio, útero y vaso muscular. β3 vejiga y lipólisis. M1 nervioso y estómago, M2 corazón (frena), M3 glándulas y músculo liso. N en ganglio (Nn) y placa neuromuscular (Nm).',
      bloques: [
        { fig: 'receptoresSna', pie: 'Cada receptor con su proteína G, sus órganos y el efecto que produce al estimularlo.' },
        { tabla: { cab: ['Receptor', 'Proteína G y segundo mensajero', 'Dónde está y qué hace al estimularse'], filas: [
          ['α1', 'Gq → IP3, DAG, ↑ Ca²⁺', 'Vaso (vasoconstricción), músculo radial del iris (midriasis), esfínter vesical y próstata (retención), hígado (glucogenólisis). Sube la presión'],
          ['α2', 'Gi → ↓ AMPc', 'Terminal presináptica (frena la liberación de noradrenalina), tallo cerebral (baja la presión), plaqueta (agrega), páncreas (↓ insulina)'],
          ['β1', 'Gs → ↑ AMPc', 'Corazón: ↑ frecuencia, contractilidad, conducción AV. Riñón: ↑ renina'],
          ['β2', 'Gs → ↑ AMPc', 'Bronquio (broncodilata), útero (relaja), vaso del músculo (dilata), hígado y músculo (glucogenólisis), páncreas (↑ insulina), entrada de K⁺ a la célula'],
          ['β3', 'Gs → ↑ AMPc', 'Vejiga (relaja el detrusor: mirabegrón) y tejido adiposo (lipólisis)'],
          ['M1', 'Gq', 'Ganglios y sistema nervioso central; células parietales del estómago (↑ ácido)'],
          ['M2', 'Gi', 'Corazón: ↓ frecuencia y ↓ conducción AV (el "freno vagal")'],
          ['M3', 'Gq', 'Glándulas (saliva, lágrima, sudor, bronquio), músculo liso (broncoconstricción, peristalsis, contrae detrusor), esfínter del iris (miosis) y músculo ciliar (acomodación), endotelio (óxido nítrico → vasodilatación)'],
          ['Nn (ganglionar)', 'Canal iónico (Na⁺/K⁺)', 'Todos los ganglios autónomos y la médula suprarrenal. Lo estimula la nicotina'],
          ['Nm (placa)', 'Canal iónico', 'Unión neuromuscular: contracción del músculo esquelético'],
          ['D1', 'Gs', 'Vaso renal, mesentérico y coronario: vasodilatación y natriuresis (dopamina en dosis baja, fenoldopam)']
        ] } },
        { mnemo: 'Para la proteína G, el truco clásico: **"qiss and qiq till you\'re siq of sqs"** → α1 **q**, α2 **i**, β1 **s**, β2 **s**, M1 **q**, M2 **i**, M3 **q**, D1 **s**, D2 **i**, H1 **q**, H2 **s**, V1 **q**, V2 **s**. Regla rápida: **todo lo que lleva 1 o 3 en muscarínicos es Gq; M2 y α2 son Gi; todos los β son Gs**.' },
        { ojo: 'Pregunta clásica: **¿qué receptor media la vasodilatación por acetilcolina si los vasos casi no tienen inervación parasimpática?** El **M3 del endotelio**, que libera óxido nítrico. Si el endotelio está dañado, la acetilcolina produce el efecto contrario (vasoconstricción del músculo liso).' },
        { p: '**El reflejo barorreceptor explica la mitad de las preguntas.** Si un fármaco sube la presión (α1), el barorreflejo responde con bradicardia refleja (vagal). Si la baja (vasodilatadores), responde con taquicardia refleja. Por eso la fenilefrina causa bradicardia y la hidralazina taquicardia, sin que ninguna toque directamente el corazón.' },
        { ul: [
          '**Dosis-dependencia de la adrenalina:** en dosis baja predomina β2 (vasodilatación y puede bajar la presión diastólica); en dosis alta domina α1 (vasoconstricción). Esa es la base de la "reversión de la adrenalina" con un bloqueador α.',
          '**Afinidad relativa:** la noradrenalina casi no toca β2; el isoproterenol es β puro; la fenilefrina es α1 puro.'
        ] }
      ] },
    { id: 'organos', titulo: 'Efectos órgano por órgano',
      esencial: 'Esta tabla es el tema. Memorízala y los cuatro temas siguientes se vuelven deducción: un agonista produce la columna de su división y un antagonista produce la columna de la división contraria.',
      bloques: [
        { tabla: { cab: ['Órgano', 'Simpático (receptor y efecto)', 'Parasimpático (receptor y efecto)'], filas: [
          ['Pupila', 'α1: midriasis (contrae el músculo radial)', 'M3: miosis (contrae el esfínter del iris)'],
          ['Músculo ciliar', 'β2: relaja (visión lejana)', 'M3: contrae (acomodación para cerca)'],
          ['Humor acuoso', 'β: lo produce · α2: lo disminuye', 'M3: aumenta el drenaje por la malla trabecular'],
          ['Frecuencia cardiaca', 'β1: aumenta', 'M2: disminuye'],
          ['Contractilidad', 'β1: aumenta', 'M2: disminuye (poco, sobre todo en aurícula)'],
          ['Nodo AV', 'β1: conduce más rápido', 'M2: enlentece (de ahí la adenosina y la digoxina en la taquicardia)'],
          ['Arteriolas de piel y víscera', 'α1: contrae', 'Sin inervación significativa'],
          ['Arteriolas del músculo', 'β2: dilata (α1 también contrae)', '—'],
          ['Vena', 'α1: contrae (sube el retorno venoso)', '—'],
          ['Bronquio', 'β2: broncodilata', 'M3: broncoconstricción y secreción'],
          ['Tubo digestivo', 'α2 y β2: ↓ motilidad y tono · α1: contrae esfínteres', 'M3: ↑ peristalsis y secreción, relaja esfínteres'],
          ['Vejiga: detrusor', 'β3: relaja (se llena)', 'M3: contrae (orina)'],
          ['Vejiga: esfínter interno', 'α1: contrae (retiene)', 'Relaja'],
          ['Útero', 'β2: relaja (tocolisis) · α1: contrae', '—'],
          ['Genitales', 'α1: eyaculación', 'M: erección'],
          ['Glándulas salivales y lagrimales', 'α1: secreción espesa escasa', 'M3: secreción abundante'],
          ['Glándulas sudoríparas', '**M** (excepción colinérgica): sudor generalizado · α1 en palmas', '—'],
          ['Riñón', 'β1: ↑ renina · D1: vasodilata', '—'],
          ['Hígado y músculo', 'α1 y β2: glucogenólisis y gluconeogénesis (↑ glucosa)', '—'],
          ['Tejido adiposo', 'β3: lipólisis', '—'],
          ['Páncreas (islote)', 'α2: ↓ insulina · β2: ↑ insulina', 'M3: ↑ insulina'],
          ['Potasio sérico', 'β2: lo mete a la célula (↓ K⁺ sérico)', '—']
        ] } },
        { mnemo: 'Para la vejiga y la próstata: **"β3 llena, M3 vacía, α1 retiene"**. De ahí sale todo el tema de urología: mirabegrón (β3) y oxibutinina (anti-M3) para la vejiga hiperactiva; tamsulosina (anti-α1) para la hiperplasia prostática.' },
        { ojo: 'Para el ojo: **α1 y M3 hacen cosas opuestas en la pupila pero el glaucoma no sigue esa lógica**. En glaucoma de ángulo abierto bajan la presión los β-bloqueadores (timolol, menos producción), los agonistas α2 (brimonidina), los análogos de prostaglandina y los inhibidores de anhidrasa carbónica. En el de ángulo **cerrado** sirve la pilocarpina (M3: miosis que abre el ángulo) y están contraindicados los midriáticos.' },
        { p: '**Cómo usar la tabla para deducir efectos adversos.** Un antimuscarínico bloquea la columna derecha: midriasis y visión borrosa, boca seca, taquicardia, estreñimiento, retención urinaria, piel seca y caliente, delirio. Un β-bloqueador bloquea β1 y β2: bradicardia, broncoespasmo, fatiga, hipoglucemia enmascarada. No son listas que memorizar: son la misma tabla leída al revés.' }
      ] },
    { id: 'toxindromes', titulo: 'Los cuatro síndromes del autónomo',
      esencial: 'Casi todo caso clínico del módulo cae en uno de cuatro cuadros: colinérgico (organofosforados), anticolinérgico, simpaticomimético y simpaticolítico. Reconocer el cuadro da el fármaco y el antídoto.',
      bloques: [
        { flujo: [
          { e: 'Paso 1', t: 'Mira la piel y las pupilas', d: 'Húmeda con miosis: colinérgico. Seca y caliente con midriasis: anticolinérgico. Húmeda con midriasis: simpaticomimético.', c: '#f76707' },
          { e: 'Paso 2', t: 'Oye el abdomen y revisa la vejiga', d: 'Ruidos aumentados y diarrea: colinérgico. Silencio abdominal y globo vesical: anticolinérgico.', c: '#0c8599' },
          { e: 'Paso 3', t: 'Mide frecuencia y presión', d: 'Bradicardia con broncorrea: colinérgico. Taquicardia e hipertensión: anticolinérgico o simpaticomimético.', c: '#7048e8' },
          { e: 'Paso 4', t: 'Da el antídoto', d: 'Colinérgico: atropina (hasta secar bronquios) + pralidoxima. Anticolinérgico: fisostigmina. Simpaticomimético: benzodiacepinas.', c: '#2f9e44' }
        ] },
        { tabla: { cab: ['', 'Colinérgico', 'Anticolinérgico', 'Simpaticomimético'], filas: [
          ['Causa típica', 'Organofosforados, carbamatos, exceso de neostigmina, setas', 'Atropina, antihistamínicos, tricíclicos, antipsicóticos, toloache', 'Cocaína, anfetaminas, teofilina, descongestivos'],
          ['Pupila', 'Miosis puntiforme', 'Midriasis', 'Midriasis'],
          ['Piel', 'Diaforesis', 'Seca, caliente y enrojecida', 'Diaforesis'],
          ['Frecuencia', 'Bradicardia', 'Taquicardia', 'Taquicardia'],
          ['Abdomen', 'Diarrea, cólico, ruidos aumentados', 'Íleo, estreñimiento', 'Normal o aumentado'],
          ['Vejiga', 'Incontinencia', 'Retención (globo vesical)', 'Retención'],
          ['Pulmón', 'Broncorrea y sibilancias (lo que mata)', 'Seco', 'Normal'],
          ['Nervioso central', 'Confusión, convulsiones, coma, fasciculaciones', 'Delirio agitado, alucinaciones, mioclonías', 'Agitación, psicosis, convulsiones'],
          ['Tratamiento', 'Atropina + pralidoxima, descontaminación', 'Soporte; fisostigmina si es grave', 'Benzodiacepinas, enfriamiento, vasodilatadores']
        ] } },
        { mnemo: 'Síndrome colinérgico muscarínico: **DUMBBELSS** (Diarrea, Urinación, Miosis, Bradicardia, Broncoespasmo, Broncorrea, Emesis, Lagrimeo, Sialorrea, Sudoración) o en español **"todo lo que escurre, escurre"**. Los efectos **nicotínicos** se recuerdan con los **"días de la semana"**: fasciculaciones, debilidad, parálisis, taquicardia e hipertensión iniciales.' },
        { ojo: 'En intoxicación por organofosforados la **meta de la atropina es secar las secreciones bronquiales**, no normalizar la frecuencia ni las pupilas; se titula en dosis que pueden llegar a decenas de miligramos. La **pralidoxima** reactiva la acetilcolinesterasa antes de que "envejezca" y es la única que corrige los síntomas **nicotínicos** (debilidad y fasciculaciones).' },
        { p: 'El **síndrome anticolinérgico** se recuerda con la frase clásica: rojo como betabel (rubor), seco como hueso (anhidrosis), caliente como liebre (hipertermia), ciego como murciélago (midriasis y cicloplejía), loco como sombrerero (delirio) y "lleno como un tonel" (retención urinaria). La **fisostigmina** es el antídoto porque, al ser amina terciaria, cruza la barrera hematoencefálica; está contraindicada si hay sospecha de intoxicación por tricíclicos con QRS ancho (riesgo de asistolia y convulsiones).' }
      ] }
  ],

  tarjetas: [
    { id: 'sb-t1', s: 'anatomia', f: '¿De qué segmentos medulares sale el simpático y de cuáles el parasimpático?', b: ['Simpático: toracolumbar, T1 a L2', 'Parasimpático: craneosacro, pares III, VII, IX y X, más S2 a S4'] },
    { id: 'sb-t2', s: 'anatomia', f: '¿Cuál división tiene la fibra preganglionar corta y por qué importa?', b: 'El simpático: su ganglio está cerca de la médula, con mucha divergencia, así que la respuesta es difusa y generalizada. El parasimpático tiene el ganglio en el órgano: respuesta localizada.' },
    { id: 'sb-t3', s: 'anatomia', f: '¿Qué es la médula suprarrenal desde el punto de vista del autónomo?', b: 'Un ganglio simpático modificado: la fibra preganglionar colinérgica (N) llega directo y libera a la sangre 80% adrenalina y 20% norepinefrina.' },
    { id: 'sb-t4', s: 'anatomia', f: 'Las tres excepciones a la regla "simpático = noradrenalina"', b: ['Glándulas sudoríparas: acetilcolina sobre receptores M', 'Riñón: dopamina sobre receptores D1', 'Médula suprarrenal: no hay posganglionar, libera adrenalina a la sangre'] },
    { id: 'sb-t5', s: 'anatomia', f: '¿Qué neurotransmisor y receptor hay en TODOS los ganglios autónomos?', b: 'Acetilcolina sobre receptores nicotínicos ganglionares (Nn), tanto en el simpático como en el parasimpático.' },
    { id: 'sb-t6', s: 'anatomia', f: '¿Por qué la atropina sube la frecuencia cardiaca y dilata la pupila?', b: 'Porque en el corazón y en el ojo el tono de reposo es parasimpático: al bloquear M2 y M3 queda descubierto el simpático.' },
    { id: 'sb-t7', s: 'neurotransmisores', f: '¿Cuál es la vía de síntesis de las catecolaminas, en orden?', b: ['Tirosina → DOPA (tirosina hidroxilasa, paso limitante)', 'DOPA → dopamina (DOPA descarboxilasa)', 'Dopamina → norepinefrina (dopamina β-hidroxilasa, dentro de la vesícula)', 'Norepinefrina → adrenalina (PNMT, solo en médula suprarrenal)'] },
    { id: 'sb-t8', s: 'neurotransmisores', f: '¿Cuál es el paso limitante de la síntesis de catecolaminas y qué lo inhibe?', b: 'La tirosina hidroxilasa (tirosina → DOPA). La inhibe la metirosina, que se usa en feocromocitoma.' },
    { id: 'sb-t9', s: 'neurotransmisores', f: '¿Qué termina principalmente la acción de la noradrenalina en la sinapsis?', b: 'La recaptación por el transportador NET (70 a 90%), no una enzima. Después la degradan MAO (intraneuronal) y COMT (extraneuronal).' },
    { id: 'sb-t10', s: 'neurotransmisores', f: '¿Qué fármacos bloquean el transportador NET?', b: ['Cocaína', 'Antidepresivos tricíclicos', 'IRSN (venlafaxina, duloxetina)', 'Atomoxetina'] },
    { id: 'sb-t11', s: 'neurotransmisores', f: '¿Qué hace la reserpina y qué la guanetidina?', b: 'Reserpina: bloquea el VMAT, la vesícula no se llena y la catecolamina se degrada (depleción). Guanetidina y bretilio: impiden la liberación de la vesícula.' },
    { id: 'sb-t12', s: 'neurotransmisores', f: '¿Para qué sirve el autorreceptor α2 presináptico?', b: 'Es retroalimentación negativa: la noradrenalina liberada frena su propia liberación. Los agonistas α2 (clonidina, alfametildopa, dexmedetomidina) aprovechan esto para bajar la presión.' },
    { id: 'sb-t13', s: 'neurotransmisores', f: '¿Qué enzima sintetiza la acetilcolina y cuál la destruye?', b: 'La sintetiza la colina-acetiltransferasa (colina + acetil-CoA) y la destruye la acetilcolinesterasa en la sinapsis.' },
    { id: 'sb-t14', s: 'neurotransmisores', f: '¿Qué hace la toxina botulínica en la sinapsis colinérgica?', b: 'Rompe proteínas SNARE e impide la fusión de la vesícula con la membrana: no se libera acetilcolina y hay parálisis flácida con anticolinérgicos sistémicos.' },
    { id: 'sb-t15', s: 'neurotransmisores', f: '¿Qué degrada la pseudocolinesterasa plasmática?', b: ['Succinilcolina', 'Mivacurio', 'Anestésicos locales tipo éster (procaína, cocaína, tetracaína)'] },
    { id: 'sb-t16', s: 'receptores', f: '¿Qué proteína G usa cada receptor adrenérgico y muscarínico?', b: ['Gq: α1, M1, M3', 'Gi: α2, M2', 'Gs: β1, β2, β3, D1'] },
    { id: 'sb-t17', s: 'receptores', f: 'Efectos de estimular α1', b: ['Vasoconstricción arterial y venosa (sube la presión)', 'Midriasis (músculo radial del iris)', 'Contracción del esfínter vesical y la próstata (retención)', 'Contracción de esfínteres digestivos', 'Glucogenólisis hepática'] },
    { id: 'sb-t18', s: 'receptores', f: 'Efectos de estimular α2', b: ['Presináptico: frena la liberación de noradrenalina', 'Central (tallo): baja la presión arterial', 'Plaqueta: agregación', 'Páncreas: baja la insulina'] },
    { id: 'sb-t19', s: 'receptores', f: 'Efectos de estimular β1', b: ['Corazón: aumenta frecuencia, contractilidad y velocidad de conducción AV', 'Riñón: aumenta la liberación de renina'] },
    { id: 'sb-t20', s: 'receptores', f: 'Efectos de estimular β2', b: ['Broncodilatación', 'Relajación uterina (tocolisis)', 'Vasodilatación del músculo esquelético', 'Glucogenólisis e hiperglucemia', 'Entrada de potasio a la célula (hipopotasemia)', 'Temblor fino'] },
    { id: 'sb-t21', s: 'receptores', f: '¿Qué hace β3 y qué fármaco lo usa?', b: 'Relaja el detrusor (vejiga) y produce lipólisis. El mirabegrón, agonista β3, trata la vejiga hiperactiva sin efectos anticolinérgicos.' },
    { id: 'sb-t22', s: 'receptores', f: '¿Qué hace cada receptor muscarínico?', b: ['M1: nervioso central, ganglios y células parietales (ácido gástrico)', 'M2: corazón, baja la frecuencia y la conducción AV', 'M3: glándulas y músculo liso (secreción, broncoconstricción, peristalsis, miosis, contracción del detrusor) y endotelio (óxido nítrico)'] },
    { id: 'sb-t23', s: 'receptores', f: 'Diferencia entre receptor nicotínico Nn y Nm', b: 'Nn: en los ganglios autónomos y la médula suprarrenal (lo bloquean los ganglioplégicos como el trimetafán, lo estimula la nicotina). Nm: en la placa neuromuscular (lo bloquean los relajantes musculares).' },
    { id: 'sb-t24', s: 'receptores', f: '¿Qué receptor media la vasodilatación por acetilcolina?', b: 'El M3 del endotelio: libera óxido nítrico, que relaja el músculo liso vascular. Si el endotelio está dañado, el efecto se invierte.' },
    { id: 'sb-t25', s: 'receptores', f: '¿Qué es el reflejo barorreceptor y cómo cambia el efecto de un fármaco?', b: 'Si la presión sube, el barorreflejo produce bradicardia vagal (fenilefrina). Si baja, taquicardia refleja (hidralazina, minoxidil, nitratos). Explica cambios de frecuencia en fármacos que no tocan el corazón.' },
    { id: 'sb-t26', s: 'organos', f: '¿Qué pasa con la pupila con simpático y con parasimpático?', b: 'Simpático α1: contrae el músculo radial → midriasis. Parasimpático M3: contrae el esfínter del iris → miosis. El músculo ciliar es M3: contrae para ver de cerca (acomodación).' },
    { id: 'sb-t27', s: 'organos', f: '¿Qué receptores controlan la vejiga?', b: ['β3: relaja el detrusor (almacena orina)', 'α1: contrae el esfínter interno y la próstata (retiene)', 'M3: contrae el detrusor (vacía)'] },
    { id: 'sb-t28', s: 'organos', f: '¿Por qué un β-bloqueador no enmascara la diaforesis de la hipoglucemia?', b: 'Porque la sudoración está mediada por receptores muscarínicos (fibras simpáticas colinérgicas). Sí enmascara temblor, taquicardia y palpitaciones, que son β.' },
    { id: 'sb-t29', s: 'organos', f: '¿Qué receptor usa el útero para relajarse y para qué sirve en clínica?', b: 'β2: los agonistas β2 (terbutalina, isoxsuprina) son tocolíticos y retrasan el parto prematuro. α1 lo contrae.' },
    { id: 'sb-t30', s: 'organos', f: '¿Qué efecto tiene el simpático sobre el potasio y la glucosa?', b: 'β2 mete potasio a la célula (por eso el salbutamol trata la hiperpotasemia) y aumenta la glucosa por glucogenólisis. α2 baja la insulina.' },
    { id: 'sb-t31', s: 'organos', f: 'Erección y eyaculación: ¿qué división controla cada una?', b: 'Erección: parasimpático (M, óxido nítrico). Eyaculación: simpático (α1). "Point and shoot": parasimpático apunta, simpático dispara.' },
    { id: 'sb-t32', s: 'toxindromes', f: 'Signos del síndrome colinérgico muscarínico (DUMBBELSS)', b: ['Diarrea', 'Urinación (incontinencia)', 'Miosis', 'Bradicardia y Broncoespasmo', 'Broncorrea', 'Emesis', 'Lagrimeo', 'Sialorrea y Sudoración'] },
    { id: 'sb-t33', s: 'toxindromes', f: '¿Qué mata en la intoxicación por organofosforados y cuál es la meta de la atropina?', b: 'Mata la insuficiencia respiratoria por broncorrea, broncoespasmo y debilidad diafragmática. La meta de la atropina es secar las secreciones bronquiales, no la frecuencia ni la pupila.' },
    { id: 'sb-t34', s: 'toxindromes', f: '¿Para qué sirve la pralidoxima y por qué hay que darla pronto?', b: 'Reactiva la acetilcolinesterasa fosforilada y es la única que corrige los síntomas nicotínicos (fasciculaciones, debilidad). Si la enzima "envejece" (horas), ya no se puede reactivar.' },
    { id: 'sb-t35', s: 'toxindromes', f: 'Signos del síndrome anticolinérgico', b: ['Rojo como betabel: rubor', 'Seco como hueso: piel y mucosas secas', 'Caliente como liebre: hipertermia', 'Ciego como murciélago: midriasis y visión borrosa', 'Loco como sombrerero: delirio agitado', 'Lleno como tonel: retención urinaria'] },
    { id: 'sb-t36', s: 'toxindromes', f: '¿Cuál es el antídoto del síndrome anticolinérgico y cuándo NO se usa?', b: 'Fisostigmina (amina terciaria que cruza la barrera hematoencefálica). No se usa si se sospechan antidepresivos tricíclicos con QRS ancho: riesgo de convulsiones y asistolia.' },
    { id: 'sb-t37', s: 'toxindromes', f: '¿Cómo se diferencia un síndrome anticolinérgico de uno simpaticomimético?', b: 'Los dos tienen midriasis, taquicardia e hipertermia. El anticolinérgico tiene piel SECA y ruidos intestinales ausentes; el simpaticomimético tiene diaforesis y ruidos presentes.' },
    { id: 'sb-t38', s: 'toxindromes', f: '¿Por qué no se dan β-bloqueadores solos en intoxicación por cocaína?', b: 'Porque al bloquear β2 (vasodilatador) queda el α1 sin oposición: vasoconstricción y crisis hipertensiva. Se usan benzodiacepinas y vasodilatadores (nitroglicerina, fentolamina).' }
  ],

  quiz: [
    { id: 'sb-q1', q: '¿Qué neurotransmisor y receptor hay en la sinapsis ganglionar del simpático?', o: ['Noradrenalina sobre α1', 'Acetilcolina sobre nicotínico', 'Acetilcolina sobre M2', 'Adrenalina sobre β1'], r: 1, exp: 'Todas las fibras preganglionares, simpáticas y parasimpáticas, son colinérgicas y actúan sobre receptores nicotínicos ganglionares (Nn).' },
    { id: 'sb-q2', q: 'La inervación de las glándulas sudoríparas es:', o: ['Simpática con noradrenalina sobre α1', 'Simpática con acetilcolina sobre receptores muscarínicos', 'Parasimpática con acetilcolina sobre M3', 'Somática'], r: 1, exp: 'Es la excepción clásica: fibra anatómicamente simpática pero colinérgica. Por eso la atropina produce anhidrosis e hipertermia.' },
    { id: 'sb-q3', q: 'Los receptores α1, M1 y M3 se acoplan a:', o: ['Gs', 'Gi', 'Gq', 'Canal iónico'], r: 2, exp: 'Gq activa la fosfolipasa C: IP3 libera calcio y DAG activa la proteína cinasa C. Por eso contraen músculo liso y aumentan secreciones.' },
    { id: 'sb-q4', q: '¿Qué receptor relaja el detrusor de la vejiga?', o: ['M3', 'α1', 'β3', 'β1'], r: 2, exp: 'β3 relaja el detrusor y permite almacenar orina; es el blanco del mirabegrón. M3 lo contrae y α1 cierra el esfínter interno.' },
    { id: 'sb-q5', q: 'El paso limitante en la síntesis de catecolaminas es:', o: ['DOPA descarboxilasa', 'Tirosina hidroxilasa', 'Dopamina β-hidroxilasa', 'PNMT'], r: 1, exp: 'La tirosina hidroxilasa convierte tirosina en DOPA y regula toda la vía. La inhibe la metirosina.' },
    { id: 'sb-q6', q: '¿Qué enzima solo existe en la médula suprarrenal?', o: ['MAO', 'COMT', 'PNMT', 'Dopamina β-hidroxilasa'], r: 2, exp: 'La feniletanolamina-N-metiltransferasa convierte noradrenalina en adrenalina y requiere cortisol del sistema portal suprarrenal.' },
    { id: 'sb-q7', q: 'La acción de la noradrenalina en la sinapsis termina principalmente por:', o: ['Degradación por MAO', 'Degradación por COMT', 'Recaptación por el transportador NET', 'Difusión al plasma'], r: 2, exp: 'La recaptación neuronal explica 70 a 90%. Por eso la cocaína y los tricíclicos, que bloquean el NET, producen efectos adrenérgicos intensos.' },
    { id: 'sb-q8', q: 'Un agonista α2 central como la clonidina baja la presión porque:', o: ['Bloquea los receptores β1 cardiacos', 'Reduce la salida simpática del tallo cerebral', 'Dilata directamente la arteriola', 'Inhibe la enzima convertidora'], r: 1, exp: 'El α2 es un receptor inhibitorio: estimularlo en el tallo y en la terminal presináptica reduce la liberación de noradrenalina.' },
    { id: 'sb-q9', q: 'La vasodilatación producida por acetilcolina depende de:', o: ['Receptores β2 del músculo liso', 'Receptores M3 del endotelio que liberan óxido nítrico', 'Receptores M2 del músculo liso', 'Receptores D1'], r: 1, exp: 'Los vasos casi no tienen inervación colinérgica, pero sí receptores M3 endoteliales. Con endotelio dañado el efecto se invierte.' },
    { id: 'sb-q10', q: 'La fenilefrina produce bradicardia porque:', o: ['Estimula receptores M2 cardiacos', 'Bloquea receptores β1', 'Sube la presión y activa el reflejo barorreceptor', 'Enlentece el nodo AV directamente'], r: 2, exp: 'Es bradicardia refleja: el barorreflejo responde al aumento de presión por vasoconstricción α1 con descarga vagal.' },
    { id: 'sb-q11', q: 'Paciente con miosis puntiforme, sialorrea, broncorrea, bradicardia y fasciculaciones. El síndrome es:', o: ['Anticolinérgico', 'Colinérgico', 'Simpaticomimético', 'Serotoninérgico'], r: 1, exp: 'Es el cuadro muscarínico y nicotínico del exceso de acetilcolina, típico de organofosforados. Tratamiento: atropina y pralidoxima.' },
    { id: 'sb-q12', q: '¿Qué dato distingue un síndrome anticolinérgico de uno simpaticomimético?', o: ['La midriasis', 'La taquicardia', 'La piel seca y los ruidos intestinales ausentes', 'La hipertermia'], r: 2, exp: 'Los dos dan midriasis, taquicardia e hipertermia. Solo el anticolinérgico seca la piel y produce íleo y retención urinaria.' },
    { id: 'sb-q13', q: '¿Qué receptor media la entrada de potasio a la célula?', o: ['α1', 'α2', 'β2', 'M3'], r: 2, exp: 'β2 activa la bomba Na/K: por eso el salbutamol nebulizado se usa en hiperpotasemia y puede causar hipopotasemia.' },
    { id: 'sb-q14', q: 'La toxina botulínica produce parálisis flácida porque:', o: ['Bloquea el receptor nicotínico', 'Impide la liberación de acetilcolina de la vesícula', 'Inhibe la acetilcolinesterasa', 'Bloquea el canal de sodio'], r: 1, exp: 'Rompe proteínas SNARE y evita la fusión de la vesícula. También produce efectos antimuscarínicos: boca seca, íleo, retención.' },
    { id: 'sb-q15', q: 'Erección y eyaculación están mediadas, respectivamente, por:', o: ['Simpático y parasimpático', 'Parasimpático y simpático', 'Ambas por simpático', 'Ambas por parasimpático'], r: 1, exp: 'Parasimpático (óxido nítrico) para la erección y simpático α1 para la eyaculación. De ahí la eyaculación retrógrada con bloqueadores α1.' }
  ],

  casosBanco: ['sna1', 'sna2', 'sna9'],
  casos: [
    { id: 'sb-c1', caso: 'Niño de 6 años llega por ingesta accidental del contenido de una botella de insecticida. Tiene miosis puntiforme, sialorrea abundante, estertores húmedos difusos, FC 50 lpm, incontinencia urinaria y fasciculaciones en los párpados.',
      q: '¿Cuál es el objetivo terapéutico de la atropina en este paciente?', o: ['Normalizar el diámetro pupilar', 'Llevar la frecuencia cardiaca a 100 lpm', 'Secar las secreciones bronquiales', 'Corregir las fasciculaciones'], r: 2,
      exp: 'Lo que mata en la intoxicación por organofosforados es la insuficiencia respiratoria por broncorrea, broncoespasmo y debilidad muscular. La atropina se titula en dosis crecientes hasta que el tórax queda limpio; las pupilas pueden seguir mióticas mucho tiempo. Las fasciculaciones son nicotínicas y solo responden a la pralidoxima.',
      perla: 'La atropina no tiene techo en esta intoxicación: se duplica la dosis cada 5 minutos hasta secar bronquios.', ref: 'Katzung, cap. 7 y 58' },
    { id: 'sb-c2', caso: 'Adolescente de 16 años es llevado a urgencias por agitación y alucinaciones después de tomar una infusión de "toloache". Está febril a 38.9 °C, con piel seca y enrojecida, pupilas de 7 mm, FC 130 lpm, abdomen silente y globo vesical.',
      q: '¿Cuál es el mecanismo del cuadro?', o: ['Exceso de acetilcolina en receptores muscarínicos', 'Bloqueo de receptores muscarínicos', 'Bloqueo de receptores nicotínicos', 'Estimulación de receptores α1'], r: 1,
      exp: 'El toloache (Datura) contiene atropina y escopolamina: antagonistas muscarínicos. Al bloquear M3 se pierden secreciones (piel y mucosas secas, hipertermia por no sudar), hay midriasis y cicloplejía, íleo y retención urinaria; al bloquear M2 hay taquicardia; en el sistema nervioso central, delirio agitado.',
      perla: 'La hipertermia anticolinérgica se trata con medidas físicas: no sirve el paracetamol porque el problema es la falta de sudoración.', ref: 'Goodman & Gilman, cap. 9' },
    { id: 'sb-c3', caso: 'Hombre de 70 años con hiperplasia prostática toma tamsulosina. Acude por una infección respiratoria y en la farmacia le dan un jarabe con difenhidramina y fenilefrina. Horas después no puede orinar y tiene dolor hipogástrico con globo vesical.',
      q: '¿Qué explica la retención aguda de orina?', o: ['La tamsulosina bloqueó el detrusor', 'El antihistamínico bloqueó M3 del detrusor y la fenilefrina contrajo el esfínter α1', 'La fenilefrina relajó el detrusor por β3', 'Hubo estimulación parasimpática excesiva'], r: 1,
      exp: 'Para orinar se necesita que M3 contraiga el detrusor y que el esfínter interno α1 se relaje. La difenhidramina es un antihistamínico de primera generación con potente efecto antimuscarínico (bloquea M3: el detrusor no contrae) y la fenilefrina es agonista α1 (cierra el esfínter). La suma en un paciente con obstrucción prostática precipita la retención.',
      perla: 'Por esto los descongestivos y antihistamínicos de primera generación se evitan en varones con síntomas prostáticos y en glaucoma de ángulo cerrado.', ref: 'Katzung, cap. 6 y 8' },
    { id: 'sb-c4', caso: 'Mujer de 28 años en trabajo de parto prematuro de 30 semanas de gestación. Se decide frenar las contracciones mientras se aplica esquema de maduración pulmonar.',
      q: '¿Qué receptor se busca estimular para relajar el útero?', o: ['α1', 'β2', 'M3', 'β1'], r: 1,
      exp: 'El útero se relaja por estímulo β2 (y se contrae por α1). Los agonistas β2 como la terbutalina o la isoxsuprina son tocolíticos; sus efectos adversos derivan del mismo receptor en otros órganos: taquicardia, temblor, hiperglucemia, hipopotasemia y edema pulmonar.',
      perla: 'Hoy se prefieren nifedipino o indometacina como tocolíticos; los β2 agonistas quedaron de segunda línea por sus efectos cardiovasculares.', ref: 'Katzung, cap. 9' },
    { id: 'sb-c5', caso: 'Hombre de 24 años llega agitado, diaforético, con pupilas de 6 mm, TA 185/110 mmHg, FC 140 lpm y dolor torácico, tras consumir cocaína. El residente propone metoprolol intravenoso.',
      q: '¿Por qué es incorrecta esa conducta?', o: ['Porque el metoprolol no baja la frecuencia cardiaca', 'Porque al bloquear β2 queda la vasoconstricción α1 sin oposición y empeora la hipertensión', 'Porque el metoprolol causa broncoespasmo', 'Porque la cocaína inhibe la MAO'], r: 1,
      exp: 'La cocaína bloquea el transportador NET: la noradrenalina acumulada estimula α1 y β. Si se bloquea solo β, se pierde la vasodilatación β2 y predomina el α1: hipertensión y vasoespasmo coronario mayores. El tratamiento inicial son benzodiacepinas (bajan la descarga simpática central) más nitroglicerina o fentolamina si persiste la isquemia.',
      perla: 'El mismo razonamiento aplica al feocromocitoma: nunca bloqueo β sin bloqueo α previo.', ref: 'Katzung, cap. 10; Goodman & Gilman, cap. 12' },
    { id: 'sb-c6', caso: 'Paciente diabético de 60 años con retinopatía usa gotas de timolol por glaucoma. Acude por episodios de mareo y una glucosa de 48 mg/dL que no reconoció porque "no sintió nada", aunque sí estaba sudando.',
      q: '¿Por qué conservó la diaforesis pese al bloqueo β?', o: ['Porque la diaforesis es mediada por receptores muscarínicos', 'Porque el timolol tópico no se absorbe', 'Porque la diaforesis es mediada por β1', 'Porque la hipoglucemia fue leve'], r: 0,
      exp: 'Las glándulas sudoríparas reciben fibras simpáticas colinérgicas que actúan sobre receptores muscarínicos, así que el β-bloqueo no las afecta. Sí quedan enmascarados temblor, palpitaciones y taquicardia, que son β-mediados. Además, el timolol tópico se absorbe por la mucosa nasolagrimal y produce efectos sistémicos.',
      perla: 'Para reducir la absorción sistémica de un colirio β-bloqueador: ocluir el punto lagrimal y cerrar los ojos 2 minutos tras la gota.', ref: 'Katzung, cap. 10' }
  ]
};
