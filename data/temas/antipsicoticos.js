/* Tema: Antipsicóticos y litio.
   Fuentes: Katzung, 16.ª ed., cap. 29; Goodman & Gilman, 14.ª ed., cap. 16; GPC esquizofrenia y trastorno bipolar CENETEC. */
window.TEMAS = window.TEMAS || {};
window.TEMAS.antipsicoticos = {
  id: 'antipsicoticos', modulo: 'm3', nombre: 'Antipsicóticos y litio', color: '#9c36b5',
  intro: 'Todos los antipsicóticos bloquean el receptor D2; lo que cambia es cuánto y qué más bloquean. De ahí salen las dos grandes familias de efectos adversos que el examen pregunta sin falta: los extrapiramidales de los típicos y el síndrome metabólico de los atípicos. Súmale la clozapina con su agranulocitosis, el síndrome neuroléptico maligno y la ventana estrecha del litio.',
  mapa: { centro: 'Antipsicóticos', sub: 'Todos bloquean D2; difieren en lo demás', ramas: [
    { t: 'Típicos', s: 'más extrapiramidalismo', c: '#e8590c', hijos: ['**Alta potencia**: haloperidol, flufenazina → extrapiramidales', '**Baja potencia**: clorpromazina, tioridazina → sedación y anticolinérgicos', 'Hiperprolactinemia por bloqueo tuberoinfundibular', 'Buenos para síntomas positivos, malos para los negativos'] },
    { t: 'Atípicos', s: 'más síndrome metabólico', c: '#7048e8', hijos: ['Bloquean D2 y **5-HT2A**', '**Olanzapina y clozapina**: las que más engordan', '**Risperidona**: la más prolactina y extrapiramidal', '**Aripiprazol y ziprasidona**: las más neutras en peso'] },
    { t: 'Clozapina', s: 'la más eficaz y la más vigilada', c: '#e03131', hijos: ['Para esquizofrenia **resistente** y riesgo suicida', '**Agranulocitosis**: biometría seriada obligatoria', 'Miocarditis, convulsiones, sialorrea, íleo', 'No da extrapiramidalismo ni prolactina'] },
    { t: 'Urgencias', s: 'lo que preguntan', c: '#f08c00', hijos: ['**Distonía aguda**: horas → difenhidramina o biperideno', '**Acatisia**: días → propranolol', '**Parkinsonismo**: semanas → bajar dosis o anticolinérgico', '**Disquinesia tardía**: meses o años → valbenazina', '**Neuroléptico maligno**: rigidez y CPK alta → dantroleno'] },
    { t: 'Litio y bipolar', s: 'ventana estrecha', c: '#0c8599', hijos: ['Litemia de 0.6 a 1.2 mEq/L', 'Riñón, tiroides y teratogenia (Ebstein)', 'Tiazidas, AINE e IECA suben la litemia', 'Alternativas: valproato, carbamazepina, lamotrigina, atípicos'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 29',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 16',
    'GPC Diagnóstico y tratamiento de la esquizofrenia y del trastorno bipolar, CENETEC'
  ],
  secciones: [
    { id: 'tipicos', titulo: 'Típicos y atípicos: qué bloquea cada uno',
      esencial: 'La eficacia antipsicótica exige bloquear al menos el 60 a 70 % de los receptores D2 en la vía mesolímbica. El problema es que el fármaco no distingue vías: bloquearlos en la nigroestriatal da extrapiramidalismo, en la tuberoinfundibular da hiperprolactinemia y en la mesocortical empeora los síntomas negativos.',
      bloques: [
        { fig: 'antipsicoticos', pie: 'Las cuatro vías dopaminérgicas y qué provoca bloquear D2 en cada una; abajo, el perfil de efectos adversos por fármaco.' },
        { ficha: { t: 'Antipsicóticos típicos', sub: 'Haloperidol, flufenazina, clorpromazina, tioridazina, levomepromazina', ic: 'pastilla', c: '#e8590c', org: ['cerebro'], filas: [
          ['Mecanismo', 'Antagonistas potentes del receptor **D2**'],
          ['Alta potencia', 'Haloperidol, flufenazina, trifluoperazina: **más extrapiramidalismo e hiperprolactinemia**, menos sedación'],
          ['Baja potencia', 'Clorpromazina, tioridazina: **más sedación, hipotensión y efectos anticolinérgicos**, menos extrapiramidalismo'],
          ['Cuándo usarlos', 'Esquizofrenia (síntomas positivos), manía, agitación psicótica aguda (haloperidol intramuscular), náusea y vómito intratables, hipo persistente (clorpromazina), tics y corea (haloperidol)'],
          ['Ojo', 'Mejoran poco los síntomas negativos y cognitivos; la tioridazina prolonga el QT de forma marcada']
        ] } },
        { tabla: { cab: ['Atípico', 'Lo que lo distingue', 'Efecto adverso dominante'], filas: [
          ['Risperidona', 'El más "típico" de los atípicos; existe en depósito', '**Hiperprolactinemia** (galactorrea, amenorrea, ginecomastia) y extrapiramidalismo a dosis altas'],
          ['Olanzapina', 'Muy eficaz y sedante; útil en agitación aguda', '**Aumento de peso, diabetes y dislipidemia**: la peor junto con clozapina'],
          ['Quetiapina', 'Muy sedante; se usa en bipolar y en el Parkinson con psicosis', 'Sedación, hipotensión ortostática, aumento de peso moderado'],
          ['Aripiprazol', 'Agonista **parcial** D2 ("estabilizador dopaminérgico")', 'Poco peso y poca prolactina; **acatisia** e insomnio'],
          ['Ziprasidona', 'Neutro en peso', '**Prolonga el QT**: exige electrocardiograma'],
          ['Clozapina', 'La más eficaz en esquizofrenia resistente', '**Agranulocitosis**, miocarditis, convulsiones, sialorrea, íleo'],
          ['Paliperidona y lurasidona', 'Metabolito de risperidona; lurasidona neutra en peso', 'Paliperidona: prolactina. Lurasidona: acatisia, se toma con alimentos']
        ] } },
        { mnemo: 'Las **cuatro vías dopaminérgicas**: **mesolímbica** (bloquearla cura los síntomas positivos), **mesocortical** (bloquearla empeora los negativos y cognitivos), **nigroestriatal** (bloquearla da extrapiramidalismo) y **tuberoinfundibular** (bloquearla sube la prolactina). Una sola llave abre cuatro puertas.' },
        { ojo: 'Los antipsicóticos tienen una **advertencia de mortalidad en demencia**: en ancianos con demencia y síntomas conductuales aumentan la mortalidad por eventos cardiovasculares e infecciones. Se usan solo si hay riesgo para el paciente o para otros, en la dosis mínima y por el menor tiempo posible.' },
        { p: '**Qué vigilar al inicio y en el seguimiento.** Peso, cintura, presión arterial, glucosa y perfil de lípidos al inicio, a los 3 meses y luego cada año; electrocardiograma si el fármaco prolonga el QT (ziprasidona, tioridazina, haloperidol intravenoso) o hay factores de riesgo; prolactina si aparecen galactorrea, amenorrea o disfunción sexual; biometría hemática según el protocolo si es clozapina.' }
      ] },
    { id: 'extrapiramidales', titulo: 'Extrapiramidalismo y síndrome neuroléptico maligno',
      esencial: 'El tiempo de aparición es lo que da el diagnóstico: horas, distonía aguda; días, acatisia; semanas, parkinsonismo; meses o años, disquinesia tardía. Y el que mata es el síndrome neuroléptico maligno: fiebre, rigidez en tubo de plomo, alteración del estado de alerta y CPK muy elevada.',
      bloques: [
        { flujo: [
          { e: 'Horas', t: 'Distonía aguda', d: 'Tortícolis, trismo, crisis oculogira, opistótonos. Tratamiento: difenhidramina o biperideno intramuscular. Más frecuente en hombres jóvenes.', c: '#e03131' },
          { e: 'Días', t: 'Acatisia', d: 'Inquietud motora insoportable, no puede estar sentado. Se confunde con agitación psicótica y se empeora al subir la dosis. Tratamiento: propranolol; alternativa, benzodiacepina.', c: '#f76707' },
          { e: 'Semanas', t: 'Parkinsonismo', d: 'Bradicinesia, rigidez, temblor, facies inexpresiva. Tratamiento: bajar dosis, cambiar a atípico o agregar anticolinérgico (nunca levodopa).', c: '#f59f00' },
          { e: 'Meses o años', t: 'Disquinesia tardía', d: 'Movimientos coreoatetósicos orofaciales, chupeteo, protrusión lingual. Suele ser irreversible. Tratamiento: suspender o cambiar a clozapina; valbenazina o tetrabenazina.', c: '#9c36b5' }
        ] },
        { ojo: 'En el **parkinsonismo inducido por antipsicóticos no se da levodopa**: empeoraría la psicosis. Y en la **disquinesia tardía no se dan anticolinérgicos**: la agravan, al contrario de lo que ocurre en la distonía y el parkinsonismo. Son dos trampas frecuentes del examen.' },
        { ficha: { t: 'Síndrome neuroléptico maligno', sub: 'Mortal si no se reconoce', ic: 'alerta', c: '#e03131', org: ['cerebro', 'rinon'], filas: [
          ['Cuatro datos', '**Fiebre alta**, **rigidez en tubo de plomo**, **alteración del estado de alerta** e **inestabilidad autonómica** (taquicardia, presión fluctuante, diaforesis)'],
          ['Laboratorio', '**CPK muy elevada**, leucocitosis, mioglobinuria, lesión renal aguda; acidosis metabólica'],
          ['Cuándo', 'Días a semanas tras iniciar o subir la dosis; también al **suspender bruscamente la levodopa**'],
          ['Tratamiento', 'Suspender el antipsicótico, enfriar, hidratar abundantemente, **dantroleno** (relajante del músculo esquelético) y **bromocriptina** o amantadina; benzodiacepinas si hay agitación. Vigilar rabdomiólisis'],
          ['Ojo', 'Los reflejos están **disminuidos** (a diferencia del síndrome serotoninérgico, donde hay clonus e hiperreflexia)']
        ] } },
        { tabla: { cab: ['', 'Neuroléptico maligno', 'Serotoninérgico', 'Hipertermia maligna'], filas: [
          ['Desencadenante', 'Antipsicótico o retiro de levodopa', 'ISRS, tramadol, IMAO, linezolid', 'Halogenados o succinilcolina'],
          ['Tiempo', 'Días a semanas', 'Horas', 'Minutos, en quirófano'],
          ['Tono', 'Rigidez en tubo de plomo, reflejos disminuidos', 'Clonus e hiperreflexia, predominio en piernas', 'Rigidez generalizada, espasmo de masetero'],
          ['Pupilas y tubo digestivo', 'Normales, sin diarrea', 'Midriasis y diarrea', 'Normales'],
          ['Tratamiento', 'Dantroleno y bromocriptina', 'Ciproheptadina y benzodiacepinas', 'Dantroleno']
        ] } },
        { ul: [
          'La **clozapina** es el antipsicótico con menor riesgo de extrapiramidalismo y de disquinesia tardía: por eso es la opción cuando la disquinesia tardía ya apareció.',
          'La **acatisia** es la causa más subestimada de abandono del tratamiento y se asocia a riesgo suicida; conviene preguntarla de forma dirigida.',
          'Los antipsicóticos de **depósito** (risperidona, paliperidona, haloperidol decanoato, aripiprazol) mejoran la adherencia, que es la principal causa de recaída.'
        ] }
      ] },
    { id: 'clozapina', titulo: 'Clozapina y la esquizofrenia resistente',
      esencial: 'Clozapina es la única con eficacia demostrada en esquizofrenia resistente (falla de dos antipsicóticos en dosis y tiempo adecuados) y la única que reduce el riesgo suicida. Su precio es la vigilancia: agranulocitosis, miocarditis, convulsiones, íleo y sialorrea.',
      bloques: [
        { ficha: { t: 'Clozapina', sub: 'La más eficaz, la más vigilada', ic: 'alerta', c: '#e03131', org: ['corazon', 'cerebro'], filas: [
          ['Cuándo se usa', '**Esquizofrenia resistente** (falla de dos antipsicóticos a dosis y tiempo adecuados), **riesgo suicida persistente**, disquinesia tardía grave, psicosis en enfermedad de Parkinson'],
          ['Efectos adversos graves', '**Agranulocitosis** (cerca del 1 %), **miocarditis** en las primeras semanas, **convulsiones** dosis-dependientes, **íleo paralítico** (puede ser mortal), miocardiopatía'],
          ['Efectos adversos frecuentes', '**Sialorrea** (paradójica y muy característica), sedación, aumento de peso y síndrome metabólico, taquicardia, estreñimiento, hipotensión ortostática'],
          ['Vigilancia', 'Biometría hemática **semanal** los primeros 6 meses, luego cada 2 semanas y después mensual. Suspender si los neutrófilos caen por debajo del umbral'],
          ['Ventajas', 'Casi no produce extrapiramidalismo, disquinesia tardía ni hiperprolactinemia']
        ] } },
        { ojo: 'Ante un paciente con clozapina y **fiebre o dolor de garganta**, lo primero es una **biometría hemática urgente**: hay que descartar agranulocitosis. Si además hay dolor torácico, disnea o taquicardia en las primeras 8 semanas, se busca **miocarditis** con troponina, proteína C reactiva y ecocardiograma.' },
        { flujo: [
          { e: 'Paso 1', t: 'Primer antipsicótico', d: 'Un atípico (o un típico) en dosis adecuada durante 4 a 6 semanas, elegido según el perfil de efectos adversos y la comorbilidad del paciente.', c: '#2f9e44' },
          { e: 'Paso 2', t: 'Revisar antes de cambiar', d: 'Si no responde: verificar adherencia (plantearse un depósito), dosis suficiente, consumo de sustancias y que el diagnóstico sea correcto.', c: '#0c8599' },
          { e: 'Paso 3', t: 'Segundo antipsicótico', d: 'Cambiar a otro de clase distinta, otras 4 a 6 semanas en dosis adecuada.', c: '#f59f00' },
          { e: 'Paso 4', t: 'Clozapina', d: 'Tras dos fallas se cumple criterio de resistencia: clozapina con titulación lenta y biometría seriada. No se debe retrasar.', c: '#e03131' }
        ] },
        { ul: [
          'En la **agitación psicótica aguda** la combinación clásica es haloperidol más una benzodiacepina, a menudo con un anticolinérgico para prevenir la distonía; la olanzapina intramuscular es alternativa, pero no se mezcla en la misma inyección con benzodiacepina.',
          'El **tabaquismo induce el CYP1A2** y baja las concentraciones de clozapina y olanzapina: si el paciente deja de fumar durante un internamiento, sus niveles suben y puede intoxicarse.',
          'La **psicosis en la enfermedad de Parkinson** se trata con quetiapina, clozapina o pimavanserina: los demás antipsicóticos empeoran el parkinsonismo.'
        ] }
      ] },
    { id: 'litio', titulo: 'Litio y estabilizadores del ánimo',
      esencial: 'El litio tiene ventana terapéutica estrecha (0.6 a 1.2 mEq/L), es el único que reduce el suicidio en bipolar y se elimina solo por riñón: todo lo que baje el filtrado o retenga sodio sube la litemia. Vigila riñón y tiroides, y recuerda la anomalía de Ebstein en el embarazo.',
      bloques: [
        { ficha: { t: 'Litio', sub: 'Trastorno bipolar: manía y mantenimiento', ic: 'pastilla', c: '#0c8599', org: ['rinon', 'cerebro'], filas: [
          ['Mecanismo', 'No del todo claro: inhibe la inositol monofosfatasa y la GSK-3β, modulando la señalización intracelular'],
          ['Cuándo usarlo', 'Manía aguda y **mantenimiento** del trastorno bipolar; potenciación en depresión resistente. Es el único que **reduce el riesgo suicida**'],
          ['Ventana', '**0.6 a 1.2 mEq/L**. Se mide 12 horas después de la dosis, a los 5 días de cualquier cambio'],
          ['Efectos crónicos', '**Diabetes insípida nefrogénica** (poliuria y polidipsia), **hipotiroidismo** y bocio, hiperparatiroidismo, temblor fino, aumento de peso, acné, leucocitosis benigna, cambios en el electrocardiograma'],
          ['Intoxicación', 'Temblor grueso, ataxia, confusión, vómito, diarrea, convulsiones y arritmias. Tratamiento: suspender, hidratar con salina y **hemodiálisis** si es grave'],
          ['Embarazo', '**Anomalía de Ebstein** por exposición en el primer trimestre']
        ] } },
        { tabla: { cab: ['Sube la litemia', 'Por qué'], filas: [
          ['Tiazidas', 'Aumentan la reabsorción proximal de litio junto con el sodio'],
          ['AINE, excepto aspirina y sulindaco', 'Reducen las prostaglandinas y el flujo renal'],
          ['IECA y ARA II', 'Bajan el filtrado glomerular'],
          ['Deshidratación, dieta sin sal, vómito o diarrea', 'El riñón retiene sodio y con él litio'],
          ['Metronidazol', 'Reduce la depuración renal']
        ] } },
        { mnemo: 'Lo que el litio **obliga a vigilar de por vida**: **riñón** (creatinina y depuración), **tiroides** (TSH) y **litemia**. Y antes de iniciarlo: función renal, TSH, calcio, electrocardiograma en mayores de 40 años y prueba de embarazo.' },
        { tabla: { cab: ['Estabilizador', 'Dónde brilla', 'Efectos adversos y vigilancia'], filas: [
          ['Litio', 'Manía clásica, mantenimiento, prevención del suicidio', 'Riñón, tiroides, temblor; litemia, creatinina y TSH'],
          ['Valproato', 'Manía con irritabilidad, ciclos rápidos, comorbilidad con epilepsia', 'Hepatotoxicidad, pancreatitis, trombocitopenia, aumento de peso, alopecia; **teratógeno** (defectos del tubo neural): se evita en mujeres en edad fértil sin anticoncepción'],
          ['Carbamazepina', 'Manía, alternativa al litio', 'Hiponatremia, agranulocitosis, SIADH, Stevens-Johnson (HLA-B*1502); **inductor enzimático**'],
          ['Lamotrigina', '**Depresión bipolar** y prevención de episodios depresivos', 'Exantema y **Stevens-Johnson**: obliga a titulación muy lenta. Poco útil en manía aguda'],
          ['Atípicos: quetiapina, olanzapina, aripiprazol, risperidona', 'Manía aguda y mantenimiento; quetiapina también en depresión bipolar', 'Síndrome metabólico, sedación']
        ] } },
        { ojo: 'En la **depresión bipolar no se da un antidepresivo solo**: el riesgo es el viraje maníaco. Se usa quetiapina, lamotrigina, litio o la combinación olanzapina-fluoxetina, y si se agrega un antidepresivo, siempre con un estabilizador de base.' }
      ] }
  ],

  tarjetas: [
    { id: 'ap-t1', s: 'tipicos', f: '¿Qué receptor bloquean todos los antipsicóticos y cuánto hace falta?', b: 'El receptor D2. Se requiere bloquear el 60 a 70 % de los receptores D2 mesolímbicos para el efecto antipsicótico; por arriba del 80 % aparece extrapiramidalismo.' },
    { id: 'ap-t2', s: 'tipicos', f: 'Las cuatro vías dopaminérgicas y qué ocurre al bloquearlas', b: ['Mesolímbica: mejoran los síntomas positivos', 'Mesocortical: empeoran los negativos y cognitivos', 'Nigroestriatal: extrapiramidalismo', 'Tuberoinfundibular: hiperprolactinemia'] },
    { id: 'ap-t3', s: 'tipicos', f: '¿Qué diferencia a los típicos de alta y baja potencia?', b: 'Alta potencia (haloperidol, flufenazina): más extrapiramidalismo e hiperprolactinemia, menos sedación. Baja potencia (clorpromazina, tioridazina): más sedación, hipotensión y efectos anticolinérgicos.' },
    { id: 'ap-t4', s: 'tipicos', f: '¿Qué añaden los atípicos al bloqueo D2?', b: 'Antagonismo 5-HT2A, que reduce el extrapiramidalismo y mejora algo los síntomas negativos. El precio es el síndrome metabólico.' },
    { id: 'ap-t5', s: 'tipicos', f: '¿Qué atípicos producen más aumento de peso y cuáles menos?', b: 'Más: olanzapina y clozapina. Intermedios: quetiapina y risperidona. Menos: aripiprazol, ziprasidona y lurasidona.' },
    { id: 'ap-t6', s: 'tipicos', f: '¿Qué atípico produce más hiperprolactinemia?', b: 'La risperidona y su metabolito paliperidona: galactorrea, amenorrea, ginecomastia y disfunción sexual.' },
    { id: 'ap-t7', s: 'tipicos', f: '¿Cuál es el mecanismo particular del aripiprazol?', b: 'Es agonista parcial de D2 ("estabilizador dopaminérgico"): poco peso y poca prolactina, pero produce acatisia e insomnio con frecuencia.' },
    { id: 'ap-t8', s: 'tipicos', f: '¿Qué antipsicóticos prolongan más el QT?', b: 'Ziprasidona, tioridazina y haloperidol intravenoso. Exigen electrocardiograma y corrección de potasio y magnesio.' },
    { id: 'ap-t9', s: 'tipicos', f: '¿Qué hay que vigilar en todo paciente con antipsicótico atípico?', b: 'Peso y cintura, presión arterial, glucosa y perfil de lípidos al inicio, a los 3 meses y luego cada año; prolactina si hay síntomas; electrocardiograma según el fármaco.' },
    { id: 'ap-t10', s: 'tipicos', f: '¿Qué advertencia tienen los antipsicóticos en la demencia?', b: 'Aumentan la mortalidad en ancianos con demencia y síntomas conductuales. Se usan solo si hay riesgo para el paciente u otros, en dosis mínima y el menor tiempo posible.' },
    { id: 'ap-t11', s: 'extrapiramidales', f: '¿Cómo se diagnostican los efectos extrapiramidales por el tiempo de aparición?', b: ['Horas: distonía aguda', 'Días: acatisia', 'Semanas: parkinsonismo', 'Meses o años: disquinesia tardía'] },
    { id: 'ap-t12', s: 'extrapiramidales', f: '¿Cuál es el tratamiento de la distonía aguda?', b: 'Difenhidramina o biperideno intramuscular o intravenoso, de efecto rápido. Se presenta con tortícolis, trismo, crisis oculogira u opistótonos, más en hombres jóvenes.' },
    { id: 'ap-t13', s: 'extrapiramidales', f: '¿Cuál es el tratamiento de la acatisia?', b: 'Propranolol; alternativas: benzodiacepina o reducir la dosis. Se confunde con agitación psicótica y subir la dosis la empeora.' },
    { id: 'ap-t14', s: 'extrapiramidales', f: '¿Por qué no se da levodopa en el parkinsonismo por antipsicóticos?', b: 'Porque empeoraría la psicosis. Se baja la dosis, se cambia a un atípico o se agrega un anticolinérgico como biperideno.' },
    { id: 'ap-t15', s: 'extrapiramidales', f: '¿Cuál es el manejo de la disquinesia tardía?', b: 'Suspender o cambiar a clozapina, y valbenazina o tetrabenazina (inhibidores de VMAT2). Los anticolinérgicos la empeoran. Suele ser irreversible.' },
    { id: 'ap-t16', s: 'extrapiramidales', f: '¿Cuáles son los cuatro datos del síndrome neuroléptico maligno?', b: ['Fiebre alta', 'Rigidez en tubo de plomo', 'Alteración del estado de alerta', 'Inestabilidad autonómica'] },
    { id: 'ap-t17', s: 'extrapiramidales', f: '¿Qué muestra el laboratorio en el síndrome neuroléptico maligno?', b: 'CPK muy elevada, leucocitosis, mioglobinuria y lesión renal aguda por rabdomiólisis; acidosis metabólica.' },
    { id: 'ap-t18', s: 'extrapiramidales', f: '¿Cuál es el tratamiento del síndrome neuroléptico maligno?', b: 'Suspender el antipsicótico, enfriamiento e hidratación abundante, dantroleno y bromocriptina o amantadina; benzodiacepinas si hay agitación.' },
    { id: 'ap-t19', s: 'extrapiramidales', f: '¿Qué otra causa, además del antipsicótico, produce síndrome neuroléptico maligno?', b: 'La suspensión brusca de levodopa o de un agonista dopaminérgico en la enfermedad de Parkinson.' },
    { id: 'ap-t20', s: 'extrapiramidales', f: '¿Cómo se distinguen el síndrome neuroléptico maligno y el serotoninérgico?', b: 'Neuroléptico maligno: días, rigidez en tubo de plomo con reflejos disminuidos, sin diarrea; dantroleno. Serotoninérgico: horas, clonus e hiperreflexia, midriasis y diarrea; ciproheptadina.' },
    { id: 'ap-t21', s: 'clozapina', f: '¿Cuándo está indicada la clozapina?', b: ['Esquizofrenia resistente: falla de dos antipsicóticos en dosis y tiempo adecuados', 'Riesgo suicida persistente', 'Disquinesia tardía grave', 'Psicosis en la enfermedad de Parkinson'] },
    { id: 'ap-t22', s: 'clozapina', f: '¿Cuáles son los efectos adversos graves de la clozapina?', b: ['Agranulocitosis, cerca del 1 %', 'Miocarditis en las primeras semanas', 'Convulsiones dosis-dependientes', 'Íleo paralítico, potencialmente mortal', 'Miocardiopatía'] },
    { id: 'ap-t23', s: 'clozapina', f: '¿Qué efecto adverso paradójico y muy característico tiene la clozapina?', b: 'La sialorrea (hipersalivación), sobre todo nocturna, pese a su perfil anticolinérgico.' },
    { id: 'ap-t24', s: 'clozapina', f: '¿Cómo se vigila a un paciente con clozapina?', b: 'Biometría hemática semanal los primeros 6 meses, luego cada 2 semanas y después mensual. Fiebre o dolor de garganta obligan a biometría urgente.' },
    { id: 'ap-t25', s: 'clozapina', f: '¿Cómo afecta el tabaquismo a la clozapina y la olanzapina?', b: 'El tabaco induce el CYP1A2 y baja sus concentraciones. Si el paciente deja de fumar, los niveles suben y puede intoxicarse.' },
    { id: 'ap-t26', s: 'clozapina', f: '¿Qué antipsicóticos se usan en la psicosis de la enfermedad de Parkinson?', b: 'Quetiapina, clozapina o pimavanserina: los demás empeoran el parkinsonismo.' },
    { id: 'ap-t27', s: 'clozapina', f: '¿Cuál es el manejo de la agitación psicótica aguda?', b: 'Haloperidol intramuscular más una benzodiacepina, a menudo con un anticolinérgico para prevenir la distonía; alternativa, olanzapina intramuscular, que no se mezcla con benzodiacepina en la misma inyección.' },
    { id: 'ap-t28', s: 'litio', f: '¿Cuál es la ventana terapéutica del litio y cómo se mide?', b: '0.6 a 1.2 mEq/L. Se mide 12 horas después de la dosis y a los 5 días de cualquier ajuste.' },
    { id: 'ap-t29', s: 'litio', f: 'Efectos adversos crónicos del litio', b: ['Diabetes insípida nefrogénica (poliuria y polidipsia)', 'Hipotiroidismo y bocio', 'Hiperparatiroidismo e hipercalcemia', 'Temblor fino', 'Aumento de peso y acné', 'Leucocitosis benigna'] },
    { id: 'ap-t30', s: 'litio', f: '¿Qué fármacos y situaciones elevan la litemia?', b: ['Tiazidas', 'AINE, excepto aspirina y sulindaco', 'IECA y ARA II', 'Deshidratación, dieta sin sal, vómito o diarrea', 'Metronidazol'] },
    { id: 'ap-t31', s: 'litio', f: '¿Cómo se trata la intoxicación por litio?', b: 'Suspender, hidratar con solución salina y hemodiálisis si la litemia es muy alta o hay compromiso neurológico o renal. No hay antídoto.' },
    { id: 'ap-t32', s: 'litio', f: '¿Qué malformación se asocia al litio en el embarazo?', b: 'La anomalía de Ebstein, por exposición en el primer trimestre.' },
    { id: 'ap-t33', s: 'litio', f: '¿Qué se prefiere en la depresión bipolar?', b: 'Quetiapina, lamotrigina o litio, o la combinación olanzapina-fluoxetina. Un antidepresivo solo puede provocar viraje maníaco.' },
    { id: 'ap-t34', s: 'litio', f: '¿Por qué el valproato se evita en mujeres en edad fértil?', b: 'Porque es el estabilizador más teratógeno: defectos del tubo neural y menor coeficiente intelectual. Exige anticoncepción eficaz o elegir otro fármaco.' },
    { id: 'ap-t35', s: 'litio', f: '¿Qué estudios se piden antes de iniciar litio?', b: 'Función renal y depuración, TSH, calcio, biometría, prueba de embarazo y electrocardiograma en mayores de 40 años o con cardiopatía.' }
  ],

  quiz: [
    { id: 'ap-q1', q: 'El efecto antipsicótico se debe al bloqueo de receptores D2 en la vía:', o: ['Nigroestriatal', 'Mesolímbica', 'Tuberoinfundibular', 'Mesocortical'], r: 1, exp: 'La vía mesolímbica media los síntomas positivos. El bloqueo en las otras tres explica extrapiramidalismo, hiperprolactinemia y empeoramiento de los síntomas negativos.' },
    { id: 'ap-q2', q: 'Paciente que a las 6 horas de recibir haloperidol presenta tortícolis y desviación de la mirada hacia arriba. El tratamiento es:', o: ['Propranolol', 'Difenhidramina o biperideno', 'Dantroleno', 'Valbenazina'], r: 1, exp: 'Es una distonía aguda: responde rápido a anticolinérgicos o antihistamínicos parenterales.' },
    { id: 'ap-q3', q: 'Paciente con risperidona que a los 5 días no puede permanecer sentado y camina sin parar. El diagnóstico y tratamiento son:', o: ['Agitación psicótica; subir la dosis', 'Acatisia; propranolol', 'Disquinesia tardía; valbenazina', 'Parkinsonismo; levodopa'], r: 1, exp: 'La acatisia se confunde con agitación y subir la dosis la empeora. El propranolol es el tratamiento de elección.' },
    { id: 'ap-q4', q: 'Mujer de 28 años con risperidona presenta amenorrea y galactorrea. La causa es:', o: ['Bloqueo D2 en la vía tuberoinfundibular', 'Bloqueo 5-HT2A', 'Bloqueo muscarínico', 'Bloqueo H1'], r: 0, exp: 'La dopamina inhibe la prolactina; al bloquear D2 en esa vía, la prolactina sube. La risperidona es la que más lo produce.' },
    { id: 'ap-q5', q: 'Paciente con antipsicótico que presenta fiebre de 40 °C, rigidez generalizada, estupor y CPK de 12 000 U/L. El tratamiento es:', o: ['Ciproheptadina', 'Dantroleno y bromocriptina, con suspensión del fármaco', 'Biperideno', 'Flumazenil'], r: 1, exp: 'Es un síndrome neuroléptico maligno. Además de suspender el antipsicótico, se enfría, se hidrata y se vigila la rabdomiólisis.' },
    { id: 'ap-q6', q: 'Paciente con clozapina que acude por fiebre y odinofagia. Lo primero es:', o: ['Iniciar antibiótico y dar cita en una semana', 'Biometría hemática urgente para descartar agranulocitosis', 'Suspender la clozapina sin estudios', 'Solicitar radiografía de tórax únicamente'], r: 1, exp: 'La agranulocitosis es su efecto adverso más temido: fiebre o faringitis obligan a una biometría inmediata.' },
    { id: 'ap-q7', q: 'Los dos atípicos con mayor aumento de peso y riesgo metabólico son:', o: ['Aripiprazol y ziprasidona', 'Olanzapina y clozapina', 'Risperidona y paliperidona', 'Lurasidona y quetiapina'], r: 1, exp: 'Exigen vigilancia estrecha de peso, glucosa y lípidos; aripiprazol y ziprasidona son los más neutros.' },
    { id: 'ap-q8', q: 'La indicación formal de clozapina es:', o: ['Primer episodio psicótico', 'Esquizofrenia resistente a dos antipsicóticos', 'Manía aguda', 'Depresión psicótica inicial'], r: 1, exp: 'Se define por la falla de dos antipsicóticos en dosis y tiempo adecuados; no se debe retrasar, pero tampoco es primera línea.' },
    { id: 'ap-q9', q: 'Paciente con litio que inicia hidroclorotiazida. Lo esperable es:', o: ['Descenso de la litemia', 'Aumento de la litemia y riesgo de intoxicación', 'Sin cambios', 'Necesidad de duplicar la dosis de litio'], r: 1, exp: 'Las tiazidas aumentan la reabsorción proximal de litio junto con el sodio. Lo mismo ocurre con AINE e IECA.' },
    { id: 'ap-q10', q: 'La malformación asociada al litio en el primer trimestre es:', o: ['Defectos del tubo neural', 'Anomalía de Ebstein', 'Labio y paladar hendido', 'Focomelia'], r: 1, exp: 'Los defectos del tubo neural corresponden al valproato y la carbamazepina.' },
    { id: 'ap-q11', q: 'En la disquinesia tardía está contraindicado:', o: ['Cambiar a clozapina', 'Dar valbenazina', 'Agregar un anticolinérgico', 'Suspender el antipsicótico causal'], r: 2, exp: 'Los anticolinérgicos agravan la disquinesia tardía, aunque mejoren la distonía aguda y el parkinsonismo.' },
    { id: 'ap-q12', q: 'El antipsicótico de elección en un paciente con enfermedad de Parkinson y alucinaciones es:', o: ['Haloperidol', 'Risperidona', 'Quetiapina o clozapina', 'Flufenazina'], r: 2, exp: 'Son los de menor afinidad D2 estriatal; los demás empeorarían el parkinsonismo de forma significativa.' },
    { id: 'ap-q13', q: 'El antipsicótico que más prolonga el QT entre los atípicos es:', o: ['Ziprasidona', 'Olanzapina', 'Aripiprazol', 'Clozapina'], r: 0, exp: 'Requiere electrocardiograma basal y vigilancia de potasio y magnesio, sobre todo junto con otros fármacos que alargan el QT.' },
    { id: 'ap-q14', q: 'El tratamiento de elección de la depresión bipolar es:', o: ['Un ISRS en monoterapia', 'Quetiapina, lamotrigina o litio', 'Un tricíclico', 'Un IMAO'], r: 1, exp: 'Un antidepresivo sin estabilizador puede provocar viraje maníaco o acelerar los ciclos.' },
    { id: 'ap-q15', q: 'Paciente hospitalizado con clozapina que deja de fumar por la internación. El riesgo es:', o: ['Pérdida de eficacia por niveles bajos', 'Intoxicación por aumento de las concentraciones', 'Agranulocitosis inmediata', 'Prolongación del QT'], r: 1, exp: 'El tabaco induce el CYP1A2; al suspenderlo se pierde la inducción y los niveles de clozapina (y olanzapina) suben.' }
  ],

  casosBanco: ['snc8'],
  casos: [
    { id: 'ap-c1', caso: 'Hombre de 24 años con esquizofrenia inicia haloperidol. A las 8 horas acude por contractura del cuello hacia un lado, dificultad para hablar y desviación forzada de la mirada hacia arriba. Está consciente, sin fiebre ni rigidez generalizada.',
      q: '¿Cuál es el diagnóstico y el tratamiento?', o: ['Síndrome neuroléptico maligno; dantroleno', 'Distonía aguda; difenhidramina o biperideno parenteral', 'Crisis convulsiva focal; diazepam', 'Disquinesia tardía; valbenazina'], r: 1,
      exp: 'La distonía aguda aparece en las primeras horas o días, es más frecuente en hombres jóvenes y con típicos de alta potencia, y se manifiesta como tortícolis, trismo, crisis oculogira u opistótonos, con conciencia conservada y sin fiebre. Responde en minutos a difenhidramina o biperideno. Es aparatosa pero benigna; el laringoespasmo es la única forma que amenaza la vida.',
      perla: 'En pacientes jóvenes que reciben haloperidol se puede prevenir agregando un anticolinérgico profiláctico los primeros días.', ref: 'Katzung, cap. 29' },
    { id: 'ap-c2', caso: 'Mujer de 32 años con esquizofrenia que lleva 10 días con dosis crecientes de un antipsicótico típico. Llega con temperatura de 40.2 °C, rigidez generalizada "en tubo de plomo", estupor, FC 130 lpm, TA fluctuante y diaforesis profusa. CPK de 15 000 U/L y creatinina de 2.1 mg/dL.',
      q: '¿Cuál es el manejo?', o: ['Antibiótico de amplio espectro y antipirético', 'Suspender el antipsicótico, hidratación abundante, dantroleno y bromocriptina', 'Ciproheptadina', 'Aumentar la dosis del antipsicótico por la agitación'], r: 1,
      exp: 'Se trata de un síndrome neuroléptico maligno, una urgencia con mortalidad del 10 a 20 %. La rigidez muscular intensa genera rabdomiólisis, con CPK muy elevada y lesión renal aguda por mioglobinuria. El manejo es suspender el fármaco, enfriamiento, hidratación intensa para proteger el riñón, dantroleno como relajante del músculo esquelético y un agonista dopaminérgico como bromocriptina o amantadina para revertir el bloqueo.',
      perla: 'Al reintroducir un antipsicótico semanas después se elige uno de baja potencia o un atípico, con titulación lenta.', ref: 'Goodman & Gilman, cap. 16' },
    { id: 'ap-c3', caso: 'Hombre de 38 años con esquizofrenia que no ha respondido a risperidona durante 8 semanas en dosis adecuada ni a olanzapina durante otras 8 semanas, con buena adherencia verificada por niveles y por el familiar. Persisten alucinaciones auditivas de mando e ideación suicida.',
      q: '¿Cuál es el siguiente paso?', o: ['Agregar un tercer antipsicótico al esquema', 'Iniciar clozapina con titulación lenta y biometría seriada', 'Aumentar la olanzapina al doble de la dosis máxima', 'Cambiar a haloperidol de depósito'], r: 1,
      exp: 'La falla de dos antipsicóticos en dosis y tiempo adecuados, con adherencia confirmada, define esquizofrenia resistente, y la clozapina es el único fármaco con eficacia demostrada en ese escenario, además del único que reduce el riesgo suicida. Retrasarla es un error frecuente: no hay evidencia a favor de combinar antipsicóticos ni de usar dosis supramáximas.',
      perla: 'Antes de etiquetar resistencia hay que descartar falta de adherencia, consumo de sustancias y error diagnóstico.', ref: 'GPC esquizofrenia CENETEC; Katzung, cap. 29' },
    { id: 'ap-c4', caso: 'Mujer de 45 años con trastorno bipolar en tratamiento con litio, estable durante años con litemia de 0.8 mEq/L. Por hipertensión recién diagnosticada se le inicia hidroclorotiazida y, por lumbalgia, naproxeno. Dos semanas después presenta temblor grueso, vómito, diarrea, ataxia y confusión.',
      q: '¿Qué ocurrió y qué haces?', o: ['Recaída maníaca; subir el litio', 'Intoxicación por litio; suspenderlo, hidratar con salina y medir litemia, con hemodiálisis si es grave', 'Gastroenteritis viral; soporte', 'Síndrome serotoninérgico; ciproheptadina'], r: 1,
      exp: 'Tanto las tiazidas como los AINE reducen la depuración renal de litio y elevan la litemia en un paciente previamente estable. La intoxicación se manifiesta con síntomas digestivos y neurológicos: temblor grueso, ataxia, confusión y, en casos graves, convulsiones y arritmias. No hay antídoto: se suspende el fármaco, se repone volumen con solución salina y se indica hemodiálisis si la litemia es muy alta o hay compromiso neurológico o renal.',
      perla: 'Si hace falta un antihipertensivo en un paciente con litio, los calcioantagonistas son más seguros que tiazidas e IECA.', ref: 'Katzung, cap. 29' },
    { id: 'ap-c5', caso: 'Hombre de 56 años con esquizofrenia tratado con haloperidol durante 12 años. Presenta movimientos involuntarios de chupeteo, protrusión lingual y muecas faciales, que no cesan y que él apenas nota.',
      q: '¿Cuál es el diagnóstico y la conducta?', o: ['Distonía aguda; biperideno', 'Disquinesia tardía; retirar el típico, considerar clozapina y valbenazina', 'Acatisia; propranolol', 'Corea de Huntington; tetrabenazina como único tratamiento'], r: 1,
      exp: 'La disquinesia tardía aparece tras meses o años de bloqueo D2, es más frecuente con típicos de alta potencia, en ancianos y en mujeres, y con frecuencia el paciente no la percibe. Puede ser irreversible, de modo que lo esencial es la detección temprana con escalas como AIMS. El manejo es retirar o cambiar el antipsicótico (la clozapina es la de menor riesgo) y usar inhibidores de VMAT2 como valbenazina o tetrabenazina. Los anticolinérgicos la empeoran.',
      perla: 'Subir la dosis puede enmascarar transitoriamente los movimientos y agravar el cuadro a largo plazo.', ref: 'Goodman & Gilman, cap. 16' },
    { id: 'ap-c6', caso: 'Mujer de 26 años con trastorno bipolar tipo I, actualmente eutímica con valproato, acude a consulta porque desea embarazarse en los próximos meses.',
      q: '¿Cuál es la conducta más adecuada?', o: ['Mantener el valproato y agregar ácido fólico', 'Cambiar a otro estabilizador con mejor perfil en embarazo y planear con psiquiatría, con ácido fólico', 'Suspender todo tratamiento durante el embarazo', 'Cambiar a litio en el primer trimestre'], r: 1,
      exp: 'El valproato es el estabilizador más teratógeno: defectos del tubo neural, dismorfias y menor coeficiente intelectual, y el ácido fólico no elimina ese riesgo. En una mujer que planea embarazo se cambia de forma programada antes de la concepción, con opciones como lamotrigina o un atípico como quetiapina, y se suplementa folato. Suspender todo tratamiento es peligroso: la recaída en el embarazo y el puerperio es frecuente y grave. El litio tampoco es la mejor opción en el primer trimestre por la anomalía de Ebstein.',
      perla: 'El puerperio es el periodo de mayor riesgo de recaída y de psicosis puerperal: el plan debe incluirlo.', ref: 'GPC trastorno bipolar CENETEC; Katzung, cap. 29' }
  ]
};
