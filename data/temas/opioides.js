/* Tema: Opioides y sus antagonistas.
   Fuentes: Katzung, 16.ª ed., cap. 31; Goodman & Gilman, 14.ª ed., cap. 20; GPC dolor por cáncer y escalera analgésica de la OMS. */
window.TEMAS = window.TEMAS || {};
window.TEMAS.opioides = {
  id: 'opioides', modulo: 'm3', nombre: 'Opioides y sus antagonistas', color: '#c2255c',
  intro: 'El receptor μ explica casi todo: analgesia, euforia, miosis, estreñimiento y depresión respiratoria, que es la que mata. El examen pregunta la tríada de la intoxicación, la dosis y la cinética de la naloxona, qué opioide elegir en falla renal, cómo se rota y por qué la meperidina y el tramadol tienen trampas propias.',
  mapa: { centro: 'Opioides', sub: 'Receptores μ, κ y δ', ramas: [
    { t: 'Agonistas puros', s: 'los de siempre', c: '#c2255c', hijos: ['**Morfina**: el patrón de referencia', '**Fentanilo**: potente, parche, sin metabolitos renales', '**Oxicodona, hidromorfona, metadona**', '**Codeína y tramadol**: débiles, son profármacos'] },
    { t: 'Especiales', s: 'con trampa', c: '#e8590c', hijos: ['**Meperidina**: normeperidina, convulsiones; con IMAO, letal', '**Tramadol**: baja el umbral convulsivo, serotoninérgico', '**Metadona**: vida media larga, prolonga el QT', '**Codeína**: depende del CYP2D6'] },
    { t: 'Mixtos', s: 'techo y abstinencia', c: '#7048e8', hijos: ['**Buprenorfina**: agonista parcial μ, techo respiratorio', '**Nalbufina y butorfanol**: agonista κ, antagonista μ', 'Precipitan abstinencia si hay un agonista puro', 'Buprenorfina y metadona: tratamiento de la adicción'] },
    { t: 'Efectos adversos', s: 'lo que preguntan', c: '#e03131', hijos: ['**Depresión respiratoria**: la que mata', '**Estreñimiento**: no hay tolerancia, siempre laxante', 'Miosis, náusea, prurito, retención urinaria', 'Tórax rígido con fentanilo rápido'] },
    { t: 'Antagonistas', s: 'y abstinencia', c: '#0c8599', hijos: ['**Naloxona**: intravenosa, vida media corta (riesgo de rebote)', '**Naltrexona**: oral, para la dependencia', '**Metilnaltrexona**: estreñimiento, sin cruzar al cerebro', 'Abstinencia: miserable pero no mortal'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 31',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 20',
    'Escalera analgésica de la OMS; GPC dolor por cáncer, CENETEC'
  ],
  secciones: [
    { id: 'receptores', titulo: 'Receptores y efectos: todo sale de μ',
      esencial: 'Los opioides son agonistas de receptores acoplados a proteína Gi: cierran canales de calcio presinápticos y abren canales de potasio postsinápticos, con lo que inhiben la transmisión del dolor en la médula, el tallo y la corteza. El receptor μ da analgesia, euforia, miosis, estreñimiento y depresión respiratoria; κ da analgesia espinal, sedación y disforia.',
      bloques: [
        { fig: 'opioides', pie: 'Los receptores opioides, los efectos de cada uno y la potencia relativa de los principales fármacos.' },
        { ficha: { t: 'Opioides', sub: 'Morfina, fentanilo, oxicodona, hidromorfona, metadona, tramadol, codeína', ic: 'pastilla', c: '#c2255c', org: ['cerebro', 'pulmon', 'estomago'], filas: [
          ['Mecanismo', 'Agonistas de receptores **μ, κ y δ** acoplados a Gi: cierran canales de calcio presinápticos, abren canales de potasio postsinápticos e inhiben la transmisión nociceptiva'],
          ['Cuándo usarlos', 'Dolor moderado a intenso: agudo, posoperatorio, oncológico, infarto, cólico; disnea en cuidados paliativos; tos (codeína, dextrometorfano); diarrea (loperamida); edema agudo pulmonar (morfina, histórico)'],
          ['Efectos adversos', '**Depresión respiratoria** (la que mata), **estreñimiento** (sin tolerancia), náusea y vómito, **miosis**, sedación, prurito y liberación de histamina (morfina), retención urinaria, hipotensión, bradicardia, hiperalgesia con uso prolongado'],
          ['Sin tolerancia', 'A la **miosis** y al **estreñimiento** no se desarrolla tolerancia; a la analgesia, la euforia, la náusea y la depresión respiratoria sí'],
          ['Ojo', 'No tienen dosis techo (salvo los agonistas parciales y mixtos): la dosis es la que controla el dolor sin efectos inaceptables']
        ] } },
        { tabla: { cab: ['Opioide', 'Potencia y vía', 'Cuándo lo eliges y qué cuidar'], filas: [
          ['Morfina', 'Referencia; oral, intravenosa, subcutánea', 'Dolor oncológico y agudo intenso. Sus metabolitos (morfina-6-glucurónido) **se acumulan en falla renal**: neurotoxicidad y mioclonías. Libera histamina (prurito)'],
          ['Fentanilo', 'Unas 100 veces más potente; intravenoso, parche, transmucoso', 'Dolor intenso, anestesia, dolor crónico estable con parche. **Seguro en falla renal**. No usar el parche en dolor agudo ni en paciente sin exposición previa. Rigidez torácica con bolos rápidos'],
          ['Oxicodona', 'Oral, 1.5 a 2 veces la morfina', 'Buena alternativa oral; alto potencial de abuso'],
          ['Hidromorfona', '5 a 7 veces la morfina', 'Útil cuando se requiere poco volumen; opción en falla renal'],
          ['Metadona', 'Oral; vida media larga y variable', 'Dolor crónico, rotación, tratamiento de la adicción. **Prolonga el QT**; su vida media larga provoca **acumulación tardía**: titulación por especialista'],
          ['Buprenorfina', 'Agonista **parcial** μ; sublingual, parche', 'Dolor crónico y tratamiento de la dependencia. **Techo** de depresión respiratoria, pero difícil de revertir con naloxona; precipita abstinencia si hay agonista puro'],
          ['Tramadol', 'Débil; oral e intravenoso', 'Dolor moderado. Además inhibe recaptación de serotonina y noradrenalina: **síndrome serotoninérgico** y **baja el umbral convulsivo**. Profármaco dependiente del CYP2D6'],
          ['Codeína', 'Débil; oral', 'Dolor leve a moderado y tos. **Profármaco**: necesita CYP2D6 para volverse morfina, así que no sirve en metabolizadores lentos y es peligrosa en ultrarrápidos (y en la lactancia)'],
          ['Meperidina', 'Poco usada hoy', 'Su metabolito **normeperidina** es neurotóxico y **convulsivante**, se acumula en falla renal. **Contraindicada con IMAO** (reacción letal). Casi sin indicaciones actuales']
        ] } },
        { ojo: 'Al **estreñimiento no se desarrolla tolerancia**: todo paciente con opioide necesita un laxante estimulante o osmótico desde el primer día, de forma profiláctica. En casos refractarios se usa metilnaltrexona o naloxegol, antagonistas que no cruzan la barrera hematoencefálica y no quitan la analgesia.' },
        { mnemo: 'Opioides en **falla renal**: **seguros** el fentanilo, la metadona y la buprenorfina; **con cuidado** la hidromorfona y la oxicodona; **evitar** la morfina (metabolitos activos), la codeína y la **meperidina** (normeperidina convulsivante).' }
      ] },
    { id: 'uso', titulo: 'Cómo se usan: escalera, rotación y paliativos',
      esencial: 'La escalera de la OMS va de no opioide a opioide débil y luego a opioide potente, con adyuvantes en cada escalón. En dolor crónico se da una dosis basal de liberación prolongada más rescates de liberación inmediata (cerca del 10 a 15 % de la dosis diaria total), y al rotar se calcula la dosis equianalgésica y se reduce un 25 a 50 % por tolerancia cruzada incompleta.',
      bloques: [
        { flujo: [
          { e: 'Escalón 1', t: 'Dolor leve', d: 'Paracetamol o AINE, más adyuvantes según el tipo de dolor (anticonvulsivo o antidepresivo si es neuropático).', c: '#2f9e44' },
          { e: 'Escalón 2', t: 'Dolor moderado', d: 'Opioide débil (tramadol o codeína) sumado al no opioide; en muchos esquemas actuales se sustituye por dosis bajas de opioide potente.', c: '#0c8599' },
          { e: 'Escalón 3', t: 'Dolor intenso', d: 'Opioide potente (morfina, oxicodona, fentanilo, hidromorfona) titulado, con basal más rescates y laxante profiláctico.', c: '#f59f00' },
          { e: 'Siempre', t: 'Adyuvantes y no farmacológico', d: 'Esteroide en compresión o metástasis ósea, gabapentina o pregabalina y duloxetina o amitriptilina en dolor neuropático, bifosfonatos y radioterapia en dolor óseo, bloqueos.', c: '#c2255c' }
        ] },
        { tabla: { cab: ['Concepto', 'Cómo se hace'], filas: [
          ['Dosis basal y rescates', 'Liberación prolongada cada 12 horas (o parche cada 72 horas) y rescates de liberación inmediata equivalentes al **10 a 15 % de la dosis diaria total**'],
          ['Ajuste de la basal', 'Si el paciente usa 3 o más rescates al día, se suma lo usado y se incrementa la basal un 25 a 50 %'],
          ['Rotación de opioide', 'Se calcula la dosis equianalgésica y se **reduce un 25 a 50 %** por tolerancia cruzada incompleta; con metadona la reducción es mayor y la titulación, muy prudente'],
          ['Dolor incidental', 'Dar el rescate 20 a 30 minutos antes de la actividad que lo provoca (curaciones, movilización)'],
          ['Vía', 'Oral siempre que se pueda; subcutánea si no hay vía oral. El **parche de fentanilo no sirve para titular** ni para dolor agudo: tarda 12 a 24 horas'],
          ['Náusea y prurito', 'Suelen ser transitorios: antiemético los primeros días; el prurito por morfina responde a antihistamínico o a rotación']
        ] } },
        { ojo: 'Mitos que cuestan analgesia: la morfina **no acelera la muerte** en el paciente terminal bien titulado, la **dosis no tiene techo** mientras se escale de forma gradual, y el riesgo de adicción en dolor oncológico bien indicado es bajo. En cambio, en **dolor crónico no oncológico** la evidencia de beneficio a largo plazo es pobre y el riesgo de dependencia e hiperalgesia es real: ahí los opioides se usan con criterios estrictos y por tiempo limitado.' },
        { ul: [
          'La **morfina** es muy útil para la **disnea** en cuidados paliativos, en dosis menores que las analgésicas.',
          'El **dolor neuropático** responde poco a los opioides solos: la base son gabapentina o pregabalina, duloxetina y amitriptilina.',
          'En el **paciente con apnea del sueño, obesidad, EPOC o que toma benzodiacepinas** el riesgo de depresión respiratoria es mucho mayor: dosis menores y vigilancia.',
          'Conviene **entregar naloxona** para uso domiciliario a pacientes con dosis altas o factores de riesgo de sobredosis.'
        ] }
      ] },
    { id: 'intoxicacion', titulo: 'Intoxicación, abstinencia y antagonistas',
      esencial: 'La tríada de la intoxicación es depresión respiratoria, miosis y depresión del estado de alerta. La naloxona la revierte en minutos, pero su vida media es más corta que la de casi todos los opioides: el paciente puede volver a deprimirse, así que hay que vigilarlo o usar infusión.',
      bloques: [
        { ficha: { t: 'Intoxicación por opioides', sub: 'La tríada que hay que reconocer', ic: 'alerta', c: '#e03131', org: ['pulmon', 'cerebro'], filas: [
          ['Tríada', '**Depresión respiratoria** (bradipnea, luego apnea), **miosis puntiforme** y **depresión del estado de alerta**'],
          ['Otros datos', 'Bradicardia, hipotensión, hipotermia, íleo, edema pulmonar no cardiogénico, marcas de venopunción'],
          ['Qué hacer primero', '**Vía aérea y ventilación**: lo que mata es la hipoxia, no la falta de antídoto'],
          ['Naloxona', 'Intravenosa, intramuscular, intranasal o subcutánea; se titula hasta recuperar una ventilación adecuada, no hasta despertar por completo. **Vida media de 30 a 90 minutos**, más corta que la del opioide: vigilar o poner infusión'],
          ['Ojo', 'La miosis puede faltar si hay coingesta de meperidina, tramadol o anticolinérgicos, o si hay hipoxia grave']
        ] } },
        { tabla: { cab: ['Antagonista', 'Vía y uso', 'Dato clave'], filas: [
          ['Naloxona', 'Intravenosa, intranasal, intramuscular; intoxicación aguda', 'Inicio en 1 a 2 minutos; dura menos que el opioide. En dependientes, dosis excesivas precipitan abstinencia brusca con agitación y edema pulmonar'],
          ['Naltrexona', 'Oral o inyectable mensual; **dependencia** de opioides y de alcohol', 'Vida media larga; requiere estar libre de opioides 7 a 10 días para no precipitar abstinencia. Hepatotoxicidad potencial'],
          ['Metilnaltrexona y naloxegol', 'Subcutánea u oral; **estreñimiento** inducido por opioides', 'No cruzan la barrera hematoencefálica: no quitan la analgesia'],
          ['Buprenorfina y metadona', 'Tratamiento sustitutivo de la dependencia', 'Reducen mortalidad y recaídas; la buprenorfina es más segura por su techo respiratorio']
        ] } },
        { tabla: { cab: ['Abstinencia de opioides', 'Cómo se ve'], filas: [
          ['Inicio', '6 a 12 horas tras la última dosis de un opioide de acción corta; 1 a 3 días con metadona'],
          ['Síntomas', '**Midriasis**, lagrimeo, rinorrea, bostezos, piloerección, sudoración, dolor muscular y abdominal, náusea, vómito, **diarrea**, insomnio, ansiedad intensa'],
          ['Gravedad', 'Es extremadamente desagradable pero **no mortal** en el adulto, al contrario de la del alcohol o las benzodiacepinas. En el recién nacido sí es grave'],
          ['Tratamiento', 'Sustitución con **metadona o buprenorfina**; sintomático con **clonidina** o lofexidina, antieméticos, loperamida y analgésicos no opioides']
        ] } },
        { ojo: 'En el **recién nacido de madre consumidora** el síndrome de abstinencia neonatal sí es grave: irritabilidad, llanto agudo, temblor, hipertonía, mala alimentación, vómito, diarrea y convulsiones. Se evalúa con escalas como Finnegan y se trata con medidas de soporte y morfina oral o metadona.' },
        { mnemo: 'Tres opioides, tres trampas: **meperidina** → normeperidina convulsivante y reacción letal con IMAO; **tramadol** → convulsiones y síndrome serotoninérgico; **metadona** → vida media larga que acumula y prolongación del QT.' }
      ] }
  ],

  tarjetas: [
    { id: 'op-t1', s: 'receptores', f: '¿Cuál es el mecanismo de los opioides?', b: 'Agonistas de receptores μ, κ y δ acoplados a Gi: cierran canales de calcio presinápticos y abren canales de potasio postsinápticos, inhibiendo la transmisión nociceptiva.' },
    { id: 'op-t2', s: 'receptores', f: '¿Qué efectos produce el receptor μ?', b: ['Analgesia supraespinal', 'Euforia', 'Miosis', 'Estreñimiento', 'Depresión respiratoria', 'Dependencia física'] },
    { id: 'op-t3', s: 'receptores', f: '¿A qué efectos de los opioides NO se desarrolla tolerancia?', b: 'A la miosis y al estreñimiento. Sí se desarrolla a la analgesia, la euforia, la náusea, la sedación y la depresión respiratoria.' },
    { id: 'op-t4', s: 'receptores', f: '¿Por qué se evita la morfina en la falla renal?', b: 'Porque su metabolito morfina-6-glucurónido es activo y se acumula, con sedación, mioclonías y depresión respiratoria. Se prefieren fentanilo, metadona o buprenorfina.' },
    { id: 'op-t5', s: 'receptores', f: '¿Cuáles son las trampas de la meperidina?', b: 'Su metabolito normeperidina es neurotóxico y convulsivante y se acumula en falla renal, y combinada con un IMAO produce una reacción potencialmente letal. Hoy casi no tiene indicaciones.' },
    { id: 'op-t6', s: 'receptores', f: '¿Cuáles son los riesgos propios del tramadol?', b: 'Baja el umbral convulsivo y, al inhibir la recaptación de serotonina, puede causar síndrome serotoninérgico con ISRS, IMAO o linezolid. Además es profármaco dependiente del CYP2D6.' },
    { id: 'op-t7', s: 'receptores', f: '¿Por qué la codeína es imprevisible?', b: 'Porque es un profármaco que requiere el CYP2D6 para convertirse en morfina: los metabolizadores lentos no obtienen analgesia y los ultrarrápidos pueden intoxicarse, incluido el lactante a través de la leche.' },
    { id: 'op-t8', s: 'receptores', f: '¿Qué precauciones tiene la metadona?', b: 'Vida media larga y variable con riesgo de acumulación tardía, y prolongación del QT con riesgo de torsades. Su titulación debe ser muy prudente.' },
    { id: 'op-t9', s: 'receptores', f: '¿Qué caracteriza a la buprenorfina?', b: 'Agonista parcial μ con techo de depresión respiratoria, difícil de revertir con naloxona. Precipita abstinencia si el paciente tiene un agonista puro a bordo y sirve para tratar la dependencia.' },
    { id: 'op-t10', s: 'receptores', f: '¿Qué efecto adverso aparece con bolos rápidos de fentanilo?', b: 'Rigidez de la pared torácica, que dificulta la ventilación; se maneja con relajante muscular y, si es necesario, naloxona.' },
    { id: 'op-t11', s: 'receptores', f: '¿Por qué la morfina produce prurito?', b: 'Por liberación de histamina de los mastocitos, no por alergia verdadera. Responde a antihistamínico o a rotación a fentanilo u oxicodona.' },
    { id: 'op-t12', s: 'uso', f: '¿Cómo es la escalera analgésica de la OMS?', b: 'Escalón 1: no opioide (paracetamol o AINE). Escalón 2: opioide débil (tramadol, codeína). Escalón 3: opioide potente. Adyuvantes en todos los escalones.' },
    { id: 'op-t13', s: 'uso', f: '¿Cómo se calcula la dosis de rescate?', b: 'Entre el 10 y el 15 % de la dosis diaria total del opioide, en presentación de liberación inmediata.' },
    { id: 'op-t14', s: 'uso', f: '¿Cuándo y cómo se sube la dosis basal?', b: 'Si el paciente usa 3 o más rescates al día: se suma lo consumido y se incrementa la basal un 25 a 50 %.' },
    { id: 'op-t15', s: 'uso', f: '¿Qué se hace al rotar de opioide?', b: 'Se calcula la dosis equianalgésica y se reduce un 25 a 50 % por tolerancia cruzada incompleta; con metadona la reducción es mayor.' },
    { id: 'op-t16', s: 'uso', f: '¿Por qué el parche de fentanilo no sirve en dolor agudo?', b: 'Porque tarda 12 a 24 horas en alcanzar concentraciones útiles y otro tanto en eliminarse. Solo se usa en dolor crónico estable y en pacientes ya expuestos a opioides.' },
    { id: 'op-t17', s: 'uso', f: '¿Qué adyuvantes se usan según el tipo de dolor?', b: ['Neuropático: gabapentina, pregabalina, duloxetina, amitriptilina', 'Óseo metastásico: AINE, esteroide, bifosfonatos, radioterapia', 'Compresión nerviosa o medular: esteroide', 'Cólico y espasmo: antiespasmódicos'] },
    { id: 'op-t18', s: 'uso', f: '¿Para qué más sirve la morfina en cuidados paliativos?', b: 'Para la disnea, en dosis menores que las analgésicas. También reduce la sensación de ahogo en insuficiencia cardiaca avanzada.' },
    { id: 'op-t19', s: 'uso', f: '¿Qué pacientes tienen más riesgo de depresión respiratoria por opioides?', b: ['Apnea obstructiva del sueño y obesidad', 'EPOC', 'Uso concomitante de benzodiacepinas o alcohol', 'Ancianos y pacientes no expuestos previamente', 'Falla renal o hepática'] },
    { id: 'op-t20', s: 'uso', f: '¿Qué se le indica a todo paciente que inicia un opioide?', b: 'Un laxante profiláctico (estimulante u osmótico), porque al estreñimiento no hay tolerancia; además antiemético los primeros días si hay náusea.' },
    { id: 'op-t21', s: 'intoxicacion', f: '¿Cuál es la tríada de la intoxicación por opioides?', b: ['Depresión respiratoria', 'Miosis puntiforme', 'Depresión del estado de alerta'] },
    { id: 'op-t22', s: 'intoxicacion', f: '¿Cuál es la prioridad en la intoxicación por opioides?', b: 'La vía aérea y la ventilación: lo que mata es la hipoxia. La naloxona se administra en paralelo, titulada hasta lograr ventilación adecuada.' },
    { id: 'op-t23', s: 'intoxicacion', f: '¿Cuál es el problema cinético de la naloxona?', b: 'Su vida media (30 a 90 minutos) es más corta que la de casi todos los opioides: el paciente puede volver a deprimirse. Requiere vigilancia prolongada o infusión continua.' },
    { id: 'op-t24', s: 'intoxicacion', f: '¿Qué pasa si se da demasiada naloxona a un dependiente?', b: 'Se precipita una abstinencia brusca con agitación, dolor, vómito, hipertensión y riesgo de edema pulmonar. Por eso se titula a dosis pequeñas.' },
    { id: 'op-t25', s: 'intoxicacion', f: '¿Cuándo puede faltar la miosis en una intoxicación por opioides?', b: 'Con meperidina o tramadol, con coingesta de anticolinérgicos o simpaticomiméticos, y en la hipoxia grave.' },
    { id: 'op-t26', s: 'intoxicacion', f: '¿Para qué sirve la naltrexona?', b: 'Para el tratamiento de la dependencia de opioides y de alcohol, oral o inyectable mensual. Requiere 7 a 10 días libre de opioides para no precipitar abstinencia.' },
    { id: 'op-t27', s: 'intoxicacion', f: '¿Cómo se trata el estreñimiento refractario por opioides?', b: 'Con metilnaltrexona o naloxegol, antagonistas periféricos que no cruzan la barrera hematoencefálica y no quitan la analgesia.' },
    { id: 'op-t28', s: 'intoxicacion', f: '¿Cómo se ve la abstinencia de opioides?', b: 'Midriasis, lagrimeo, rinorrea, bostezos, piloerección, sudoración, dolor muscular y abdominal, náusea, vómito, diarrea, insomnio y ansiedad intensa.' },
    { id: 'op-t29', s: 'intoxicacion', f: '¿Es mortal la abstinencia de opioides?', b: 'En el adulto no, a diferencia de la del alcohol o las benzodiacepinas, aunque es muy desagradable. En el recién nacido sí puede ser grave.' },
    { id: 'op-t30', s: 'intoxicacion', f: '¿Cuál es el tratamiento de la abstinencia de opioides?', b: 'Sustitución con metadona o buprenorfina, que además reducen la mortalidad a largo plazo; sintomático con clonidina o lofexidina, loperamida, antieméticos y analgésicos no opioides.' },
    { id: 'op-t31', s: 'intoxicacion', f: '¿Cómo se maneja el síndrome de abstinencia neonatal?', b: 'Evaluación con escala de Finnegan, medidas de soporte (contacto piel a piel, ambiente tranquilo, alimentación frecuente) y morfina oral o metadona si la puntuación es alta.' },
    { id: 'op-t32', s: 'intoxicacion', f: '¿Qué es la hiperalgesia inducida por opioides?', b: 'Un aumento paradójico de la sensibilidad al dolor con el uso prolongado o dosis altas: subir la dosis empeora el cuadro. Se maneja reduciendo, rotando o agregando ketamina.' }
  ],

  quiz: [
    { id: 'op-q1', q: 'La tríada clásica de la intoxicación por opioides es:', o: ['Midriasis, taquicardia y agitación', 'Depresión respiratoria, miosis y depresión del alerta', 'Hipertermia, rigidez y CPK elevada', 'Clonus, diarrea y diaforesis'], r: 1, exp: 'La midriasis corresponde a la abstinencia; la rigidez con CPK alta, al síndrome neuroléptico maligno.' },
    { id: 'op-q2', q: 'Tras administrar naloxona a un paciente intoxicado por metadona, lo más importante es:', o: ['Dar el alta al recuperar el alerta', 'Vigilancia prolongada o infusión, porque la naloxona dura menos que el opioide', 'Administrar flumazenil', 'Iniciar naltrexona oral'], r: 1, exp: 'La metadona tiene vida media muy larga: la resedación tras la naloxona es la regla si no se vigila.' },
    { id: 'op-q3', q: 'Paciente con falla renal avanzada que requiere opioide potente. La mejor opción es:', o: ['Morfina', 'Meperidina', 'Fentanilo', 'Codeína'], r: 2, exp: 'El fentanilo no tiene metabolitos activos de eliminación renal; morfina, codeína y meperidina los acumulan.' },
    { id: 'op-q4', q: 'El metabolito convulsivante de la meperidina es:', o: ['Normeperidina', 'Morfina-6-glucurónido', 'NAPQI', 'Noroxicodona'], r: 0, exp: 'Se acumula en falla renal y con dosis repetidas; además la meperidina con IMAO produce una reacción potencialmente letal.' },
    { id: 'op-q5', q: 'El efecto adverso al que NO se desarrolla tolerancia es:', o: ['Náusea', 'Sedación', 'Estreñimiento', 'Depresión respiratoria'], r: 2, exp: 'Por eso el laxante se prescribe de forma profiláctica y permanente junto con el opioide.' },
    { id: 'op-q6', q: 'Paciente con dolor oncológico que usa 60 mg de morfina al día de liberación prolongada. La dosis de rescate adecuada es:', o: ['5 a 10 mg de liberación inmediata', '30 mg de liberación prolongada', '60 mg de liberación inmediata', 'No se indican rescates'], r: 0, exp: 'El rescate es el 10 a 15 % de la dosis diaria total, en presentación de liberación inmediata.' },
    { id: 'op-q7', q: 'Al rotar de un opioide a otro, la dosis equianalgésica calculada se:', o: ['Duplica', 'Mantiene igual', 'Reduce 25 a 50 %', 'Reduce 90 %'], r: 2, exp: 'Por tolerancia cruzada incompleta; con metadona la reducción debe ser aún mayor y la titulación, más lenta.' },
    { id: 'op-q8', q: 'Paciente que toma sertralina y recibe tramadol para lumbalgia. El riesgo principal es:', o: ['Síndrome serotoninérgico y convulsiones', 'Síndrome neuroléptico maligno', 'Hipertermia maligna', 'Hepatotoxicidad'], r: 0, exp: 'El tramadol inhibe la recaptación de serotonina y baja el umbral convulsivo: una pareja muy preguntada.' },
    { id: 'op-q9', q: 'La buprenorfina puede precipitar abstinencia porque:', o: ['Es un antagonista puro', 'Es agonista parcial con alta afinidad por μ y desplaza al agonista puro', 'Inhibe el CYP3A4', 'Es un agonista κ'], r: 1, exp: 'Su alta afinidad y su actividad intrínseca parcial reducen el efecto neto en un paciente que ya tenía un agonista puro.' },
    { id: 'op-q10', q: 'El parche de fentanilo está indicado en:', o: ['Dolor agudo posoperatorio', 'Dolor crónico estable en paciente ya expuesto a opioides', 'Titulación inicial de un paciente sin opioides', 'Cólico renal'], r: 1, exp: 'Tarda 12 a 24 horas en actuar y no permite ajustes rápidos: usarlo en dolor agudo o en pacientes vírgenes es peligroso.' },
    { id: 'op-q11', q: 'La abstinencia de opioides se diferencia de la intoxicación porque hay:', o: ['Miosis', 'Midriasis, diarrea y piloerección', 'Bradipnea', 'Hipotermia'], r: 1, exp: 'Es un cuadro hiperadrenérgico y colinérgico: muy desagradable, pero no mortal en el adulto.' },
    { id: 'op-q12', q: 'El fármaco útil para el estreñimiento por opioides sin perder analgesia es:', o: ['Naloxona intravenosa', 'Metilnaltrexona', 'Naltrexona oral', 'Nalbufina'], r: 1, exp: 'No cruza la barrera hematoencefálica, por lo que bloquea solo los receptores μ intestinales.' },
    { id: 'op-q13', q: 'El efecto adverso cardiológico característico de la metadona es:', o: ['Prolongación del QT', 'Bradicardia extrema', 'Fibrilación auricular', 'Hipertensión'], r: 0, exp: 'Obliga a electrocardiograma basal y de seguimiento, sobre todo con dosis altas u otros fármacos que alargan el QT.' },
    { id: 'op-q14', q: 'La codeína no debe usarse en madres lactantes porque:', o: ['Reduce la producción de leche', 'En metabolizadoras ultrarrápidas del CYP2D6 genera morfina excesiva en la leche', 'Causa ictericia neonatal', 'Produce malformaciones'], r: 1, exp: 'Se han descrito muertes de lactantes por depresión respiratoria; se prefieren paracetamol o ibuprofeno.' },
    { id: 'op-q15', q: 'Un paciente con dosis crecientes de opioide refiere más dolor y dolor difuso al tacto. Lo más probable es:', o: ['Progresión tumoral exclusivamente', 'Hiperalgesia inducida por opioides', 'Síndrome serotoninérgico', 'Abstinencia'], r: 1, exp: 'Subir la dosis la empeora: hay que reducir, rotar de opioide o agregar ketamina y adyuvantes.' }
  ],

  casosBanco: ['snc12'],
  casos: [
    { id: 'op-c1', caso: 'Hombre de 28 años es encontrado inconsciente. FR 6 por minuto, pupilas puntiformes, saturación de 78 %, marcas de venopunción en el antebrazo. Glucosa normal.',
      q: '¿Cuál es el manejo inicial?', o: ['Intubación inmediata antes de cualquier otra medida', 'Ventilación con bolsa-mascarilla y naloxona titulada, con vigilancia prolongada', 'Flumazenil', 'Carbón activado'], r: 1,
      exp: 'La causa de muerte es la hipoxia, de modo que la prioridad es oxigenar y ventilar mientras se administra naloxona en dosis pequeñas y repetidas, titulada hasta lograr una ventilación adecuada (no hasta el despertar completo, que precipitaría abstinencia). Como la naloxona dura 30 a 90 minutos y el opioide suele durar más, el paciente requiere vigilancia prolongada o infusión. La intubación se reserva si no responde o no se puede proteger la vía aérea.',
      perla: 'Al alta conviene entregar naloxona intranasal y ofrecer tratamiento con buprenorfina o metadona, que reducen la mortalidad.', ref: 'Katzung, cap. 31' },
    { id: 'op-c2', caso: 'Mujer de 64 años con cáncer de mama metastásico a hueso toma 30 mg de morfina de liberación prolongada cada 12 horas. Refiere buen control basal, pero usa 4 rescates al día por dolor al movilizarse.',
      q: '¿Cuál es el ajuste adecuado?', o: ['Mantener igual y agregar un AINE solamente', 'Sumar los rescates y subir la basal 25 a 50 %, recalcular el rescate y dar rescate antes de la movilización', 'Cambiar a parche de fentanilo sin ajustar dosis', 'Suspender la morfina por riesgo de adicción'], r: 1,
      exp: 'Tres o más rescates al día indican que la basal es insuficiente: se suma lo consumido en 24 horas, se incrementa la dosis de liberación prolongada y se recalcula el rescate como 10 a 15 % de la nueva dosis total. El dolor incidental por movilización se previene administrando el rescate 20 a 30 minutos antes de la actividad. En metástasis óseas se añaden AINE o esteroide, bifosfonatos o denosumab y se valora radioterapia.',
      perla: 'Nunca falta revisar el laxante: el estreñimiento no desarrolla tolerancia.', ref: 'GPC dolor por cáncer CENETEC' },
    { id: 'op-c3', caso: 'Paciente de 72 años con enfermedad renal crónica estadio 4 recibe morfina por dolor posoperatorio. Al tercer día presenta somnolencia profunda, mioclonías y confusión, sin dolor.',
      q: '¿Qué ocurrió y qué haces?', o: ['Sobredosis simple; solo suspender', 'Acumulación de morfina-6-glucurónido; rotar a fentanilo o hidromorfona y ajustar dosis', 'Delirium por hospitalización, sin relación con el fármaco', 'Síndrome serotoninérgico'], r: 1,
      exp: 'La morfina se glucuronida y sus metabolitos, en especial la morfina-6-glucurónido, son activos y de eliminación renal: en la falla renal se acumulan y producen sedación, mioclonías, hiperalgesia y depresión respiratoria tardía. Lo adecuado es suspender la morfina, dar soporte y rotar a un opioide sin metabolitos activos renales como el fentanilo, con dosis reducida por la tolerancia cruzada incompleta.',
      perla: 'La meperidina es aún peor en este escenario: la normeperidina es convulsivante.', ref: 'Goodman & Gilman, cap. 20' },
    { id: 'op-c4', caso: 'Hombre de 35 años en programa de metadona acude a urgencias por fractura de tibia con dolor intenso. El médico duda en darle opioides por su antecedente de adicción.',
      q: '¿Cuál es la conducta correcta?', o: ['No dar opioides: solo paracetamol', 'Mantener su metadona y agregar analgesia opioide a dosis plena para el dolor agudo, con vigilancia', 'Suspender la metadona y dar morfina', 'Dar nalbufina'], r: 1,
      exp: 'La metadona del programa cubre la dependencia, no la analgesia del dolor agudo: el paciente tiene tolerancia y suele requerir dosis mayores, no menores. Se mantiene la dosis sustitutiva y se añade un agonista puro titulado, con analgesia multimodal (paracetamol, AINE si no hay contraindicación, bloqueos) y vigilancia. Negar analgesia es un error frecuente y la nalbufina, agonista-antagonista, precipitaría abstinencia.',
      perla: 'Lo mismo aplica con buprenorfina: se consulta al equipo de adicciones, pero el dolor agudo se trata.', ref: 'Katzung, cap. 31' },
    { id: 'op-c5', caso: 'Mujer de 48 años con depresión en tratamiento con fluoxetina recibe tramadol por lumbalgia y, a las 24 horas, presenta agitación, temblor, diaforesis, clonus en tobillos y una crisis convulsiva tónico-clónica.',
      q: '¿Cuál es la explicación?', o: ['Epilepsia de novo', 'Síndrome serotoninérgico y descenso del umbral convulsivo por tramadol asociado al ISRS', 'Intoxicación por fluoxetina aislada', 'Síndrome neuroléptico maligno'], r: 1,
      exp: 'El tramadol es un opioide débil que además inhibe la recaptación de serotonina y noradrenalina: con un ISRS se suma el efecto serotoninérgico (clonus, hiperreflexia, diaforesis, agitación) y, de forma independiente, baja el umbral convulsivo. El manejo es suspender el tramadol, dar benzodiacepinas, soporte y ciproheptadina si el cuadro serotoninérgico es grave. Para el dolor se eligen paracetamol, AINE o un opioide sin efecto serotoninérgico.',
      perla: 'El riesgo convulsivo del tramadol es mayor con dosis altas, en epilépticos y con bupropión o antipsicóticos.', ref: 'Goodman & Gilman, cap. 20' },
    { id: 'op-c6', caso: 'Recién nacido de 38 semanas, hijo de madre con consumo de heroína durante el embarazo. A las 36 horas presenta irritabilidad, llanto agudo, temblor, hipertonía, estornudos, vómito y dificultad para alimentarse.',
      q: '¿Cuál es el diagnóstico y el manejo?', o: ['Sepsis neonatal; antibiótico empírico únicamente', 'Síndrome de abstinencia neonatal; escala de Finnegan, medidas de soporte y morfina oral si la puntuación es alta', 'Encefalopatía hipóxico-isquémica; hipotermia terapéutica', 'Hipoglucemia; glucosa intravenosa'], r: 1,
      exp: 'El síndrome de abstinencia neonatal aparece en las primeras 24 a 72 horas con opioides de acción corta (más tarde con metadona) y afecta al sistema nervioso central, al aparato digestivo y al autonómico. Se cuantifica con escalas como Finnegan y el tratamiento empieza por medidas no farmacológicas (ambiente tranquilo, contacto piel a piel, alimentación frecuente, contención); si la puntuación persiste alta, se usa morfina oral o metadona con descenso gradual. A diferencia del adulto, aquí la abstinencia puede ser grave y causar convulsiones.',
      perla: 'Siempre hay que descartar sepsis e hipoglucemia, que pueden simular el cuadro, y apoyar a la madre en su tratamiento.', ref: 'Katzung, cap. 31' }
  ]
};
