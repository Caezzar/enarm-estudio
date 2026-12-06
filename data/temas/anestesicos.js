/* Tema: Anestésicos locales e intravenosos.
   Fuentes: Katzung, 16.ª ed., cap. 25 y 26; Goodman & Gilman, 14.ª ed., cap. 22 y 24; ASRA (toxicidad sistémica por anestésicos locales). */
window.TEMAS = window.TEMAS || {};
window.TEMAS.anestesicos = {
  id: 'anestesicos', modulo: 'm3', nombre: 'Anestésicos locales e intravenosos', color: '#1098ad',
  intro: 'Dos familias que se preguntan juntas: los locales, que bloquean el canal de sodio del nervio y cuya gran complicación es la toxicidad sistémica, y los intravenosos de inducción, donde lo que se evalúa es cuál elegir según la presión arterial del paciente.',
  mapa: { centro: 'Anestésicos', sub: 'Locales que bloquean el nervio e intravenosos que inducen', ramas: [
    { t: 'Locales: ésteres', s: 'una sola i en el nombre', c: '#1098ad', hijos: ['**Procaína, tetracaína, benzocaína, cocaína**', 'Los degrada la pseudocolinesterasa', 'Más alergia (metabolito PABA)', 'Benzocaína: metahemoglobinemia'] },
    { t: 'Locales: amidas', s: 'dos i en el nombre', c: '#0c8599', hijos: ['**Lidocaína, bupivacaína, ropivacaína, mepivacaína**', 'Metabolismo hepático', 'Casi no dan alergia', 'Bupivacaína: la más cardiotóxica'] },
    { t: 'Cómo actúan', s: 'bloqueo del sodio', c: '#2f9e44', hijos: ['Entran en forma **no ionizada** y bloquean desde dentro', 'En **tejido infectado (ácido)** no funcionan', 'Orden del bloqueo: dolor → temperatura → tacto → motor', 'Fibras pequeñas y mielinizadas primero'] },
    { t: 'Toxicidad', s: 'lo que preguntan', c: '#e03131', hijos: ['Sabor metálico, acúfenos, perioral adormecido', 'Convulsiones y luego coma', 'Colapso cardiovascular', 'Antídoto: **emulsión lipídica al 20%**'] },
    { t: 'Intravenosos', s: 'inducción', c: '#7048e8', hijos: ['**Propofol**: rápido, hipotensor', '**Etomidato**: estable, suprime el cortisol', '**Ketamina**: analgésica, sube la presión', '**Tiopental** y **midazolam**'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 25 y 26',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 22 y 24',
    'ASRA, manejo de la toxicidad sistémica por anestésicos locales'
  ],
  secciones: [
    { id: 'locales-mecanismo', titulo: 'Anestésicos locales: cómo y en qué orden bloquean',
      esencial: 'Bloquean el canal de sodio desde adentro de la célula. Para entrar necesitan estar en forma no ionizada (liposoluble), por eso en tejido infectado, que es ácido, el fármaco se ioniza y "no agarra". Bloquean primero las fibras pequeñas y mielinizadas: se pierde dolor y temperatura antes que el tacto y el movimiento.',
      bloques: [
        { fig: 'anestesicosLocales', pie: 'Los anestésicos locales: estructura, inicio, duración y dosis máxima de los más usados.' },
        { ul: [
          '**Cómo entran:** son bases débiles. La fracción **no ionizada** cruza la membrana; ya dentro, se ioniza y bloquea el canal de sodio desde el lado interno. De ahí dos consecuencias clásicas de examen.',
          '**Fallan en tejido infectado:** el pus es ácido, el fármaco se ioniza fuera de la célula y no puede entrar. Por eso un absceso se bloquea por fuera (bloqueo regional) o se drena con otras técnicas.',
          '**Bloqueo dependiente de uso:** funcionan mejor en nervios que están disparando mucho, porque el canal abierto deja entrar al fármaco. Es la misma lógica por la que la lidocaína sirve como antiarrítmico en tejido isquémico.'
        ] },
        { tabla: { cab: ['Propiedad', 'De qué depende', 'Ejemplo'], filas: [
          ['Potencia', 'Liposolubilidad', 'La bupivacaína es mucho más potente que la lidocaína'],
          ['Inicio de acción', 'pKa: a menor pKa, más fracción no ionizada y más rápido', 'Lidocaína y mepivacaína inician rápido; la bupivacaína tarda más'],
          ['Duración', 'Unión a proteínas (y uso de vasoconstrictor)', 'Bupivacaína y ropivacaína duran horas; la procaína, minutos'],
          ['Orden del bloqueo', 'Tamaño y mielinización de la fibra', 'Primero dolor y temperatura (fibras Aδ y C), luego tacto, presión y al final el motor (Aα)']
        ] } },
        { mnemo: 'Para separar ésteres de amidas, cuenta las letras **i** del nombre genérico: **lidocaína, bupivacaína, ropivacaína** tienen **dos i** y son **amidas**; **procaína, tetracaína, benzocaína** tienen **una sola i** y son **ésteres**. Las amidas las metaboliza el hígado; los ésteres, la pseudocolinesterasa plasmática, y como producen PABA son los que causan alergia.' },
        { ojo: 'La **adrenalina** se agrega para vasoconstreñir: prolonga el bloqueo, permite usar menos dosis y reduce el sangrado y la toxicidad sistémica. La enseñanza clásica prohibía usarla en dedos, nariz, pene y orejas por riesgo de isquemia; hoy ese dogma está en revisión, pero en el examen sigue siendo la respuesta esperada. Con adrenalina, la dosis máxima de lidocaína sube de 4.5 a 7 mg/kg.' }
      ] },
    { id: 'locales-farmacos', titulo: 'Los anestésicos locales uno por uno y su toxicidad',
      esencial: 'Lidocaína es el estándar: inicio rápido, duración media, dosis máxima 4.5 mg/kg (7 con adrenalina). Bupivacaína dura mucho pero es la más cardiotóxica. Ropivacaína y levobupivacaína son las versiones más seguras. La toxicidad sistémica empieza con síntomas neurológicos y termina en colapso cardiovascular; el antídoto es la emulsión lipídica.',
      bloques: [
        { ficha: { t: 'Lidocaína', sub: 'Amida · el anestésico local de referencia', ic: 'jeringa', c: '#1098ad', org: ['corazon', 'cerebro'], filas: [
          ['Mecanismo', 'Bloquea el canal de sodio desde el interior de la célula; también es antiarrítmico clase Ib'],
          ['Cuándo usarla', 'Infiltración, bloqueos nerviosos, anestesia epidural y raquídea, uso tópico, arritmias ventriculares'],
          ['Dosis máxima', '**4.5 mg/kg sin adrenalina y 7 mg/kg con adrenalina** (en adulto, aproximadamente 300 y 500 mg)'],
          ['Efectos adversos', 'Sabor metálico, adormecimiento perioral, acúfenos, mareo, convulsiones y, con niveles altos, bradicardia, hipotensión y paro']
        ] } },
        { tabla: { cab: ['Fármaco', 'Grupo', 'Inicio y duración', 'Dato que preguntan'], filas: [
          ['Lidocaína', 'Amida', 'Rápido; 1 a 2 h (más con adrenalina)', 'Máximo 4.5 mg/kg, 7 con adrenalina. También antiarrítmico clase Ib'],
          ['Mepivacaína', 'Amida', 'Rápido; intermedia', 'Similar a lidocaína, poco usada en obstetricia'],
          ['Bupivacaína', 'Amida', 'Lento; 4 a 8 h', '**La más cardiotóxica**: se une con fuerza al canal de sodio cardiaco y produce arritmias refractarias. Muy usada en raquídea y epidural'],
          ['Levobupivacaína y ropivacaína', 'Amida', 'Lento; prolongada', 'Menos cardiotóxicas que la bupivacaína; la ropivacaína bloquea más lo sensitivo que lo motor'],
          ['Procaína', 'Éster', 'Lento; corta', 'Prácticamente en desuso; alergia por PABA'],
          ['Tetracaína', 'Éster', 'Lento; larga', 'Uso tópico oftálmico y en raquídea'],
          ['Benzocaína', 'Éster', 'Tópico', '**Metahemoglobinemia**: cianosis que no mejora con oxígeno, con saturación atrapada cerca de 85%. Antídoto: azul de metileno'],
          ['Cocaína', 'Éster', 'Tópico', 'Único anestésico local que es vasoconstrictor por sí mismo (bloquea el NET)'],
          ['Crema EMLA (lidocaína y prilocaína)', 'Amidas', '45 a 60 min de aplicación', 'Punciones en niños; la prilocaína también puede causar metahemoglobinemia']
        ] } },
        { flujo: [
          { e: 'Fase 1', t: 'Síntomas neurológicos', d: 'Sabor metálico, adormecimiento perioral y de lengua, acúfenos, visión borrosa, mareo, verborrea y agitación.', c: '#f59f00' },
          { e: 'Fase 2', t: 'Excitación', d: 'Temblor, mioclonías y convulsiones tónico-clónicas.', c: '#f76707' },
          { e: 'Fase 3', t: 'Depresión', d: 'Coma y paro respiratorio.', c: '#e8590c' },
          { e: 'Fase 4', t: 'Colapso cardiovascular', d: 'Bradicardia, bloqueos, arritmias ventriculares e hipotensión refractaria (sobre todo con bupivacaína).', c: '#e03131' }
        ] },
        { ojo: 'Tratamiento de la **toxicidad sistémica por anestésicos locales**: detener la inyección, asegurar la vía aérea con oxígeno al 100%, benzodiacepinas para las convulsiones y, lo específico, **emulsión lipídica al 20%** en bolo de 1.5 mL/kg seguido de infusión; actúa como un "depósito de grasa" que secuestra el anestésico. En el paro se reanima con adrenalina en **dosis bajas** y se evitan lidocaína, vasopresina y calcioantagonistas.' },
        { p: '**Complicaciones del bloqueo neuroaxial**, que también se preguntan: hipotensión por bloqueo simpático (se trata con líquidos y fenilefrina o efedrina), bradicardia si el bloqueo es alto, raquídea total con apnea, cefalea pospunción dural (postural, mejora acostado; se trata con hidratación, cafeína y parche hemático) y retención urinaria.' }
      ] },
    { id: 'intravenosos', titulo: 'Anestésicos intravenosos de inducción',
      esencial: 'Propofol: el más usado, inicio y recuperación rapidísimos, pero produce hipotensión y apnea. Etomidato: el más estable en el inestable hemodinámico, aunque suprime el cortisol. Ketamina: mantiene o sube la presión y da analgesia, pero causa alucinaciones. Midazolam: amnesia. Tiopental: barbitúrico clásico, hoy poco disponible.',
      bloques: [
        { ficha: { t: 'Propofol', sub: 'Agonista GABA-A · inducción y sedación', ic: 'jeringa', c: '#7048e8', org: ['cerebro', 'corazon'], filas: [
          ['Mecanismo', 'Potencia el receptor GABA-A: hipnosis rápida sin analgesia'],
          ['Cuándo usarlo', 'Inducción y mantenimiento de la anestesia, sedación en terapia intensiva y en procedimientos, estado epiléptico refractario'],
          ['Efectos adversos', '**Hipotensión** por vasodilatación y depresión miocárdica, **apnea**, dolor al inyectarlo, hipertrigliceridemia; en infusión prolongada y a dosis altas, **síndrome por infusión de propofol** (acidosis láctica, rabdomiólisis, falla cardiaca)'],
          ['Ventajas', 'Inicio en un brazo-cerebro, despertar muy rápido y limpio, antiemético. Es la razón por la que domina el quirófano']
        ] } },
        { tabla: { cab: ['Fármaco', 'Efecto en la presión arterial', 'Ventaja', 'Problema'], filas: [
          ['Propofol', '**Baja** (vasodilata y deprime el miocardio)', 'Inducción y despertar rapidísimos; antiemético', 'Hipotensión, apnea, dolor al inyectar, síndrome por infusión'],
          ['Etomidato', '**Casi no cambia**', 'El más estable: ideal en hipotenso, choque o cardiópata', '**Supresión suprarrenal** (inhibe la 11-β-hidroxilasa), mioclonías, náusea y vómito'],
          ['Ketamina', '**Sube** (libera catecolaminas)', 'Única que da analgesia potente; broncodilata; conserva el impulso respiratorio', 'Alucinaciones y delirio al despertar (menos con benzodiacepina), sialorrea, sube la presión intracraneal e intraocular, taquicardia'],
          ['Midazolam', 'Baja poco', 'Amnesia anterógrada y ansiólisis; antídoto disponible (flumazenil)', 'Inicio lento y recuperación prolongada; depresión respiratoria si se suma a opioides'],
          ['Tiopental', '**Baja**', 'Inducción muy rápida, reduce la presión intracraneal y el consumo cerebral de oxígeno', 'Depresión respiratoria y cardiovascular; acumulación en grasa; precipita porfiria aguda'],
          ['Dexmedetomidina', 'Baja; bradicardia', 'Sedación sin depresión respiratoria, el paciente despierta y coopera', 'Bradicardia e hipotensión, inicio lento']
        ] } },
        { mnemo: 'La elección según la hemodinámica, que es lo que se pregunta: **paciente estable → propofol**; **paciente hipotenso o cardiópata → etomidato**; **paciente en choque, broncoespástico o con dolor → ketamina**. Y si el caso trae hipertensión intracraneal con presión normal, propofol o tiopental, nunca ketamina.' },
        { ojo: 'La **ketamina** produce "anestesia disociativa": el paciente parece despierto, con los ojos abiertos y nistagmo, pero está desconectado del entorno. Es un antagonista del receptor **NMDA**. Clásicamente se contraindicaba en hipertensión intracraneal; se sigue evitando en el examen, aunque la evidencia reciente ha matizado ese punto. En dosis bajas también se usa en depresión resistente y como analgésico adyuvante.' },
        { p: '**Inducción de secuencia rápida:** preoxigenación, un hipnótico (propofol, etomidato o ketamina según la presión) y de inmediato un relajante muscular (succinilcolina o rocuronio). Se usa cuando hay estómago lleno y riesgo de broncoaspiración. En el paciente inestable, la combinación clásica es **ketamina o etomidato más rocuronio**.' }
      ] }
  ],

  tarjetas: [
    { id: 'an-t1', s: 'locales-mecanismo', f: '¿Cuál es el mecanismo de los anestésicos locales?', b: 'Bloquean el canal de sodio dependiente de voltaje desde el lado interno de la membrana: el nervio no puede despolarizarse ni propagar el potencial de acción.' },
    { id: 'an-t2', s: 'locales-mecanismo', f: '¿Cómo se distinguen ésteres y amidas por el nombre?', b: 'Contando las letras i: dos i = amida (lidocaína, bupivacaína, ropivacaína); una i = éster (procaína, tetracaína, benzocaína).' },
    { id: 'an-t3', s: 'locales-mecanismo', f: 'Diferencias entre ésteres y amidas', b: ['Ésteres: los degrada la pseudocolinesterasa plasmática; producen PABA y causan más alergia', 'Amidas: metabolismo hepático; la alergia verdadera es rarísima'] },
    { id: 'an-t4', s: 'locales-mecanismo', f: '¿Por qué un anestésico local no funciona bien en tejido infectado?', b: 'Porque el medio ácido ioniza al fármaco (es una base débil) y la forma ionizada no cruza la membrana para llegar al canal de sodio.' },
    { id: 'an-t5', s: 'locales-mecanismo', f: '¿En qué orden se pierden las funciones con un anestésico local?', b: 'Primero dolor y temperatura (fibras pequeñas Aδ y C), luego tacto y presión, y al final la función motora (fibras Aα, grandes).' },
    { id: 'an-t6', s: 'locales-mecanismo', f: '¿De qué dependen la potencia, el inicio y la duración de un anestésico local?', b: ['Potencia: liposolubilidad', 'Inicio: pKa (a menor pKa, inicio más rápido)', 'Duración: unión a proteínas y uso de vasoconstrictor'] },
    { id: 'an-t7', s: 'locales-mecanismo', f: '¿Para qué se agrega adrenalina a un anestésico local?', b: 'Vasoconstriñe: prolonga el bloqueo, permite menos dosis, reduce el sangrado y disminuye la absorción sistémica. Clásicamente se evita en dedos, nariz, pene y orejas.' },
    { id: 'an-t8', s: 'locales-farmacos', f: '¿Cuál es la dosis máxima de lidocaína?', b: '4.5 mg/kg sin adrenalina y 7 mg/kg con adrenalina (alrededor de 300 y 500 mg en el adulto).' },
    { id: 'an-t9', s: 'locales-farmacos', f: '¿Cuál es el anestésico local más cardiotóxico y por qué?', b: 'La bupivacaína: se une con gran afinidad al canal de sodio cardiaco y se disocia muy lento, lo que produce arritmias ventriculares refractarias y colapso.' },
    { id: 'an-t10', s: 'locales-farmacos', f: '¿Qué anestésicos locales causan metahemoglobinemia?', b: 'La benzocaína sobre todo, y también la prilocaína. Dan cianosis que no mejora con oxígeno y saturación atrapada cerca de 85%. Antídoto: azul de metileno.' },
    { id: 'an-t11', s: 'locales-farmacos', f: '¿Cuál es la secuencia clínica de la toxicidad sistémica por anestésicos locales?', b: ['1. Sabor metálico, adormecimiento perioral, acúfenos, mareo', '2. Temblor, mioclonías y convulsiones', '3. Coma y paro respiratorio', '4. Colapso cardiovascular con arritmias'] },
    { id: 'an-t12', s: 'locales-farmacos', f: '¿Cuál es el antídoto de la toxicidad sistémica por anestésicos locales?', b: 'La emulsión lipídica al 20%: bolo de 1.5 mL/kg seguido de infusión. Secuestra el anestésico fuera del tejido. Además: oxígeno, benzodiacepinas y adrenalina en dosis bajas si hay paro.' },
    { id: 'an-t13', s: 'locales-farmacos', f: '¿Qué anestésico local es vasoconstrictor por sí mismo?', b: 'La cocaína, porque bloquea el transportador NET y la noradrenalina se acumula.' },
    { id: 'an-t14', s: 'locales-farmacos', f: '¿Qué es la cefalea pospunción dural y cómo se trata?', b: 'Cefalea postural (empeora de pie, mejora acostado) tras punción de la duramadre. Se trata con reposo, hidratación, analgésicos, cafeína y, si persiste, parche hemático epidural.' },
    { id: 'an-t15', s: 'locales-farmacos', f: 'Complicaciones del bloqueo neuroaxial', b: ['Hipotensión por bloqueo simpático', 'Bradicardia si el bloqueo es alto', 'Raquídea total con apnea', 'Cefalea pospunción dural', 'Retención urinaria', 'Hematoma epidural si hay anticoagulación'] },
    { id: 'an-t16', s: 'intravenosos', f: '¿Cuál es el anestésico intravenoso de elección en el paciente hipotenso o cardiópata?', b: 'El etomidato, porque es el más estable hemodinámicamente. Su precio es la supresión suprarrenal por inhibición de la 11-β-hidroxilasa.' },
    { id: 'an-t17', s: 'intravenosos', f: 'Efectos adversos del propofol', b: ['Hipotensión por vasodilatación y depresión miocárdica', 'Apnea', 'Dolor al inyectarlo', 'Hipertrigliceridemia', 'Síndrome por infusión de propofol: acidosis láctica, rabdomiólisis, falla cardiaca'] },
    { id: 'an-t18', s: 'intravenosos', f: '¿Qué ventajas tiene el propofol que lo hicieron dominar el quirófano?', b: 'Inducción en un tiempo brazo-cerebro, despertar muy rápido y sin resaca, y efecto antiemético.' },
    { id: 'an-t19', s: 'intravenosos', f: '¿Cuál es el mecanismo de la ketamina y qué tipo de anestesia produce?', b: 'Antagonista del receptor NMDA. Produce anestesia disociativa: el paciente parece despierto, con ojos abiertos y nistagmo, pero está desconectado y analgesiado.' },
    { id: 'an-t20', s: 'intravenosos', f: 'Ventajas y problemas de la ketamina', b: ['Ventajas: analgesia potente, sube la presión arterial, broncodilata, conserva el impulso respiratorio', 'Problemas: alucinaciones y delirio al despertar, sialorrea, taquicardia, sube la presión intracraneal e intraocular'] },
    { id: 'an-t21', s: 'intravenosos', f: '¿Cómo se eligen los inductores según la hemodinámica?', b: ['Paciente estable: propofol', 'Hipotenso o cardiópata: etomidato', 'En choque, con broncoespasmo o con dolor: ketamina'] },
    { id: 'an-t22', s: 'intravenosos', f: '¿Qué es la inducción de secuencia rápida?', b: 'Preoxigenar, dar un hipnótico (propofol, etomidato o ketamina según la presión) e inmediatamente un relajante (succinilcolina o rocuronio), sin ventilar entre medio, para evitar la broncoaspiración en el estómago lleno.' },
    { id: 'an-t23', s: 'intravenosos', f: '¿Qué aporta el midazolam en anestesia y cuál es su antídoto?', b: 'Amnesia anterógrada y ansiólisis; se usa como premedicación y sedación. Su antídoto es el flumazenil (que puede desencadenar convulsiones en el usuario crónico).' },
    { id: 'an-t24', s: 'intravenosos', f: '¿Qué anestésico intravenoso está contraindicado en la porfiria aguda?', b: 'El tiopental y los demás barbitúricos: inducen la ALA sintasa y desencadenan la crisis.' }
  ],

  quiz: [
    { id: 'an-q1', q: 'Los anestésicos locales actúan:', o: ['Bloqueando el canal de potasio', 'Bloqueando el canal de sodio desde el interior de la célula', 'Potenciando el GABA', 'Antagonizando el receptor NMDA'], r: 1, exp: 'Necesitan cruzar la membrana en forma no ionizada y, ya dentro, bloquean el canal de sodio desde el lado citoplásmico.' },
    { id: 'an-q2', q: 'Un absceso no se anestesia bien con infiltración de lidocaína porque:', o: ['El pus inactiva el fármaco', 'El pH ácido ioniza el fármaco y no entra a la célula', 'Hay demasiada vascularización', 'La bacteria degrada la amida'], r: 1, exp: 'Es una base débil: en medio ácido predomina la forma ionizada, que no cruza la membrana.' },
    { id: 'an-q3', q: '¿Cuál es la dosis máxima de lidocaína con adrenalina?', o: ['3 mg/kg', '4.5 mg/kg', '7 mg/kg', '10 mg/kg'], r: 2, exp: 'Sin adrenalina son 4.5 mg/kg; la vasoconstricción reduce la absorción sistémica y permite llegar a 7 mg/kg.' },
    { id: 'an-q4', q: 'El anestésico local con mayor cardiotoxicidad es:', o: ['Lidocaína', 'Bupivacaína', 'Ropivacaína', 'Mepivacaína'], r: 1, exp: 'Se une con fuerza al canal de sodio cardiaco y se disocia lentamente: arritmias ventriculares de muy difícil manejo.' },
    { id: 'an-q5', q: 'El antídoto en la toxicidad sistémica por anestésicos locales es:', o: ['Azul de metileno', 'Emulsión lipídica al 20%', 'Flumazenil', 'Naloxona'], r: 1, exp: 'Secuestra el anestésico en una fase lipídica. Se acompaña de oxígeno, benzodiacepinas y adrenalina en dosis bajas si hay paro.' },
    { id: 'an-q6', q: 'Cianosis con saturación de 85% que no mejora con oxígeno tras anestesia tópica faríngea sugiere:', o: ['Embolia pulmonar', 'Metahemoglobinemia por benzocaína', 'Neumotórax', 'Broncoespasmo'], r: 1, exp: 'Benzocaína y prilocaína son las causas clásicas. El tratamiento es azul de metileno.' },
    { id: 'an-q7', q: '¿Qué función se pierde primero con un anestésico local?', o: ['La fuerza muscular', 'El tacto fino', 'El dolor y la temperatura', 'La propiocepción'], r: 2, exp: 'Se bloquean antes las fibras pequeñas y mielinizadas (Aδ y C); la función motora, de fibras gruesas, es la última.' },
    { id: 'an-q8', q: 'Paciente con choque séptico que requiere intubación. ¿Qué inductor es más adecuado?', o: ['Propofol en dosis alta', 'Tiopental', 'Etomidato o ketamina', 'Midazolam en bolo grande'], r: 2, exp: 'Son los que menos comprometen la presión arterial; propofol y tiopental agravarían la hipotensión.' },
    { id: 'an-q9', q: 'El etomidato tiene como efecto adverso característico:', o: ['Hipertrigliceridemia', 'Supresión suprarrenal', 'Alucinaciones', 'Metahemoglobinemia'], r: 1, exp: 'Inhibe la 11-β-hidroxilasa y reduce la síntesis de cortisol, incluso con una sola dosis.' },
    { id: 'an-q10', q: 'La ketamina es un:', o: ['Agonista GABA-A', 'Antagonista del receptor NMDA', 'Agonista opioide', 'Bloqueador del canal de sodio'], r: 1, exp: 'Produce anestesia disociativa con analgesia potente, broncodilatación y aumento de la presión arterial.' },
    { id: 'an-q11', q: 'El síndrome por infusión de propofol incluye:', o: ['Hipertensión y taquicardia', 'Acidosis láctica, rabdomiólisis y falla cardiaca', 'Hipertermia maligna', 'Agranulocitosis'], r: 1, exp: 'Aparece con infusiones prolongadas y dosis altas, sobre todo en niños y en terapia intensiva.' },
    { id: 'an-q12', q: 'Una cefalea que empeora al incorporarse y mejora al acostarse, 24 h después de una raquídea, corresponde a:', o: ['Meningitis', 'Cefalea pospunción dural', 'Hematoma epidural', 'Migraña'], r: 1, exp: 'Es postural por fuga de líquido cefalorraquídeo. Se trata con hidratación, cafeína y, si persiste, parche hemático.' },
    { id: 'an-q13', q: 'Los ésteres producen más reacciones alérgicas porque:', o: ['Se metabolizan en el hígado', 'Generan PABA como metabolito', 'Tienen dos letras i', 'Son más liposolubles'], r: 1, exp: 'El ácido paraaminobenzoico es el responsable de las reacciones de hipersensibilidad.' },
    { id: 'an-q14', q: 'En un paciente asmático con broncoespasmo que requiere intubación, el inductor más útil es:', o: ['Propofol', 'Ketamina', 'Tiopental', 'Etomidato'], r: 1, exp: 'La ketamina broncodilata por liberación de catecolaminas, además de mantener la presión arterial.' },
    { id: 'an-q15', q: 'Durante una anestesia raquídea el paciente presenta hipotensión y bradicardia. El mecanismo es:', o: ['Reacción alérgica al anestésico', 'Bloqueo simpático por el nivel alto del bloqueo', 'Toxicidad sistémica', 'Hemorragia oculta'], r: 1, exp: 'El bloqueo de las fibras simpáticas produce vasodilatación y, si alcanza las fibras cardioaceleradoras (T1 a T4), bradicardia. Se trata con líquidos y vasopresores.' }
  ],

  casosBanco: [],
  casos: [
    { id: 'an-c1', caso: 'Mujer de 60 años recibe un bloqueo interescalénico con 30 mL de bupivacaína al 0.5%. Cinco minutos después refiere sabor metálico y acúfenos, luego presenta convulsión tónico-clónica y después bradicardia con QRS ancho e hipotensión grave.',
      q: '¿Cuál es el tratamiento específico?', o: ['Flumazenil', 'Emulsión lipídica al 20% en bolo e infusión', 'Azul de metileno', 'Bicarbonato de sodio solo'], r: 1,
      exp: 'Es una toxicidad sistémica por anestésico local, probablemente por inyección intravascular. La emulsión lipídica actúa como un reservorio de grasa que extrae el anestésico del tejido cardiaco y nervioso. Se acompaña de oxígeno al 100%, benzodiacepinas para las convulsiones y, si hay paro, adrenalina en dosis bajas, evitando lidocaína, vasopresina y calcioantagonistas.',
      perla: 'La bupivacaína es la que con más frecuencia llega hasta el colapso cardiovascular, porque se disocia muy lentamente del canal de sodio cardiaco.', ref: 'ASRA; Katzung, cap. 26' },
    { id: 'an-c2', caso: 'Hombre de 24 años acude con una herida de 4 cm en la pierna. Se planea sutura con lidocaína al 1% (10 mg/mL). Pesa 70 kg.',
      q: '¿Cuál es el volumen máximo que puede infiltrarse sin adrenalina?', o: ['Alrededor de 10 mL', 'Alrededor de 31 mL', 'Alrededor de 49 mL', 'No hay límite si es local'], r: 1,
      exp: 'La dosis máxima sin adrenalina es 4.5 mg/kg: 4.5 × 70 = 315 mg. Como la solución al 1% tiene 10 mg por mL, equivalen a unos 31 mL. Con adrenalina (7 mg/kg = 490 mg) se podrían usar hasta unos 49 mL. Calcular la dosis máxima antes de infiltrar es lo que previene la toxicidad sistémica.',
      perla: 'Regla rápida: en una solución al 1% hay 10 mg por mL; al 2%, 20 mg por mL.', ref: 'Katzung, cap. 26' },
    { id: 'an-c3', caso: 'Hombre de 72 años con choque séptico, TA 85/50 mmHg y lactato elevado, requiere intubación urgente. El residente propone propofol 2 mg/kg.',
      q: '¿Por qué no es la mejor opción y qué se prefiere?', o: ['El propofol no produce hipnosis suficiente; usar midazolam', 'El propofol agrava la hipotensión; preferir etomidato o ketamina', 'El propofol causa hipertermia maligna; usar tiopental', 'El propofol no permite intubar; usar solo relajante'], r: 1,
      exp: 'El propofol vasodilata y deprime el miocardio, lo que en un paciente con choque puede precipitar un colapso. El etomidato es el inductor más estable hemodinámicamente y la ketamina incluso aumenta la presión por liberación de catecolaminas. En la secuencia rápida se combinan con rocuronio o succinilcolina.',
      perla: 'El etomidato suprime el cortisol aun con dosis única; en el choque séptico eso se vigila, pero no contraindica su uso puntual.', ref: 'Katzung, cap. 25' },
    { id: 'an-c4', caso: 'Niño de 5 años se somete a curación de quemadura. Recibe ketamina intravenosa. Al despertar está agitado, llorando, refiriendo que "ve cosas raras", con nistagmo y abundante salivación.',
      q: '¿Cómo se explica y se previene este cuadro?', o: ['Es una reacción alérgica; dar esteroide', 'Es el fenómeno de emergencia de la ketamina; se previene con una benzodiacepina', 'Es hipoxia; aumentar oxígeno', 'Es síndrome anticolinérgico; dar fisostigmina'], r: 1,
      exp: 'La ketamina, antagonista NMDA, produce anestesia disociativa y, al despertar, alucinaciones, sueños vívidos y agitación, sobre todo en adolescentes y adultos. Se reduce administrando midazolam y despertando al paciente en un ambiente tranquilo. La sialorrea se maneja con un antimuscarínico como el glicopirrolato.',
      perla: 'En niños pequeños el fenómeno de emergencia es menos frecuente que en adultos jóvenes.', ref: 'Goodman & Gilman, cap. 24' },
    { id: 'an-c5', caso: 'Mujer de 32 años, tras una cesárea con anestesia raquídea, presenta al segundo día cefalea occipital intensa que aparece al sentarse y desaparece casi por completo al acostarse, con acúfenos leves. No tiene fiebre ni rigidez de nuca ni déficit neurológico.',
      q: '¿Cuál es el diagnóstico y el tratamiento definitivo si no cede?', o: ['Meningitis; antibióticos', 'Cefalea pospunción dural; parche hemático epidural', 'Hematoma epidural; cirugía urgente', 'Preeclampsia posparto; sulfato de magnesio'], r: 1,
      exp: 'El carácter postural es lo que define la cefalea pospunción dural: la fuga de líquido cefalorraquídeo produce tracción de estructuras sensibles al incorporarse. Se maneja primero con reposo, hidratación, analgésicos y cafeína; si persiste más de 24 a 48 horas o es incapacitante, el parche hemático epidural resuelve la mayoría de los casos.',
      perla: 'El riesgo baja usando agujas finas y de punta de lápiz. La fiebre, la rigidez de nuca o el déficit motor obligan a buscar otra causa.', ref: 'Katzung, cap. 26' },
    { id: 'an-c6', caso: 'Paciente de 58 años recibe benzocaína en aerosol para una endoscopia. Minutos después presenta cianosis central con saturación de 84% que no mejora con oxígeno al 100%. La gasometría muestra presión arterial de oxígeno normal y la sangre se ve de color chocolate.',
      q: '¿Cuál es el diagnóstico y el tratamiento?', o: ['Embolia pulmonar; anticoagular', 'Metahemoglobinemia; azul de metileno', 'Toxicidad por anestésico local; emulsión lipídica', 'Broncoaspiración; antibióticos'], r: 1,
      exp: 'La benzocaína oxida el hierro de la hemoglobina a estado férrico: la metahemoglobina no transporta oxígeno y desplaza la curva a la izquierda. La clave diagnóstica es la discordancia entre una saturación baja y fija, cercana a 85%, y una presión arterial de oxígeno normal. El tratamiento es azul de metileno (contraindicado en el déficit de glucosa-6-fosfato deshidrogenasa, donde se usa vitamina C o exanguinotransfusión).',
      perla: 'La prilocaína, incluida en la crema EMLA, también la produce, sobre todo en lactantes.', ref: 'Goodman & Gilman, cap. 22' }
  ]
};
