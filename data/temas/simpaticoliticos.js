/* Tema: Simpaticolíticos (bloqueadores α y β).
   Fuentes: Katzung, 16.ª ed., cap. 10; Goodman & Gilman, 14.ª ed., cap. 12; PRONAM Hipertensión 2025; GPC IMSS hiperplasia prostática. */
window.TEMAS = window.TEMAS || {};
window.TEMAS.simpaticoliticos = {
  id: 'simpaticoliticos', modulo: 'm2', nombre: 'Simpaticolíticos', color: '#9c36b5',
  intro: 'Los que apagan el simpático: bloqueadores α para la próstata y el feocromocitoma, y β-bloqueadores, que son de los fármacos más preguntados del ENARM por su uso en cardiopatía isquémica, insuficiencia cardiaca, arritmias e hipertiroidismo, y por sus contraindicaciones.',
  mapa: { centro: 'Simpaticolíticos', sub: 'Bloquean el receptor o la liberación de noradrenalina', ramas: [
    { t: 'Bloqueadores α no selectivos', s: 'α1 y α2', c: '#9c36b5', hijos: ['**Fenoxibenzamina**: irreversible', '**Fentolamina**: reversible', 'Uso: **feocromocitoma**', 'Taquicardia refleja intensa'] },
    { t: 'Bloqueadores α1', s: 'selectivos', c: '#7048e8', hijos: ['**-zosina**: prazosina, doxazosina, terazosina', '**Tamsulosina, silodosina**: α1A prostático', 'Hipotensión de primera dosis', 'Iris flácido, eyaculación retrógrada'] },
    { t: 'β-bloqueadores', s: 'los -olol', c: '#e03131', hijos: ['**Cardioselectivos β1**: metoprolol, bisoprolol, atenolol, esmolol, nebivolol', '**No selectivos**: propranolol, nadolol, timolol, sotalol', '**Con bloqueo α1**: carvedilol, labetalol'] },
    { t: 'Usos', s: 'donde cambian el pronóstico', c: '#2f9e44', hijos: ['Posinfarto y angina', '**IC con FEVI reducida**: solo 4 (metoprolol succinato, bisoprolol, carvedilol, nebivolol)', 'Fibrilación auricular, hipertiroidismo, migraña, temblor, várices'] },
    { t: 'Precauciones', s: 'lo que preguntan', c: '#f08c00', hijos: ['**Asma**: no selectivos contraindicados', 'Enmascaran hipoglucemia (no la diaforesis)', '**Rebote** al suspender de golpe', 'Nunca β antes de α en feocromocitoma ni en cocaína'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 10',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 12',
    'PRONAM Hipertensión Arterial 2025 (DOF)',
    'GPC Diagnóstico y tratamiento de hiperplasia prostática benigna, IMSS'
  ],
  secciones: [
    { id: 'alfa', titulo: 'Bloqueadores α',
      esencial: 'Bloquear α1 vasodilata (baja la presión) y relaja el cuello vesical y la próstata (mejora el chorro urinario). Los no selectivos bloquean también α2, lo que libera noradrenalina y produce taquicardia refleja intensa: solo se usan en feocromocitoma. Los selectivos α1 son los de la próstata y la hipertensión resistente.',
      bloques: [
        { ficha: { t: 'Bloqueadores α1 selectivos', sub: 'Sufijo -zosina · prazosina, doxazosina, terazosina, tamsulosina, silodosina, alfuzosina', ic: 'rinon', c: '#7048e8', org: ['vaso', 'rinon'], filas: [
          ['Mecanismo', 'Bloquean α1: vasodilatación arterial y venosa, y relajación del músculo liso del cuello vesical, cápsula prostática y uretra'],
          ['Cuándo usarlos', 'Hiperplasia prostática benigna con síntomas urinarios, hipertensión resistente (nunca de primera línea), trastorno por estrés postraumático con pesadillas (prazosina), expulsión de litos ureterales'],
          ['Efectos adversos', '**Hipotensión de primera dosis** y síncope, hipotensión ortostática, mareo, cefalea, congestión nasal, **eyaculación retrógrada**, **síndrome de iris flácido intraoperatorio**'],
          ['Ojo', 'La primera dosis se da **por la noche** y baja. No son de primera línea en hipertensión: en el estudio ALLHAT la doxazosina tuvo más insuficiencia cardiaca que la clortalidona']
        ] } },
        { tabla: { cab: ['Fármaco', 'Selectividad', 'Uso principal', 'Dato clave'], filas: [
          ['Fenoxibenzamina', 'α1 y α2, irreversible (covalente)', 'Preparación preoperatoria del feocromocitoma', 'Bloqueo que dura días; produce taquicardia e hipotensión ortostática marcadas; no se supera con más agonista'],
          ['Fentolamina', 'α1 y α2, reversible', 'Crisis hipertensiva por feocromocitoma, cocaína o IMAO; extravasación de vasopresores; prueba diagnóstica histórica', 'Acción corta por vía intravenosa; es el antídoto local de la extravasación de noradrenalina'],
          ['Prazosina', 'α1', 'Hipertensión, pesadillas del estrés postraumático', 'Hipotensión de primera dosis muy marcada; vida media corta'],
          ['Doxazosina y terazosina', 'α1', 'Hiperplasia prostática e hipertensión', 'Una toma al día; bajan la presión más que la tamsulosina'],
          ['Tamsulosina y silodosina', 'α1A (prostático)', 'Hiperplasia prostática', 'Casi no bajan la presión; **eyaculación retrógrada** e **iris flácido** en cirugía de catarata'],
          ['Alfuzosina', 'α1 (uroselectiva funcional)', 'Hiperplasia prostática', 'Menos efecto sobre la eyaculación'],
          ['Yohimbina', 'α2', 'Sin uso clínico actual', 'Aumenta la salida simpática: hipertensión y ansiedad'],
          ['Mirtazapina', 'α2 (antidepresivo)', 'Depresión con insomnio', 'Bloquea α2 y H1: sedación y aumento de peso']
        ] } },
        { ojo: 'Antes de una **cirugía de catarata** hay que preguntar por tamsulosina: el bloqueo α1A relaja el músculo dilatador del iris y produce el **síndrome de iris flácido intraoperatorio** (pupila que se contrae y iris que prolapsa). Hay que avisar al oftalmólogo; suspender el fármaco no siempre lo evita porque el efecto puede persistir meses.' },
        { p: '**Feocromocitoma: el orden importa y lo preguntan siempre.** Primero bloqueo **α** (fenoxibenzamina o doxazosina) durante 10 a 14 días con dieta rica en sal y líquidos para expandir el volumen; después se agrega el **β-bloqueador** para la taquicardia. Si se bloquea β primero, las catecolaminas actúan sobre α1 sin oposición: vasoconstricción extrema y crisis hipertensiva.' },
        { mnemo: 'El orden en feocromocitoma es alfabético: **alfa antes que beta**. Y para distinguir los dos no selectivos: **fenoxibenzamina es irreversible** (la de la preparación quirúrgica, de días) y **fentolamina es reversible** (la de la urgencia, de minutos).' }
      ] },
    { id: 'beta-clasificacion', titulo: 'β-bloqueadores: cómo se clasifican',
      esencial: 'Tres grupos. Cardioselectivos β1 (metoprolol, bisoprolol, atenolol, esmolol, nebivolol, acebutolol): los más seguros en asma y diabetes. No selectivos β1 y β2 (propranolol, nadolol, timolol, sotalol, pindolol): contraindicados en asma. Con bloqueo α1 añadido (carvedilol, labetalol): vasodilatan además de frenar el corazón.',
      bloques: [
        { fig: 'betaBloq', pie: 'Los tres grupos de β-bloqueadores, con sus fármacos y las propiedades que cambian la decisión clínica.' },
        { ficha: { t: 'β-bloqueadores', sub: 'Sufijo -olol · metoprolol, bisoprolol, carvedilol, propranolol, labetalol, esmolol', ic: 'corazon', c: '#e03131', org: ['corazon', 'pulmon', 'rinon'], filas: [
          ['Mecanismo', 'Bloquean β1 (± β2): bajan frecuencia, contractilidad, conducción AV y liberación de renina. Reducen el consumo miocárdico de oxígeno'],
          ['Cuándo usarlos', 'Cardiopatía isquémica y posinfarto, insuficiencia cardiaca con FEVI reducida (solo cuatro), fibrilación auricular, hipertensión con indicación cardiaca, hipertiroidismo, migraña, temblor esencial, várices esofágicas, glaucoma, feocromocitoma tras bloqueo α'],
          ['Efectos adversos', 'Bradicardia y bloqueo AV, broncoespasmo, fatiga y mala tolerancia al ejercicio, extremidades frías, disfunción eréctil, pesadillas y depresión (los liposolubles), enmascaramiento de hipoglucemia, hiperglucemia y dislipidemia, hiperpotasemia'],
          ['Contraindicaciones', 'Asma (los no selectivos), bloqueo AV de segundo o tercer grado sin marcapasos, bradicardia sintomática, choque cardiogénico, insuficiencia cardiaca descompensada, intoxicación por cocaína o anfetaminas, feocromocitoma sin bloqueo α previo']
        ] } },
        { tabla: { cab: ['Fármaco', 'Grupo', 'Particularidad que preguntan'], filas: [
          ['Metoprolol', 'Cardioselectivo β1', 'El succinato (liberación prolongada) es uno de los cuatro de insuficiencia cardiaca; el tartrato es de acción corta. Metabolizado por CYP2D6'],
          ['Bisoprolol', 'Cardioselectivo β1', 'El más cardioselectivo; uno de los cuatro de insuficiencia cardiaca'],
          ['Atenolol', 'Cardioselectivo β1', 'Hidrosoluble, eliminación renal (ajustar en nefropatía); menos efectos centrales; peor evidencia en hipertensión del anciano'],
          ['Esmolol', 'Cardioselectivo β1', 'Intravenoso de acción ultracorta (vida media de 9 minutos, hidrólisis por esterasas): disección aórtica, tormenta tiroidea, arritmias periquirúrgicas'],
          ['Nebivolol', 'Cardioselectivo β1 vasodilatador', 'Libera óxido nítrico: vasodilata y es metabólicamente neutro'],
          ['Acebutolol y pindolol', 'Con actividad simpaticomimética intrínseca', 'Agonistas parciales: bradicardia menos marcada. **Contraindicados posinfarto** porque no reducen mortalidad'],
          ['Propranolol', 'No selectivo', 'Liposoluble, cruza al sistema nervioso central: migraña, temblor esencial, hipertiroidismo (además inhibe la conversión de T4 a T3), hipertensión portal. Contraindicado en asma'],
          ['Nadolol y timolol', 'No selectivo', 'Nadolol: profilaxis de sangrado por várices. Timolol: colirio para glaucoma, con efectos sistémicos'],
          ['Sotalol', 'No selectivo + clase III', 'Antiarrítmico que prolonga el QT: riesgo de torsades'],
          ['Carvedilol', 'No selectivo + bloqueo α1', 'Uno de los cuatro de insuficiencia cardiaca; vasodilata y es útil si hay hipertensión asociada'],
          ['Labetalol', 'No selectivo + bloqueo α1', 'Intravenoso u oral; de elección en **emergencia hipertensiva del embarazo** y en disección aórtica']
        ] } },
        { mnemo: 'Los cuatro β-bloqueadores con evidencia en **insuficiencia cardiaca con FEVI reducida**: **metoprolol succinato, bisoprolol, carvedilol y nebivolol**. Truco: **"MBC-N"**, o recordar que *ningún otro -olol sirve ahí*. Para los que tienen actividad simpaticomimética intrínseca (y por eso no sirven posinfarto): **acebutolol y pindolol** ("**A**ctividad en **A**cebutolol y **P**indolol").' },
        { ojo: 'La **cardioselectividad es relativa y se pierde con dosis altas**. Si un paciente asmático necesita de verdad un β-bloqueador (posinfarto, insuficiencia cardiaca), se usa el más β1 selectivo posible (bisoprolol) en la dosis más baja y con vigilancia: el beneficio sobre la mortalidad suele superar el riesgo. Lo prohibido es el propranolol.' }
      ] },
    { id: 'beta-usos', titulo: 'Para qué sirven y cómo se eligen',
      esencial: 'En insuficiencia cardiaca se inician con el paciente compensado, en dosis baja, y se titulan cada 2 semanas. En cardiopatía isquémica bajan la mortalidad. En fibrilación auricular controlan la frecuencia. En hipertiroidismo controlan los síntomas (propranolol además frena la conversión periférica).',
      bloques: [
        { flujo: [
          { e: 'Paso 1', t: '¿Hay indicación cardiaca?', d: 'Posinfarto, angina, insuficiencia cardiaca con FEVI reducida o fibrilación auricular: el β-bloqueador tiene lugar propio.', c: '#e03131' },
          { e: 'Paso 2', t: '¿Hay insuficiencia cardiaca?', d: 'Solo metoprolol succinato, bisoprolol, carvedilol o nebivolol, iniciados con el paciente compensado y titulados despacio.', c: '#f76707' },
          { e: 'Paso 3', t: '¿Asma, EPOC o bradicardia?', d: 'Si se requiere, el más cardioselectivo (bisoprolol) a dosis baja. Nunca propranolol en asma.', c: '#0c8599' },
          { e: 'Paso 4', t: '¿Suspender?', d: 'Nunca de golpe: retirar en 1 a 2 semanas para evitar la crisis de rebote por regulación a la alta de receptores.', c: '#2f9e44' }
        ] },
        { tabla: { cab: ['Indicación', 'Fármaco típico', 'Por qué'], filas: [
          ['Posinfarto y cardiopatía isquémica', 'Metoprolol, bisoprolol, atenolol', 'Reducen mortalidad, reinfarto y arritmias al bajar el consumo de oxígeno. No usar los que tienen actividad simpaticomimética intrínseca'],
          ['Insuficiencia cardiaca con FEVI reducida', 'Metoprolol succinato, bisoprolol, carvedilol, nebivolol', 'Uno de los cuatro pilares; mejoran supervivencia. Iniciar compensado y titular cada 2 semanas'],
          ['Fibrilación auricular', 'Metoprolol, bisoprolol, carvedilol', 'Control de frecuencia por bloqueo del nodo AV'],
          ['Hipertensión', 'Solo con indicación cardiaca o en el embarazo', 'En PRONAM 2025 no son de primera línea en hipertensión no complicada; sí en embarazo (metoprolol, labetalol)'],
          ['Emergencia hipertensiva del embarazo', 'Labetalol intravenoso', 'Rápido, seguro en gestación; alternativas hidralazina y nifedipino'],
          ['Disección aórtica', 'Esmolol o labetalol', 'Bajan primero la frecuencia y la fuerza de eyección; el vasodilatador se agrega después'],
          ['Tormenta tiroidea e hipertiroidismo', 'Propranolol (o esmolol)', 'Controla taquicardia y temblor, y en dosis altas inhibe la conversión de T4 a T3'],
          ['Migraña: profilaxis', 'Propranolol', 'Primera línea junto con topiramato y amitriptilina. Contraindicado si hay asma'],
          ['Temblor esencial', 'Propranolol', 'Primera línea con primidona'],
          ['Hipertensión portal y várices', 'Propranolol o nadolol', 'No selectivos: la vasoconstricción esplácnica β2 reduce el flujo portal'],
          ['Glaucoma de ángulo abierto', 'Timolol tópico', 'Reduce la producción de humor acuoso'],
          ['Feocromocitoma', 'β-bloqueador tras 10 a 14 días de bloqueo α', 'Nunca antes del bloqueo α'],
          ['Miocardiopatía hipertrófica', 'Propranolol o metoprolol', 'Alargan el llenado y reducen el gradiente dinámico']
        ] } },
        { ojo: 'Para **hipertensión portal se usan los NO selectivos** (propranolol, nadolol, carvedilol) y no los cardioselectivos: el beneficio depende del bloqueo **β2** esplácnico, que produce vasoconstricción y baja el flujo portal. Es exactamente lo contrario de la regla general de preferir cardioselectivos.' },
        { p: '**Cómo se titula en insuficiencia cardiaca.** Se inicia con el paciente sin congestión, a dosis muy baja (por ejemplo carvedilol 3.125 mg cada 12 h), duplicando cada 2 semanas hasta la dosis máxima tolerada. Al principio puede haber fatiga o leve empeoramiento: no es motivo para suspender, sino para esperar. En descompensación aguda no se inicia y, si el paciente ya lo tomaba, se reduce en lugar de suspenderse, salvo que haya choque.' }
      ] },
    { id: 'adversos', titulo: 'Efectos adversos, contraindicaciones e intoxicación',
      esencial: 'Todo efecto adverso se deduce del receptor bloqueado: β1 bradicardia y fatiga; β2 broncoespasmo, extremidades frías, hipoglucemia enmascarada, hiperglucemia e hiperpotasemia. Suspender de golpe causa crisis de rebote. La intoxicación se trata con atropina, líquidos y glucagón.',
      bloques: [
        { tabla: { cab: ['Efecto adverso', 'Receptor y mecanismo', 'Qué hacer'], filas: [
          ['Bradicardia y bloqueo AV', 'β1 cardiaco', 'Reducir dosis; vigilar si se combina con verapamilo, diltiazem o digoxina'],
          ['Broncoespasmo', 'β2 bronquial', 'Evitar no selectivos en asma; usar bisoprolol a dosis mínima si es indispensable'],
          ['Fatiga e intolerancia al ejercicio', 'β1 y β2 (menor gasto y vasodilatación muscular)', 'Es el motivo más frecuente de abandono; probar otro del grupo'],
          ['Extremidades frías y empeoramiento de claudicación o Raynaud', 'β2 vascular sin oposición a α1', 'Preferir uno vasodilatador (carvedilol, nebivolol)'],
          ['Hipoglucemia enmascarada', 'β2: se pierden temblor y palpitaciones', 'Advertir al diabético; **la diaforesis se conserva** porque es muscarínica'],
          ['Hiperglucemia y dislipidemia', 'β2: menos insulina y más triglicéridos', 'Más con atenolol y propranolol; nebivolol y carvedilol son neutros'],
          ['Hiperpotasemia', 'β2: menos entrada de potasio a la célula', 'Vigilar en nefrópatas y con IECA o espironolactona'],
          ['Disfunción eréctil y depresión o pesadillas', 'Central (liposolubles: propranolol, metoprolol)', 'Cambiar a uno hidrosoluble (atenolol, nadolol)'],
          ['Crisis de rebote al suspender', 'Regulación a la alta de receptores β', 'Retirar en 1 a 2 semanas, nunca de golpe']
        ] } },
        { ojo: 'La **crisis de rebote** es una reacción adversa tipo E (de fin de tratamiento): el bloqueo crónico aumenta el número de receptores β y, al suspenderlo de golpe, las catecolaminas actúan sobre más receptores. Produce taquicardia, hipertensión, angina e incluso infarto. Lo mismo pasa con la **clonidina**.' },
        { p: '**Intoxicación por β-bloqueadores:** bradicardia, hipotensión, hipoglucemia, broncoespasmo, convulsiones y, con propranolol, bloqueo de canales de sodio con QRS ancho. Tratamiento: líquidos, **atropina**, marcapasos si hace falta y, como antídoto, **glucagón** (aumenta el AMPc por una vía independiente del receptor β). También se usan calcio, emulsión lipídica y altas dosis de insulina con glucosa.' },
        { mnemo: 'Dos "nunca" que se preguntan juntos: **nunca β-bloqueador solo en intoxicación por cocaína** y **nunca β-bloqueador antes del bloqueo α en feocromocitoma**. El mecanismo es idéntico: queda la vasoconstricción α1 sin oposición.' },
        { ul: [
          'Combinar un β-bloqueador con **verapamilo o diltiazem** suma bloqueo del nodo AV y depresión de la contractilidad: riesgo de bradicardia grave y bloqueo.',
          'El β-bloqueador puede enmascarar los síntomas de **tirotoxicosis** y de **hipoglucemia**, y prolongar las reacciones anafilácticas (una razón para considerar glucagón si la anafilaxia no responde a adrenalina).',
          'Los **simpaticolíticos de acción central o presináptica** completan el grupo: clonidina y alfametildopa (agonistas α2 que frenan la salida simpática) y la reserpina (vacía la vesícula; causa depresión).'
        ] }
      ] }
  ],

  tarjetas: [
    { id: 'sl-t1', s: 'alfa', f: '¿Cuáles son los bloqueadores α no selectivos y para qué se usan?', b: ['Fenoxibenzamina: irreversible, para preparar la cirugía del feocromocitoma', 'Fentolamina: reversible y corta, para crisis adrenérgicas y extravasación de vasopresores'] },
    { id: 'sl-t2', s: 'alfa', f: '¿Por qué los bloqueadores α no selectivos causan taquicardia intensa?', b: 'Porque al bloquear también α2 presináptico se pierde la retroalimentación negativa: se libera más noradrenalina, que estimula β1 cardiaco. A eso se suma la taquicardia refleja por vasodilatación.' },
    { id: 'sl-t3', s: 'alfa', f: 'Orden del bloqueo farmacológico en feocromocitoma', b: ['Primero bloqueo α (fenoxibenzamina o doxazosina) 10 a 14 días, con sal y líquidos', 'Después se agrega el β-bloqueador para la taquicardia', 'Si se da β primero: crisis hipertensiva por α1 sin oposición'] },
    { id: 'sl-t4', s: 'alfa', f: '¿Cuáles son los bloqueadores α1 selectivos?', b: ['Terminados en -zosina: prazosina, doxazosina, terazosina, alfuzosina', 'Uroselectivos α1A: tamsulosina y silodosina'] },
    { id: 'sl-t5', s: 'alfa', f: 'Efectos adversos de los bloqueadores α1', b: ['Hipotensión de primera dosis y síncope', 'Hipotensión ortostática y mareo', 'Congestión nasal', 'Eyaculación retrógrada', 'Síndrome de iris flácido intraoperatorio'] },
    { id: 'sl-t6', s: 'alfa', f: '¿Qué es el síndrome de iris flácido intraoperatorio?', b: 'Complicación de la cirugía de catarata en pacientes con tamsulosina: el bloqueo α1A relaja el dilatador del iris, la pupila se contrae y el iris prolapsa. Hay que avisar al oftalmólogo; el efecto puede persistir meses tras suspenderla.' },
    { id: 'sl-t7', s: 'alfa', f: '¿Cómo se da la primera dosis de prazosina o doxazosina y por qué?', b: 'Dosis baja y por la noche, al acostarse, por el riesgo de hipotensión de primera dosis con síncope.' },
    { id: 'sl-t8', s: 'alfa', f: '¿Por qué los bloqueadores α1 no son de primera línea en hipertensión?', b: 'Porque en el estudio ALLHAT la doxazosina tuvo más insuficiencia cardiaca que la clortalidona. Se usan como fármaco añadido, sobre todo si hay hiperplasia prostática.' },
    { id: 'sl-t9', s: 'alfa', f: '¿Para qué sirve la prazosina además de la hipertensión?', b: 'Para las pesadillas del trastorno por estrés postraumático.' },
    { id: 'sl-t10', s: 'beta-clasificacion', f: '¿Cuáles son los β-bloqueadores cardioselectivos?', b: ['Metoprolol', 'Bisoprolol', 'Atenolol', 'Esmolol', 'Nebivolol', 'Acebutolol'] },
    { id: 'sl-t11', s: 'beta-clasificacion', f: '¿Cuáles son los β-bloqueadores no selectivos?', b: ['Propranolol', 'Nadolol', 'Timolol', 'Sotalol', 'Pindolol', 'Carvedilol y labetalol (además bloquean α1)'] },
    { id: 'sl-t12', s: 'beta-clasificacion', f: '¿Qué β-bloqueadores tienen bloqueo α1 añadido y qué ventaja da?', b: 'Carvedilol y labetalol: además de frenar el corazón vasodilatan, por lo que bajan más la presión y producen menos vasoconstricción periférica.' },
    { id: 'sl-t13', s: 'beta-clasificacion', f: '¿Qué β-bloqueador es intravenoso de acción ultracorta y para qué sirve?', b: 'El esmolol: vida media de unos 9 minutos (lo hidrolizan esterasas eritrocitarias). Se usa en disección aórtica, tormenta tiroidea y arritmias periquirúrgicas, donde se necesita poder suspenderlo rápido.' },
    { id: 'sl-t14', s: 'beta-clasificacion', f: '¿Qué significa actividad simpaticomimética intrínseca y qué fármacos la tienen?', b: 'Son agonistas parciales: bloquean pero estimulan un poco, así que producen menos bradicardia. La tienen acebutolol y pindolol, y están contraindicados posinfarto porque no reducen la mortalidad.' },
    { id: 'sl-t15', s: 'beta-clasificacion', f: '¿Qué tiene de especial el nebivolol?', b: 'Es el más cardioselectivo y además libera óxido nítrico: vasodilata y es metabólicamente neutro (no empeora glucosa ni lípidos).' },
    { id: 'sl-t16', s: 'beta-clasificacion', f: 'Diferencia entre metoprolol tartrato y succinato', b: 'El tartrato es de acción corta (cada 12 h) y se usa en isquemia y arritmias. El succinato es de liberación prolongada y es el que tiene evidencia en insuficiencia cardiaca.' },
    { id: 'sl-t17', s: 'beta-usos', f: '¿Cuáles son los cuatro β-bloqueadores con evidencia en insuficiencia cardiaca con FEVI reducida?', b: ['Metoprolol succinato', 'Bisoprolol', 'Carvedilol', 'Nebivolol'] },
    { id: 'sl-t18', s: 'beta-usos', f: '¿Cómo se inicia un β-bloqueador en insuficiencia cardiaca?', b: 'Con el paciente compensado (sin congestión), a dosis muy baja, duplicando cada 2 semanas hasta la máxima tolerada. Nunca durante la descompensación aguda.' },
    { id: 'sl-t19', s: 'beta-usos', f: '¿Qué β-bloqueador se prefiere en emergencia hipertensiva del embarazo?', b: 'Labetalol intravenoso. Alternativas: hidralazina y nifedipino. La alfametildopa quedó fuera de primera línea en PRONAM 2025.' },
    { id: 'sl-t20', s: 'beta-usos', f: '¿Por qué el propranolol es el β-bloqueador del hipertiroidismo?', b: 'Porque controla taquicardia, temblor y ansiedad, y en dosis altas inhibe la conversión periférica de T4 a T3. En tormenta tiroidea puede usarse esmolol intravenoso.' },
    { id: 'sl-t21', s: 'beta-usos', f: '¿Qué β-bloqueadores se usan en hipertensión portal y por qué NO los cardioselectivos?', b: 'Propranolol, nadolol o carvedilol (no selectivos): el beneficio depende del bloqueo β2 esplácnico, que vasoconstriñe y reduce el flujo portal.' },
    { id: 'sl-t22', s: 'beta-usos', f: 'Indicaciones no cardiológicas de los β-bloqueadores', b: ['Profilaxis de migraña (propranolol)', 'Temblor esencial', 'Hipertiroidismo y tormenta tiroidea', 'Hipertensión portal y várices', 'Glaucoma de ángulo abierto (timolol tópico)', 'Ansiedad de desempeño', 'Miocardiopatía hipertrófica'] },
    { id: 'sl-t23', s: 'beta-usos', f: '¿Cuál es el manejo inicial de la disección aórtica y por qué?', b: 'Primero β-bloqueador intravenoso (esmolol o labetalol) para bajar la frecuencia y la fuerza de eyección, y solo después un vasodilatador. Al contrario se produciría taquicardia refleja que aumenta el estrés en la pared.' },
    { id: 'sl-t24', s: 'adversos', f: 'Efectos adversos de los β-bloqueadores', b: ['Bradicardia y bloqueo AV', 'Broncoespasmo', 'Fatiga e intolerancia al ejercicio', 'Extremidades frías, empeora Raynaud y claudicación', 'Disfunción eréctil, pesadillas y depresión (liposolubles)', 'Hipoglucemia enmascarada, hiperglucemia, dislipidemia, hiperpotasemia'] },
    { id: 'sl-t25', s: 'adversos', f: 'Contraindicaciones de los β-bloqueadores', b: ['Asma (los no selectivos)', 'Bloqueo AV de segundo o tercer grado y bradicardia sintomática', 'Choque cardiogénico e insuficiencia cardiaca descompensada', 'Intoxicación por cocaína o anfetaminas', 'Feocromocitoma sin bloqueo α previo'] },
    { id: 'sl-t26', s: 'adversos', f: '¿Qué pasa si se suspende de golpe un β-bloqueador?', b: 'Crisis de rebote: taquicardia, hipertensión, angina e incluso infarto, por regulación a la alta de receptores β. Hay que retirarlo en 1 a 2 semanas. Es una reacción adversa tipo E.' },
    { id: 'sl-t27', s: 'adversos', f: '¿Cuál es el antídoto en la intoxicación por β-bloqueadores?', b: 'Glucagón (sube el AMPc por una vía independiente del receptor β), junto con líquidos, atropina y marcapasos si hace falta. También calcio, insulina con glucosa y emulsión lipídica.' },
    { id: 'sl-t28', s: 'adversos', f: '¿Por qué es peligroso combinar un β-bloqueador con verapamilo o diltiazem?', b: 'Porque suman bloqueo del nodo AV y depresión de la contractilidad: bradicardia grave, bloqueo AV e insuficiencia cardiaca.' },
    { id: 'sl-t29', s: 'adversos', f: '¿Qué síntoma de hipoglucemia NO enmascara un β-bloqueador?', b: 'La diaforesis, porque está mediada por receptores muscarínicos. Sí enmascara temblor, palpitaciones y taquicardia.' },
    { id: 'sl-t30', s: 'adversos', f: '¿Qué otros simpaticolíticos existen además de los bloqueadores de receptor?', b: ['Clonidina y alfametildopa: agonistas α2 centrales que reducen la salida simpática', 'Reserpina: vacía la vesícula de catecolaminas (causa depresión)', 'Guanetidina y bretilio: impiden la liberación vesicular'] }
  ],

  quiz: [
    { id: 'sl-q1', q: 'En la preparación quirúrgica del feocromocitoma se debe iniciar con:', o: ['Propranolol', 'Bloqueo α con fenoxibenzamina o doxazosina', 'Verapamilo', 'Esmolol'], r: 1, exp: 'Primero se bloquea α durante 10 a 14 días con expansión de volumen; después se agrega el β-bloqueador. El orden inverso produce crisis hipertensiva.' },
    { id: 'sl-q2', q: '¿Cuál de estos β-bloqueadores NO tiene evidencia en insuficiencia cardiaca con FEVI reducida?', o: ['Carvedilol', 'Bisoprolol', 'Atenolol', 'Metoprolol succinato'], r: 2, exp: 'Solo cuatro tienen evidencia: metoprolol succinato, bisoprolol, carvedilol y nebivolol. El atenolol no está entre ellos.' },
    { id: 'sl-q3', q: 'Un paciente con asma persistente requiere β-bloqueador posinfarto. La mejor opción es:', o: ['Propranolol', 'Nadolol', 'Bisoprolol a dosis baja', 'Sotalol'], r: 2, exp: 'El bisoprolol es el más cardioselectivo. La cardioselectividad es relativa y se pierde con dosis altas, por lo que se usa la dosis mínima con vigilancia.' },
    { id: 'sl-q4', q: 'El β-bloqueador de elección en una emergencia hipertensiva del embarazo es:', o: ['Atenolol', 'Labetalol', 'Propranolol', 'Sotalol'], r: 1, exp: 'El labetalol intravenoso es rápido y seguro en el embarazo. El atenolol se asocia a restricción del crecimiento fetal.' },
    { id: 'sl-q5', q: 'La eyaculación retrógrada y el iris flácido intraoperatorio se asocian a:', o: ['Finasterida', 'Tamsulosina', 'Oxibutinina', 'Mirabegrón'], r: 1, exp: 'El bloqueo α1A relaja el cuello vesical (la eyaculación va hacia la vejiga) y el músculo dilatador del iris.' },
    { id: 'sl-q6', q: 'El antídoto de la intoxicación por β-bloqueadores es:', o: ['Atropina sola', 'Glucagón', 'Naloxona', 'Flumazenil'], r: 1, exp: 'El glucagón eleva el AMPc por un receptor propio, sin pasar por el β. Se acompaña de líquidos, atropina, calcio e insulina con glucosa.' },
    { id: 'sl-q7', q: 'En hipertensión portal se prefieren los β-bloqueadores no selectivos porque:', o: ['Son más seguros en asma', 'El bloqueo β2 esplácnico vasoconstriñe y reduce el flujo portal', 'Tienen actividad simpaticomimética intrínseca', 'Bloquean α1'], r: 1, exp: 'Es la excepción a la regla de preferir cardioselectivos: aquí el efecto deseado depende de β2.' },
    { id: 'sl-q8', q: '¿Qué β-bloqueadores están contraindicados posinfarto por tener actividad simpaticomimética intrínseca?', o: ['Metoprolol y bisoprolol', 'Acebutolol y pindolol', 'Carvedilol y labetalol', 'Esmolol y atenolol'], r: 1, exp: 'Al ser agonistas parciales no reducen la mortalidad posinfarto.' },
    { id: 'sl-q9', q: 'Suspender bruscamente un β-bloqueador produce:', o: ['Hipotensión grave', 'Crisis de rebote con taquicardia, hipertensión y angina', 'Broncoespasmo', 'Hipoglucemia'], r: 1, exp: 'El bloqueo crónico regula a la alta los receptores β. Se debe retirar en 1 a 2 semanas.' },
    { id: 'sl-q10', q: 'La fentolamina se usa para:', o: ['Preparar la cirugía del feocromocitoma durante semanas', 'Tratar la extravasación de noradrenalina y crisis adrenérgicas agudas', 'Tratar la hiperplasia prostática', 'Prevenir migraña'], r: 1, exp: 'Es un bloqueador α reversible y de acción corta por vía intravenosa. La fenoxibenzamina, irreversible, es la de la preparación prolongada.' },
    { id: 'sl-q11', q: 'El manejo inicial de la disección aórtica aguda incluye:', o: ['Nitroprusiato solo', 'Esmolol o labetalol antes del vasodilatador', 'Hidralazina', 'Nifedipino de acción rápida'], r: 1, exp: 'Primero se baja la frecuencia y la fuerza de eyección; un vasodilatador solo causaría taquicardia refleja y más estrés en la pared aórtica.' },
    { id: 'sl-q12', q: 'Un paciente diabético con β-bloqueador presenta hipoglucemia. ¿Qué síntoma conserva?', o: ['Temblor', 'Palpitaciones', 'Diaforesis', 'Taquicardia'], r: 2, exp: 'La sudoración está mediada por receptores muscarínicos de las fibras simpáticas colinérgicas, que el β-bloqueo no afecta.' },
    { id: 'sl-q13', q: 'La prazosina tiene una indicación psiquiátrica reconocida en:', o: ['Esquizofrenia', 'Pesadillas del trastorno por estrés postraumático', 'Manía', 'Trastorno obsesivo compulsivo'], r: 1, exp: 'Reduce las pesadillas y mejora el sueño en el estrés postraumático.' },
    { id: 'sl-q14', q: 'Combinar propranolol con verapamilo intravenoso puede producir:', o: ['Crisis hipertensiva', 'Bradicardia grave y bloqueo AV', 'Broncodilatación', 'Hipertermia'], r: 1, exp: 'Ambos deprimen el nodo AV y la contractilidad: el efecto es aditivo y puede ser letal.' },
    { id: 'sl-q15', q: '¿Qué fármaco bloquea α1 y α2 de forma irreversible?', o: ['Fentolamina', 'Fenoxibenzamina', 'Prazosina', 'Labetalol'], r: 1, exp: 'Se une de forma covalente: el bloqueo dura días y no se supera aumentando el agonista (antagonismo no competitivo).' }
  ],

  casosBanco: ['sna3', 'sna5', 'sna7'],
  casos: [
    { id: 'sl-c1', caso: 'Hombre de 68 años con nicturia, chorro débil y goteo terminal. Próstata de 45 g al tacto rectal, antígeno prostático de 2.1 ng/mL, sin retención. Además tiene hipertensión controlada con amlodipino y está programado para cirugía de catarata en dos meses.',
      q: '¿Qué consideración es más importante al elegir el tratamiento urinario?', o: ['Iniciar finasterida porque la tamsulosina está contraindicada', 'Si se inicia tamsulosina, informar al oftalmólogo por el riesgo de iris flácido intraoperatorio', 'Iniciar oxibutinina para los síntomas', 'Iniciar doxazosina porque no tiene efectos oculares'], r: 1,
      exp: 'Los bloqueadores α1 son el tratamiento sintomático de elección en la hiperplasia prostática y actúan en días. Cualquiera de ellos, en especial la tamsulosina, puede causar síndrome de iris flácido intraoperatorio; lo esencial es que el cirujano lo sepa para modificar su técnica, porque suspender el fármaco no garantiza evitarlo. La oxibutinina (antimuscarínico) podría precipitar retención urinaria.',
      perla: 'Tamsulosina y silodosina son uroselectivas: casi no bajan la presión. Doxazosina y terazosina sí, lo que puede aprovecharse si además hay hipertensión.', ref: 'GPC hiperplasia prostática IMSS; Katzung, cap. 10' },
    { id: 'sl-c2', caso: 'Mujer de 62 años con insuficiencia cardiaca y FEVI de 30%, en tratamiento con enalapril, espironolactona y furosemida. Hoy está sin disnea ni edema, con TA 118/70 mmHg y FC 84 lpm.',
      q: '¿Cuál es la conducta correcta respecto al β-bloqueador?', o: ['No está indicado porque hay insuficiencia cardiaca', 'Iniciar carvedilol 3.125 mg cada 12 h y titular cada 2 semanas', 'Iniciar atenolol 100 mg al día', 'Esperar a que tenga descompensación'], r: 1,
      exp: 'El β-bloqueador es uno de los cuatro pilares del tratamiento de la insuficiencia cardiaca con FEVI reducida y debe iniciarse con el paciente compensado, a dosis baja, duplicando cada 2 semanas. Solo cuatro tienen evidencia: metoprolol succinato, bisoprolol, carvedilol y nebivolol. El atenolol no está entre ellos y la dosis propuesta sería además excesiva.',
      perla: 'Al inicio puede haber fatiga o leve retención: se maneja ajustando el diurético, no suspendiendo el β-bloqueador.', ref: 'Katzung, cap. 13; guías de insuficiencia cardiaca' },
    { id: 'sl-c3', caso: 'Hombre de 55 años con hipertensión acude por cefalea intensa y palpitaciones. TA 230/130 mmHg, FC 120 lpm, diaforético. Refiere episodios similares en los últimos meses. Un médico le había iniciado propranolol hace tres días.',
      q: '¿Qué explica el empeoramiento?', o: ['Dosis insuficiente de propranolol', 'Bloqueo β sin bloqueo α previo en un probable feocromocitoma', 'Crisis de rebote por clonidina', 'Síndrome serotoninérgico'], r: 1,
      exp: 'El cuadro paroxístico de cefalea, diaforesis y palpitaciones con hipertensión sugiere feocromocitoma. Al bloquear β2 (vasodilatador) se pierde su contrapeso y las catecolaminas actúan sobre α1 sin oposición: vasoconstricción extrema. El manejo agudo es fentolamina o nitroprusiato, y la preparación definitiva empieza por bloqueo α.',
      perla: 'Diagnóstico: metanefrinas fraccionadas en plasma u orina de 24 horas antes de la imagen.', ref: 'Katzung, cap. 10' },
    { id: 'sl-c4', caso: 'Adolescente de 17 años es llevado por ingesta intencional de propranolol. Está somnoliento, con FC 42 lpm, TA 70/40 mmHg, glucosa capilar de 48 mg/dL y QRS de 130 ms. No responde a atropina ni a cargas de volumen.',
      q: '¿Cuál es el antídoto indicado?', o: ['Naloxona', 'Glucagón', 'Flumazenil', 'Fisostigmina'], r: 1,
      exp: 'El glucagón estimula su propio receptor acoplado a Gs y eleva el AMPc cardiaco sin pasar por el receptor β: mejora frecuencia y contractilidad cuando la atropina falla. Se acompaña de calcio, insulina en dosis altas con glucosa, emulsión lipídica y marcapasos. El QRS ancho con propranolol se debe a su efecto estabilizador de membrana (bloqueo de canales de sodio) y se trata con bicarbonato.',
      perla: 'La hipoglucemia en esta intoxicación es característica en niños y adolescentes.', ref: 'Goodman & Gilman, cap. 12; manuales de toxicología' },
    { id: 'sl-c5', caso: 'Mujer de 45 años con migraña con aura, tres crisis al mes, y antecedente de asma persistente leve en tratamiento con corticoide inhalado. Acude para iniciar profilaxis.',
      q: '¿Qué fármaco debe evitarse y cuál es una alternativa adecuada?', o: ['Evitar topiramato; usar propranolol', 'Evitar propranolol; usar topiramato o amitriptilina', 'Evitar amitriptilina; usar propranolol', 'Evitar flunarizina; usar nadolol'], r: 1,
      exp: 'El propranolol es un β-bloqueador no selectivo y puede precipitar broncoespasmo grave, por lo que está contraindicado en asma. La profilaxis de migraña tiene otras opciones de primera línea: topiramato, amitriptilina, valproato, candesartán o flunarizina.',
      perla: 'Si hay indicación cardiaca ineludible en un asmático, se usa el más cardioselectivo (bisoprolol) en dosis mínima; para migraña no hace falta correr ese riesgo.', ref: 'Katzung, cap. 10; GPC migraña' },
    { id: 'sl-c6', caso: 'Hombre de 58 años con hipertensión tratada con clonidina y atenolol deja de tomar sus medicamentos por un viaje. A las 36 horas llega con TA 215/125 mmHg, taquicardia, ansiedad, diaforesis y cefalea.',
      q: '¿Cuál es el mecanismo y la conducta inicial?', o: ['Crisis de rebote por suspensión de clonidina y β-bloqueador; reiniciar clonidina', 'Feocromocitoma; iniciar propranolol', 'Interacción farmacocinética; suspender todo', 'Hipertensión maligna primaria; iniciar nitroprusiato y suspender la clonidina'], r: 0,
      exp: 'La suspensión brusca de clonidina produce una descarga adrenérgica de rebote (se retira el freno α2 presináptico) que se agrava si hay un β-bloqueador que deja la vasoconstricción α1 sin oposición. La conducta es reiniciar la clonidina; si hace falta control parenteral, usar un vasodilatador o fentolamina, nunca un β-bloqueador aislado.',
      perla: 'Cuando se quiere retirar clonidina en un paciente con β-bloqueador, se suspende primero el β-bloqueador y luego, en días, la clonidina.', ref: 'Katzung, cap. 11' }
  ]
};
