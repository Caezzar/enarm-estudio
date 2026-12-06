/* Tema: Antidepresivos.
   Fuentes: Katzung, 16.ª ed., cap. 30; Goodman & Gilman, 14.ª ed., cap. 18; GPC depresión CENETEC. */
window.TEMAS = window.TEMAS || {};
window.TEMAS.antidepresivos = {
  id: 'antidepresivos', modulo: 'm3', nombre: 'Antidepresivos', color: '#4c6ef5',
  intro: 'Todos funcionan parecido en eficacia, así que la elección se hace por efectos adversos y comorbilidad. El examen pregunta tres cosas: cuál elegir en cada paciente, qué efecto adverso define a cada familia y cómo se reconocen el síndrome serotoninérgico y la intoxicación por tricíclicos.',
  mapa: { centro: 'Antidepresivos', sub: 'Suben serotonina, noradrenalina o ambas', ramas: [
    { t: 'ISRS', s: 'primera línea', c: '#4c6ef5', hijos: ['**Fluoxetina**: vida media larga, inhibe CYP2D6', '**Sertralina**: la más segura en cardiopatía', '**Paroxetina**: anticolinérgica, peor retirada', '**Escitalopram y citalopram**: alargan el QT'] },
    { t: 'IRSN y atípicos', s: 'cuando el ISRS no basta', c: '#0c8599', hijos: ['**Venlafaxina y duloxetina**: dolor neuropático', '**Bupropión**: no da disfunción sexual; baja el umbral convulsivo', '**Mirtazapina**: engorda y da sueño (útil en el anciano)', '**Trazodona**: insomnio, priapismo'] },
    { t: 'Tricíclicos', s: 'eficaces y peligrosos', c: '#e8590c', hijos: ['**Amitriptilina, imipramina, nortriptilina, clomipramina**', 'Las tres C: **Convulsiones, Coma, Cardiotoxicidad**', 'Sobredosis: QRS ancho → **bicarbonato**', 'Anticolinérgicos y sedantes'] },
    { t: 'IMAO', s: 'los últimos', c: '#e03131', hijos: ['**Fenelzina, tranilcipromina, selegilina**', 'Crisis hipertensiva con **tiramina**', 'Síndrome serotoninérgico con ISRS', 'Lavado de 2 semanas (5 con fluoxetina)'] },
    { t: 'Urgencias', s: 'lo que preguntan', c: '#f08c00', hijos: ['**Serotoninérgico**: clonus, hiperreflexia → ciproheptadina', '**Viraje maníaco** en bipolar', 'Riesgo suicida en jóvenes al inicio', 'Hiponatremia por SIADH en ancianos'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 30',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 18',
    'GPC Diagnóstico y tratamiento del trastorno depresivo, CENETEC'
  ],
  secciones: [
    { id: 'isrs', titulo: 'ISRS: la primera línea',
      esencial: 'Bloquean la recaptación de serotonina. Tardan 2 a 4 semanas en mejorar el ánimo (aunque el sueño y el apetito responden antes) y el tratamiento se mantiene al menos 6 a 12 meses tras la remisión. Sus efectos adversos son náusea al inicio, disfunción sexual que persiste, hiponatremia en ancianos y riesgo de sangrado.',
      bloques: [
        { fig: 'antidepresivos', pie: 'Las familias de antidepresivos: qué neurotransmisor tocan, cuándo elegirlas y su efecto adverso característico.' },
        { ficha: { t: 'ISRS', sub: 'Fluoxetina, sertralina, paroxetina, escitalopram, citalopram, fluvoxamina', ic: 'cerebro', c: '#4c6ef5', org: ['cerebro', 'estomago'], filas: [
          ['Mecanismo', 'Inhiben el transportador de recaptación de serotonina (SERT): más serotonina en la sinapsis'],
          ['Cuándo usarlos', 'Depresión mayor (primera línea), ansiedad generalizada, trastorno de pánico, fobia social, trastorno obsesivo compulsivo (dosis altas), estrés postraumático, bulimia (fluoxetina), síndrome premenstrual'],
          ['Efectos adversos', 'Náusea y diarrea al inicio (transitorias), **disfunción sexual** (la que más hace abandonar), insomnio o somnolencia, cefalea, **hiponatremia por SIADH** en ancianos, riesgo de sangrado digestivo con AINE, aumento de peso a largo plazo'],
          ['Ojo', 'Tardan **2 a 4 semanas** en actuar sobre el ánimo. No se suspenden de golpe: síndrome de retirada con mareo, parestesias "en descarga eléctrica" e irritabilidad, salvo con fluoxetina']
        ] } },
        { tabla: { cab: ['Fármaco', 'Cuándo lo prefieres', 'Dato que preguntan'], filas: [
          ['Fluoxetina', 'Paciente con poca adherencia o apático; bulimia; niños y adolescentes (la mejor estudiada)', 'Vida media larguísima (su metabolito, días): casi no da síndrome de retirada, pero exige 5 semanas de lavado antes de un IMAO. Inhibe CYP2D6'],
          ['Sertralina', 'Cardiopatía isquémica, embarazo y lactancia, anciano', 'La más segura en el cardiópata; pocas interacciones'],
          ['Paroxetina', 'Ansiedad marcada', 'La más **anticolinérgica**, la que más engorda y la de peor síndrome de retirada. Evitar en el embarazo (malformaciones cardiacas)'],
          ['Escitalopram y citalopram', 'Pocas interacciones; buena tolerancia', '**Prolongan el QT** de forma dosis-dependiente: límite de 20 mg de citalopram al día (10 en mayores de 60 años)'],
          ['Fluvoxamina', 'Trastorno obsesivo compulsivo', 'Potente inhibidor del CYP1A2 (interacción con teofilina y clozapina)']
        ] } },
        { ojo: 'Dos advertencias que se preguntan: en **menores de 25 años** los antidepresivos aumentan la ideación suicida durante las primeras semanas, así que exigen vigilancia estrecha (no son una contraindicación); y en todo paciente deprimido hay que **descartar trastorno bipolar** antes de iniciar, porque un antidepresivo solo puede provocar un **viraje maníaco**.' },
        { p: '**Cuánto dura el tratamiento.** Un primer episodio se trata al menos 6 a 12 meses después de alcanzar la remisión; con dos o más episodios, o con episodios graves, el tratamiento se mantiene años o de forma indefinida. Retirar antes es la causa más frecuente de recaída, y la retirada se hace lenta, en semanas.' }
      ] },
    { id: 'otros', titulo: 'IRSN, atípicos y para qué sirve cada uno',
      esencial: 'Cuando el ISRS falla o hay una comorbilidad que aprovechar: venlafaxina y duloxetina si hay dolor neuropático o fibromialgia; bupropión si molesta la disfunción sexual o el paciente fuma; mirtazapina si hay insomnio y pérdida de peso; trazodona como hipnótico.',
      bloques: [
        { tabla: { cab: ['Fármaco', 'Mecanismo', 'Por qué se elige', 'Efecto adverso clave'], filas: [
          ['Venlafaxina y desvenlafaxina', 'Inhiben recaptación de serotonina y noradrenalina', 'Depresión resistente, ansiedad generalizada, dolor neuropático', '**Hipertensión** dosis-dependiente; síndrome de retirada marcado'],
          ['Duloxetina', 'Serotonina y noradrenalina', 'Depresión con **dolor neuropático diabético**, fibromialgia, incontinencia de esfuerzo', 'Náusea, hepatotoxicidad; evitar en hepatopatía y alcoholismo'],
          ['Bupropión', 'Inhibe recaptación de dopamina y noradrenalina', 'Cuando molesta la **disfunción sexual** (no la produce), paciente apático, **dejar de fumar**', '**Baja el umbral convulsivo**: contraindicado en epilepsia, bulimia y anorexia. Insomnio y ansiedad'],
          ['Mirtazapina', 'Antagonista α2, 5-HT2, 5-HT3 e H1', 'Anciano o paciente oncológico con **insomnio y pérdida de peso**', 'Somnolencia y **aumento de apetito y peso** (aquí son la razón de elegirla)'],
          ['Trazodona', 'Antagonista 5-HT2 e inhibidor débil de recaptación', 'Sobre todo como **hipnótico** en dosis bajas', 'Sedación, hipotensión ortostática, **priapismo** (urgencia urológica)'],
          ['Vortioxetina', 'Multimodal serotoninérgica', 'Depresión con síntomas cognitivos', 'Náusea; costo'],
          ['Agomelatina', 'Agonista melatoninérgico y antagonista 5-HT2C', 'Depresión con alteración del sueño', 'Hepatotoxicidad: exige vigilar transaminasas']
        ] } },
        { mnemo: 'La elección por comorbilidad, que es como lo pregunta el ENARM: **dolor neuropático → duloxetina**; **fuma y quiere dejarlo → bupropión**; **no duerme y está delgado → mirtazapina**; **cardiópata → sertralina**; **disfunción sexual que lo hace abandonar → bupropión o mirtazapina**; **insomnio aislado → trazodona**.' },
        { ojo: 'El **bupropión está contraindicado en bulimia y anorexia** y en epilepsia, porque baja el umbral convulsivo y esas pacientes ya tienen riesgo por los trastornos electrolíticos. Es una pregunta muy repetida.' },
        { ul: [
          'En **ancianos** se prefieren sertralina, escitalopram o mirtazapina, y se vigila la hiponatremia; se evitan los tricíclicos y la paroxetina por carga anticolinérgica (criterios de Beers).',
          'En **embarazo** la sertralina es la más usada; la paroxetina se evita. Siempre se pesa el riesgo de la depresión no tratada, que también daña al binomio.',
          'La **terapia electroconvulsiva** sigue siendo el tratamiento más eficaz y rápido en depresión psicótica, catatonia, riesgo suicida inminente o embarazo con depresión grave.',
          'La **ketamina y la esketamina** intranasal son opciones en depresión resistente con ideación suicida, por su efecto en horas.'
        ] }
      ] },
    { id: 'triciclicos', titulo: 'Tricíclicos e IMAO: potentes y peligrosos',
      esencial: 'Los tricíclicos bloquean recaptación de serotonina y noradrenalina, pero además bloquean receptores muscarínicos, H1 y α1: de ahí sus efectos adversos. Su sobredosis mata por las tres C: convulsiones, coma y cardiotoxicidad con QRS ancho, que se trata con bicarbonato. Los IMAO son los últimos de la fila por la crisis hipertensiva con tiramina.',
      bloques: [
        { ficha: { t: 'Antidepresivos tricíclicos', sub: 'Amitriptilina, imipramina, nortriptilina, clomipramina', ic: 'pastilla', c: '#e8590c', org: ['corazon', 'cerebro'], filas: [
          ['Mecanismo', 'Inhiben recaptación de serotonina y noradrenalina; además bloquean receptores muscarínicos, H1 y α1'],
          ['Cuándo usarlos', 'Depresión resistente, **dolor neuropático** y profilaxis de migraña (amitriptilina en dosis bajas), enuresis infantil (imipramina), trastorno obsesivo compulsivo (clomipramina)'],
          ['Efectos adversos', 'Boca seca, visión borrosa, estreñimiento, retención urinaria (anticolinérgicos); sedación y aumento de peso (H1); **hipotensión ortostática** (α1); prolongación del QT y del QRS'],
          ['Sobredosis', 'Las **tres C**: Convulsiones, Coma y Cardiotoxicidad. El dato de alarma es el **QRS mayor de 100 ms**; el tratamiento es **bicarbonato de sodio**']
        ] } },
        { ojo: 'En la **intoxicación por tricíclicos** el bicarbonato de sodio cumple dos funciones: alcaliniza el plasma (el fármaco se une más a proteínas) y aporta sodio que compite por el canal bloqueado, con lo que estrecha el QRS. Están **contraindicados la fisostigmina** (riesgo de asistolia y convulsiones) y los antiarrítmicos clase IA y IC, que empeoran el bloqueo del sodio.' },
        { tabla: { cab: ['Tricíclico', 'Particularidad', 'Uso preferente'], filas: [
          ['Amitriptilina', 'La más sedante y anticolinérgica', 'Dolor neuropático, profilaxis de migraña, insomnio'],
          ['Nortriptilina', 'Menos anticolinérgica e hipotensora', 'La preferida si hay que usar un tricíclico en el anciano'],
          ['Imipramina', 'Clásica', 'Enuresis infantil, trastorno de pánico'],
          ['Clomipramina', 'La más serotoninérgica', 'Trastorno obsesivo compulsivo'],
          ['Desipramina', 'La más noradrenérgica y menos sedante', 'Cuando se busca menos sedación']
        ] } },
        { tabla: { cab: ['IMAO', 'Tipo', 'Dato clave'], filas: [
          ['Fenelzina y tranilcipromina', 'No selectivos e irreversibles', 'Depresión atípica y resistente. Exigen **dieta sin tiramina** (quesos añejos, vino tinto, embutidos, fermentados)'],
          ['Selegilina', 'Inhibidor de MAO-B (selectivo en dosis bajas)', 'En parche transdérmico para depresión; por vía oral, en enfermedad de Parkinson'],
          ['Moclobemida', 'Inhibidor reversible de MAO-A', 'Menor riesgo de crisis por tiramina'],
          ['Isoniazida y linezolid', 'Inhibidores de MAO "no psiquiátricos"', 'Pueden desencadenar síndrome serotoninérgico con ISRS']
        ] } },
        { mnemo: 'La **crisis hipertensiva del queso**: la tiramina de los alimentos añejados normalmente la destruye la MAO intestinal; con un IMAO pasa íntegra, desplaza la noradrenalina de la vesícula y produce una descarga adrenérgica masiva con cefalea occipital, diaforesis e hipertensión grave. Se trata con fentolamina o nitroprusiato.' },
        { p: '**Lavado entre antidepresivos.** Antes de iniciar un IMAO hay que esperar **2 semanas** tras suspender la mayoría de los antidepresivos, y **5 semanas** si el previo era fluoxetina, por su vida media larga. Al revés, tras suspender un IMAO también se esperan 2 semanas. Saltarse ese periodo es la receta clásica para el síndrome serotoninérgico.' }
      ] },
    { id: 'urgencias', titulo: 'Síndrome serotoninérgico y otros problemas',
      esencial: 'Síndrome serotoninérgico: inicio en horas, con clonus, hiperreflexia, agitación, midriasis, diarrea, diaforesis e hipertermia. Se trata suspendiendo el fármaco, con benzodiacepinas y, si es grave, ciproheptadina. Lo que más lo causa en el examen es la combinación de un ISRS con tramadol, linezolid o un IMAO.',
      bloques: [
        { flujo: [
          { e: 'Paso 1', t: 'Sospecharlo', d: 'Horas después de agregar o subir un fármaco serotoninérgico: agitación, diaforesis, diarrea, midriasis, temblor.', c: '#f59f00' },
          { e: 'Paso 2', t: 'Buscar el signo clave', d: 'Clonus (sobre todo en tobillos) e hiperreflexia, con predominio en miembros inferiores. Es lo que lo distingue.', c: '#f76707' },
          { e: 'Paso 3', t: 'Suspender y sostener', d: 'Retirar todos los serotoninérgicos, hidratar, enfriar y dar benzodiacepinas para la agitación y la rigidez.', c: '#0c8599' },
          { e: 'Paso 4', t: 'Antídoto si es grave', d: 'Ciproheptadina (antagonista 5-HT2). En casos muy graves, intubación, relajación y vigilancia por rabdomiólisis.', c: '#2f9e44' }
        ] },
        { tabla: { cab: ['Combinación peligrosa', 'Por qué'], filas: [
          ['ISRS + tramadol', 'El tramadol también inhibe la recaptación de serotonina. Es la pareja más preguntada'],
          ['ISRS + IMAO (sin lavado)', 'Suma de mecanismos: la combinación clásica y más grave'],
          ['ISRS + linezolid', 'El linezolid es un IMAO débil'],
          ['ISRS + triptanes', 'Riesgo bajo pero descrito'],
          ['ISRS + hierba de San Juan', 'Serotoninérgica y además inductora enzimática'],
          ['IMAO + meperidina o dextrometorfano', 'Clásica en urgencias y en jarabes para la tos']
        ] } },
        { tabla: { cab: ['Problema', 'Cómo se presenta', 'Qué hacer'], filas: [
          ['Síndrome de retirada', 'Mareo, parestesias "en descarga eléctrica", náusea, irritabilidad e insomnio al suspender de golpe (peor con paroxetina y venlafaxina)', 'Retirar en semanas; no ocurre casi con fluoxetina'],
          ['Viraje maníaco', 'Euforia, insomnio sin cansancio y grandiosidad en un paciente con bipolaridad no diagnosticada', 'Suspender el antidepresivo e iniciar estabilizador del ánimo'],
          ['Hiponatremia por SIADH', 'Anciano con confusión y caídas semanas después de iniciar el ISRS', 'Medir sodio; suspender o cambiar y restringir agua'],
          ['Sangrado', 'Digestivo alto, sobre todo con AINE o anticoagulantes', 'Protección gástrica o cambiar de familia'],
          ['Disfunción sexual', 'Anorgasmia y descenso de la libido que no mejora con el tiempo', 'Bajar dosis, cambiar a bupropión o mirtazapina'],
          ['Prolongación del QT', 'Sobre todo citalopram en dosis altas, o combinado con otros fármacos que alargan el QT', 'Respetar el límite de dosis y vigilar electrocardiograma']
        ] } },
        { ojo: 'No confundas los tres grandes síndromes hipertérmicos: el **serotoninérgico** tiene **clonus e hiperreflexia** y se trata con ciproheptadina; el **neuroléptico maligno** tiene rigidez en tubo de plomo con reflejos disminuidos y se trata con dantroleno o bromocriptina; la **hipertermia maligna** ocurre en quirófano con halogenados o succinilcolina y se trata con dantroleno.' }
      ] }
  ],

  tarjetas: [
    { id: 'ad-t1', s: 'isrs', f: '¿Cuál es el mecanismo de los ISRS y cuánto tardan en hacer efecto?', b: 'Inhiben el transportador de recaptación de serotonina (SERT). El efecto sobre el ánimo tarda 2 a 4 semanas, aunque el sueño y el apetito mejoran antes.' },
    { id: 'ad-t2', s: 'isrs', f: 'Efectos adversos de los ISRS', b: ['Náusea y diarrea al inicio (transitorias)', 'Disfunción sexual (la que más hace abandonar)', 'Insomnio o somnolencia', 'Hiponatremia por SIADH en ancianos', 'Riesgo de sangrado digestivo, sobre todo con AINE', 'Síndrome de retirada si se suspende de golpe'] },
    { id: 'ad-t3', s: 'isrs', f: '¿Cuál es el ISRS más seguro en el cardiópata?', b: 'La sertralina: tiene pocas interacciones y buen perfil cardiovascular. También es la preferida en embarazo y lactancia.' },
    { id: 'ad-t4', s: 'isrs', f: '¿Qué tiene de particular la fluoxetina?', b: 'Vida media muy larga (su metabolito dura días): casi no produce síndrome de retirada, pero exige 5 semanas de lavado antes de un IMAO. Inhibe el CYP2D6 y es el ISRS mejor estudiado en niños y adolescentes.' },
    { id: 'ad-t5', s: 'isrs', f: '¿Por qué se evita la paroxetina en el anciano y en el embarazo?', b: 'Porque es la más anticolinérgica (confusión, estreñimiento, retención), la que más peso hace ganar, la de peor síndrome de retirada, y se asocia a malformaciones cardiacas fetales.' },
    { id: 'ad-t6', s: 'isrs', f: '¿Qué ISRS prolongan el QT y cuál es el límite de dosis?', b: 'Citalopram y escitalopram, de forma dosis-dependiente. El citalopram se limita a 20 mg al día (10 mg en mayores de 60 años).' },
    { id: 'ad-t7', s: 'isrs', f: '¿Qué hay que descartar siempre antes de iniciar un antidepresivo?', b: 'Trastorno bipolar: un antidepresivo sin estabilizador puede provocar un viraje maníaco. También hipotiroidismo y consumo de sustancias.' },
    { id: 'ad-t8', s: 'isrs', f: '¿Qué advertencia existe en menores de 25 años?', b: 'Aumento de la ideación suicida en las primeras semanas de tratamiento. No contraindica el fármaco, pero obliga a vigilancia estrecha y citas tempranas.' },
    { id: 'ad-t9', s: 'isrs', f: '¿Cuánto tiempo se mantiene un antidepresivo?', b: 'Al menos 6 a 12 meses después de la remisión en un primer episodio; años o de forma indefinida si hay dos o más episodios o fueron graves.' },
    { id: 'ad-t10', s: 'otros', f: '¿Cuándo se prefiere la duloxetina?', b: 'En depresión con dolor neuropático diabético o fibromialgia, y en incontinencia urinaria de esfuerzo. Se evita en hepatopatía y alcoholismo.' },
    { id: 'ad-t11', s: 'otros', f: '¿Cuál es el efecto adverso característico de la venlafaxina?', b: 'Hipertensión arterial dosis-dependiente. También tiene un síndrome de retirada marcado.' },
    { id: 'ad-t12', s: 'otros', f: '¿Cuáles son las ventajas y el riesgo del bupropión?', b: 'Ventajas: no produce disfunción sexual, es activador y ayuda a dejar de fumar. Riesgo: baja el umbral convulsivo, por lo que está contraindicado en epilepsia, bulimia y anorexia.' },
    { id: 'ad-t13', s: 'otros', f: '¿En qué paciente es ideal la mirtazapina?', b: 'En el anciano o el paciente oncológico con insomnio y pérdida de peso: sus efectos adversos (somnolencia y aumento de apetito) se vuelven ventajas.' },
    { id: 'ad-t14', s: 'otros', f: '¿Qué efecto adverso urológico tiene la trazodona?', b: 'Priapismo, que es una urgencia urológica. Se usa sobre todo en dosis bajas como hipnótico.' },
    { id: 'ad-t15', s: 'otros', f: '¿Qué antidepresivos se prefieren en el anciano?', b: ['Sertralina', 'Escitalopram', 'Mirtazapina (si hay insomnio y bajo peso)', 'Se evitan tricíclicos y paroxetina por la carga anticolinérgica'] },
    { id: 'ad-t16', s: 'otros', f: '¿Cuándo está indicada la terapia electroconvulsiva?', b: ['Depresión psicótica', 'Catatonia', 'Riesgo suicida inminente', 'Embarazo con depresión grave', 'Falta de respuesta a varios fármacos'] },
    { id: 'ad-t17', s: 'triciclicos', f: '¿Cuál es el mecanismo de los tricíclicos y de dónde salen sus efectos adversos?', b: 'Inhiben recaptación de serotonina y noradrenalina. Sus efectos adversos vienen de bloquear además receptores muscarínicos (boca seca, retención), H1 (sedación, peso) y α1 (hipotensión ortostática).' },
    { id: 'ad-t18', s: 'triciclicos', f: '¿Cuáles son las tres C de la intoxicación por tricíclicos?', b: ['Convulsiones', 'Coma', 'Cardiotoxicidad (QRS ancho, arritmias, hipotensión)'] },
    { id: 'ad-t19', s: 'triciclicos', f: '¿Cuál es el tratamiento de la intoxicación por tricíclicos?', b: 'Bicarbonato de sodio si el QRS es mayor de 100 ms: alcaliniza y aporta sodio que compite por el canal bloqueado. Benzodiacepinas para las convulsiones. Están contraindicadas la fisostigmina y los antiarrítmicos IA y IC.' },
    { id: 'ad-t20', s: 'triciclicos', f: 'Usos no psiquiátricos de los tricíclicos', b: ['Dolor neuropático (amitriptilina en dosis bajas)', 'Profilaxis de migraña', 'Enuresis infantil (imipramina)', 'Insomnio'] },
    { id: 'ad-t21', s: 'triciclicos', f: '¿Qué tricíclico se prefiere en el trastorno obsesivo compulsivo y cuál en el anciano?', b: 'Clomipramina en el trastorno obsesivo compulsivo (la más serotoninérgica); nortriptilina en el anciano (la menos anticolinérgica e hipotensora).' },
    { id: 'ad-t22', s: 'triciclicos', f: '¿Qué es la crisis hipertensiva por tiramina?', b: 'Con un IMAO, la tiramina de quesos añejos, vino tinto y embutidos no se degrada, entra a la terminal y desplaza la noradrenalina: cefalea occipital, diaforesis e hipertensión grave. Se trata con fentolamina o nitroprusiato.' },
    { id: 'ad-t23', s: 'triciclicos', f: '¿Cuánto lavado se necesita antes de iniciar un IMAO?', b: '2 semanas tras suspender la mayoría de los antidepresivos y 5 semanas si el previo fue fluoxetina. También 2 semanas al suspender el IMAO antes de iniciar otro.' },
    { id: 'ad-t24', s: 'triciclicos', f: '¿Qué fármacos no psiquiátricos inhiben la MAO?', b: ['Linezolid', 'Isoniazida', 'Azul de metileno'] },
    { id: 'ad-t25', s: 'urgencias', f: '¿Cuáles son los signos del síndrome serotoninérgico?', b: ['Clonus e hiperreflexia (sobre todo en miembros inferiores): el dato clave', 'Agitación y confusión', 'Midriasis, diaforesis, diarrea', 'Hipertermia, taquicardia e hipertensión', 'Temblor y rigidez'] },
    { id: 'ad-t26', s: 'urgencias', f: '¿Cuál es el tratamiento del síndrome serotoninérgico?', b: 'Suspender todos los serotoninérgicos, hidratar y enfriar, benzodiacepinas para la agitación y la rigidez, y ciproheptadina (antagonista 5-HT2) si es grave.' },
    { id: 'ad-t27', s: 'urgencias', f: '¿Qué combinaciones causan con más frecuencia síndrome serotoninérgico?', b: ['ISRS con tramadol', 'ISRS con IMAO sin lavado', 'ISRS con linezolid', 'IMAO con meperidina o dextrometorfano', 'ISRS con hierba de San Juan'] },
    { id: 'ad-t28', s: 'urgencias', f: '¿Cómo se distinguen el síndrome serotoninérgico y el neuroléptico maligno?', b: 'Serotoninérgico: inicio en horas, clonus e hiperreflexia, midriasis, diarrea; ciproheptadina. Neuroléptico maligno: inicio en días, rigidez en tubo de plomo, reflejos disminuidos; dantroleno o bromocriptina.' },
    { id: 'ad-t29', s: 'urgencias', f: '¿Qué es el síndrome de retirada de antidepresivos?', b: 'Mareo, parestesias en descarga eléctrica, náusea, irritabilidad e insomnio al suspender de golpe. Es peor con paroxetina y venlafaxina y casi no ocurre con fluoxetina.' },
    { id: 'ad-t30', s: 'urgencias', f: '¿Qué hacer si un paciente deprimido vira a manía con el antidepresivo?', b: 'Suspender el antidepresivo e iniciar un estabilizador del ánimo: el diagnóstico real es trastorno bipolar.' }
  ],

  quiz: [
    { id: 'ad-q1', q: 'Los ISRS tardan en mejorar el ánimo aproximadamente:', o: ['24 a 48 horas', '2 a 4 semanas', '3 meses', 'Son inmediatos'], r: 1, exp: 'El efecto requiere cambios adaptativos en los receptores. El sueño y el apetito pueden mejorar antes, lo que ayuda a sostener la adherencia.' },
    { id: 'ad-q2', q: 'Paciente con depresión y neuropatía diabética dolorosa. El antidepresivo más adecuado es:', o: ['Fluoxetina', 'Duloxetina', 'Bupropión', 'Trazodona'], r: 1, exp: 'Los IRSN tratan ambos problemas: la duloxetina tiene indicación formal en dolor neuropático diabético y fibromialgia.' },
    { id: 'ad-q3', q: '¿Qué antidepresivo está contraindicado en un paciente con bulimia?', o: ['Sertralina', 'Bupropión', 'Mirtazapina', 'Fluoxetina'], r: 1, exp: 'El bupropión baja el umbral convulsivo y el riesgo es mayor en trastornos de la conducta alimentaria con alteraciones electrolíticas.' },
    { id: 'ad-q4', q: 'Clonus, hiperreflexia, midriasis y diaforesis horas después de agregar tramadol a un ISRS corresponden a:', o: ['Síndrome neuroléptico maligno', 'Síndrome serotoninérgico', 'Hipertermia maligna', 'Intoxicación anticolinérgica'], r: 1, exp: 'El tramadol también inhibe la recaptación de serotonina. El clonus y la hiperreflexia son el dato distintivo; el tratamiento incluye ciproheptadina.' },
    { id: 'ad-q5', q: 'En la sobredosis por tricíclicos, el dato que indica dar bicarbonato es:', o: ['La taquicardia sinusal', 'El QRS mayor de 100 ms', 'La midriasis', 'La hipotensión aislada'], r: 1, exp: 'El ensanchamiento del QRS refleja bloqueo de canales de sodio y predice convulsiones y arritmias. El bicarbonato alcaliniza y aporta sodio.' },
    { id: 'ad-q6', q: 'Anciano que inicia sertralina y a las 3 semanas presenta confusión y caídas, con sodio de 124 mEq/L. La causa es:', o: ['Deshidratación', 'Hiponatremia por SIADH inducido por el ISRS', 'Hipotiroidismo', 'Insuficiencia suprarrenal'], r: 1, exp: 'Es un efecto adverso bien descrito de los ISRS en ancianos. Conviene medir sodio en las primeras semanas en este grupo.' },
    { id: 'ad-q7', q: 'El antidepresivo que NO produce disfunción sexual y ayuda a dejar de fumar es:', o: ['Paroxetina', 'Bupropión', 'Venlafaxina', 'Clomipramina'], r: 1, exp: 'Actúa sobre dopamina y noradrenalina, no sobre serotonina, de ahí su perfil sexual favorable.' },
    { id: 'ad-q8', q: 'Antes de iniciar un IMAO en un paciente que tomaba fluoxetina hay que esperar:', o: ['2 días', '1 semana', '2 semanas', '5 semanas'], r: 3, exp: 'La vida media larga de la fluoxetina y su metabolito obliga a un lavado de 5 semanas; con otros antidepresivos bastan 2 semanas.' },
    { id: 'ad-q9', q: 'El efecto adverso dosis-dependiente característico de la venlafaxina es:', o: ['Hipotensión', 'Hipertensión arterial', 'Hipoglucemia', 'Priapismo'], r: 1, exp: 'Por su efecto noradrenérgico a dosis medias y altas: hay que vigilar la presión arterial.' },
    { id: 'ad-q10', q: 'Paciente oncológico de 78 años con depresión, insomnio y pérdida de peso. La mejor elección es:', o: ['Fluoxetina', 'Mirtazapina', 'Bupropión', 'Venlafaxina'], r: 1, exp: 'La somnolencia y el aumento de apetito, que en otros pacientes son efectos adversos, aquí son terapéuticos.' },
    { id: 'ad-q11', q: 'El priapismo se asocia al uso de:', o: ['Trazodona', 'Sertralina', 'Mirtazapina', 'Imipramina'], r: 0, exp: 'Por su bloqueo α1. Es una urgencia urológica y obliga a suspender el fármaco.' },
    { id: 'ad-q12', q: 'La limitación de dosis del citalopram a 20 mg al día se debe a:', o: ['Hepatotoxicidad', 'Prolongación del QT', 'Riesgo de convulsiones', 'Hipertensión'], r: 1, exp: 'El efecto sobre el QT es dosis-dependiente; en mayores de 60 años el límite baja a 10 mg al día.' },
    { id: 'ad-q13', q: 'Un paciente deprimido inicia fluoxetina y a las 2 semanas presenta euforia, insomnio sin fatiga, verborrea y gastos excesivos. Lo indicado es:', o: ['Subir la dosis de fluoxetina', 'Suspender el antidepresivo e iniciar estabilizador del ánimo', 'Agregar una benzodiacepina y continuar', 'Cambiar a otro ISRS'], r: 1, exp: 'Es un viraje maníaco que desenmascara un trastorno bipolar: el antidepresivo solo está contraindicado en ese contexto.' },
    { id: 'ad-q14', q: 'El ISRS preferido en una paciente embarazada con depresión mayor es:', o: ['Paroxetina', 'Sertralina', 'Fluvoxamina', 'Citalopram en dosis altas'], r: 1, exp: 'La sertralina tiene el mejor perfil en embarazo y lactancia; la paroxetina se evita por malformaciones cardiacas.' },
    { id: 'ad-q15', q: 'Mareo, náusea y parestesias "en descarga eléctrica" al suspender bruscamente un antidepresivo corresponden a:', o: ['Recaída depresiva', 'Síndrome de retirada', 'Síndrome serotoninérgico', 'Viraje maníaco'], r: 1, exp: 'Es más intenso con paroxetina y venlafaxina, y mínimo con fluoxetina por su vida media larga. Se previene retirando en semanas.' }
  ],

  casosBanco: ['snc7'],
  casos: [
    { id: 'ad-c1', caso: 'Hombre de 45 años con depresión mayor inicia fluoxetina. A las 3 semanas refiere que el ánimo mejoró pero no logra orgasmo y su libido disminuyó mucho; quiere abandonar el tratamiento.',
      q: '¿Cuál es la conducta más adecuada?', o: ['Suspender todo antidepresivo', 'Cambiar a bupropión o mirtazapina, o ajustar la dosis', 'Agregar un segundo ISRS', 'Explicar que desaparecerá en unos días y no cambiar nada'], r: 1,
      exp: 'La disfunción sexual es el efecto adverso que más abandono causa y, a diferencia de la náusea inicial, no suele desaparecer con el tiempo. Las alternativas son reducir la dosis, cambiar a bupropión (no la produce porque actúa sobre dopamina y noradrenalina) o a mirtazapina. Abandonar el tratamiento sin sustituirlo expone al paciente a la recaída.',
      perla: 'Preguntar activamente por la función sexual mejora la adherencia: muchos pacientes no lo mencionan por iniciativa propia.', ref: 'Katzung, cap. 30' },
    { id: 'ad-c2', caso: 'Mujer de 22 años es llevada a urgencias tras ingerir unas 30 tabletas de amitriptilina. Está somnolienta, con pupilas midriáticas, piel seca, FC 130 lpm, TA 85/50 mmHg y un QRS de 130 ms.',
      q: '¿Cuál es el tratamiento prioritario?', o: ['Fisostigmina', 'Bicarbonato de sodio intravenoso', 'Flumazenil', 'Amiodarona'], r: 1,
      exp: 'La cardiotoxicidad de los tricíclicos se debe al bloqueo de canales de sodio: el QRS ancho predice convulsiones y arritmias ventriculares. El bicarbonato alcaliniza el plasma, aumenta la unión del fármaco a proteínas y aporta sodio que compite por el canal. La fisostigmina está contraindicada por riesgo de asistolia y convulsiones, y los antiarrítmicos clase IA y IC empeoran el bloqueo.',
      perla: 'Las "tres C" resumen la sobredosis: convulsiones, coma y cardiotoxicidad. Un QRS mayor de 100 ms es la señal para actuar.', ref: 'Goodman & Gilman, cap. 18' },
    { id: 'ad-c3', caso: 'Mujer de 68 años con depresión inicia escitalopram. Tres semanas después acude con náusea, confusión leve y dos caídas. El sodio sérico es de 122 mEq/L, con osmolaridad urinaria alta y volumen extracelular normal.',
      q: '¿Cuál es el diagnóstico y la conducta?', o: ['Deshidratación; hidratar con solución salina rápida', 'SIADH por el ISRS; suspender o cambiar el fármaco y restringir agua', 'Insuficiencia suprarrenal; dar esteroide', 'Intoxicación hídrica psicógena; observación'], r: 1,
      exp: 'Los ISRS son una causa frecuente de síndrome de secreción inadecuada de hormona antidiurética en el anciano, con hiponatremia euvolémica de aparición en las primeras semanas. Se confirma con osmolaridad urinaria elevada y sodio urinario alto en un paciente euvolémico. La corrección debe ser lenta para evitar la mielinólisis pontina.',
      perla: 'Conviene medir el sodio 2 a 4 semanas después de iniciar un ISRS en mayores de 65 años, sobre todo si toman diuréticos.', ref: 'Katzung, cap. 30' },
    { id: 'ad-c4', caso: 'Hombre de 50 años con depresión resistente en tratamiento con fenelzina acude a una cena y come quesos maduros y vino tinto. Dos horas después presenta cefalea occipital intensa, diaforesis, palpitaciones y TA 225/130 mmHg.',
      q: '¿Cuál es el mecanismo y el tratamiento?', o: ['Síndrome serotoninérgico; ciproheptadina', 'Crisis hipertensiva por tiramina; fentolamina o nitroprusiato', 'Feocromocitoma; propranolol', 'Encefalopatía hipertensiva primaria; captopril oral'], r: 1,
      exp: 'La MAO intestinal normalmente degrada la tiramina de los alimentos añejados. Inhibida la enzima, la tiramina llega a la terminal adrenérgica y desplaza la noradrenalina almacenada, con una descarga simpática masiva. El tratamiento es un vasodilatador de acción rápida; nunca un β-bloqueador aislado, que dejaría la vasoconstricción α1 sin oposición.',
      perla: 'Los IMAO exigen educación dietética estricta y lista de interacciones: meperidina, dextrometorfano, ISRS y simpaticomiméticos indirectos.', ref: 'Goodman & Gilman, cap. 18' },
    { id: 'ad-c5', caso: 'Paciente de 35 años con depresión en tratamiento con sertralina desarrolla una infección por grampositivos resistentes y se indica linezolid. A las 12 horas presenta agitación, temblor, diaforesis, diarrea, temperatura de 38.8 °C, midriasis y clonus en tobillos.',
      q: '¿Cuál es el diagnóstico y el manejo?', o: ['Sepsis; continuar antibiótico y dar antipirético', 'Síndrome serotoninérgico; suspender serotoninérgicos, benzodiacepinas y ciproheptadina', 'Síndrome neuroléptico maligno; dantroleno', 'Reacción alérgica; esteroide'], r: 1,
      exp: 'El linezolid es un inhibidor débil de la monoaminooxidasa: combinado con un ISRS puede desencadenar un exceso serotoninérgico. El clonus y la hiperreflexia, con predominio en miembros inferiores, son los signos que lo distinguen del síndrome neuroléptico maligno. El manejo es suspender los fármacos implicados, dar soporte con hidratación y enfriamiento, benzodiacepinas y, si es grave, ciproheptadina.',
      perla: 'Si hace falta el linezolid, se valora suspender el ISRS y vigilar, o elegir otro antibiótico como daptomicina según el foco.', ref: 'Katzung, cap. 30; Goodman & Gilman, cap. 18' },
    { id: 'ad-c6', caso: 'Mujer de 30 años fumadora, con depresión leve a moderada, refiere que lo que más le preocupa de un tratamiento es subir de peso y perder el deseo sexual. No tiene epilepsia ni trastorno alimentario.',
      q: '¿Qué antidepresivo se ajusta mejor a su perfil?', o: ['Paroxetina', 'Mirtazapina', 'Bupropión', 'Amitriptilina'], r: 2,
      exp: 'El bupropión actúa sobre dopamina y noradrenalina: no produce disfunción sexual, tiende a ser neutro o favorable en peso y además está aprobado para la cesación tabáquica, lo que resuelve dos problemas con un solo fármaco. Paroxetina, mirtazapina y amitriptilina son justamente las que más peso hacen ganar.',
      perla: 'Antes de indicarlo siempre hay que preguntar por epilepsia, bulimia y anorexia, donde está contraindicado.', ref: 'Katzung, cap. 30; GPC depresión CENETEC' }
  ]
};
