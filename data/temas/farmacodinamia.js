/* Tema: Farmacodinamia, reacciones adversas y farmacovigilancia.
   Fuentes: Goodman & Gilman, 14.ª ed., cap. 3 y 4; Katzung, 16.ª ed., cap. 2; NOM-220-SSA1-2016 (farmacovigilancia). */
window.TEMAS = window.TEMAS || {};
window.TEMAS.farmacodinamia = {
  id: 'farmacodinamia', modulo: 'm1', nombre: 'Farmacodinamia', color: '#3b5bdb',
  intro: 'Lo que el fármaco le hace al cuerpo: dónde se une, qué señal dispara y qué tanto efecto logra. Aquí aprendes a leer una curva dosis-respuesta, a distinguir potencia de eficacia y a clasificar las reacciones adversas.',
  mapa: { centro: 'Farmacodinamia', sub: 'Lo que el fármaco le hace al cuerpo', ramas: [
    { t: 'Receptores', s: 'dónde actúa', c: '#3b5bdb', hijos: ['**Canal iónico**: milisegundos', '**Proteína G**: Gs, Gi, Gq', '**Enzimático**: insulina', '**Nuclear**: esteroides'] },
    { t: 'Dosis-respuesta', s: 'cuánto efecto', c: '#0c8599', hijos: ['**Potencia**: CE50 (posición)', '**Eficacia**: Emáx (altura)', 'La eficacia importa más'] },
    { t: 'Ligandos', s: 'qué hace el fármaco', c: '#e67700', hijos: ['**Agonista** completo y **parcial**', '**Antagonista competitivo**: se supera', '**No competitivo**: baja el máximo', 'Antagonismo fisiológico y químico'] },
    { t: 'Seguridad', s: 'cuánto margen', c: '#2f9e44', hijos: ['**IT** = DT50 ÷ DE50', 'Estrecho: litio, digoxina, warfarina', 'Tolerancia y taquifilaxia'] },
    { t: 'Reacciones adversas', s: 'cuando algo sale mal', c: '#e03131', hijos: ['**Tipo A**: dosis-dependiente', '**Tipo B**: idiosincrásica o alérgica', 'Gell y Coombs I a IV', '**NOM-220**: farmacovigilancia'] }
  ] },
  fuentes: [
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 3 y 4',
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 2',
    'NOM-220-SSA1-2016, instalación y operación de la farmacovigilancia'
  ],
  secciones: [
    { id: 'receptores', titulo: 'Receptores y señalización',
      esencial: 'Casi todos los fármacos actúan al unirse a un receptor. Hay cuatro familias que difieren en velocidad: canales iónicos (milisegundos), acoplados a proteína G (segundos), con actividad enzimática (minutos) e intracelulares (horas).',
      bloques: [
        { fig: 'receptores', pie: 'Las cuatro familias de receptores, de la más rápida a la más lenta.' },
        { p: 'Además de receptores, los fármacos pueden actuar sobre **enzimas** (IECA, AINE, estatinas), **transportadores** (ISRS, digoxina sobre la bomba Na/K, IBP sobre la bomba de protones), **canales** (calcioantagonistas, anestésicos locales) o sin receptor, por acción química (antiácidos, quelantes, laxantes osmóticos).' },
        { tabla: { cab: ['Proteína G', 'Segundo mensajero', 'Receptores'], filas: [
          ['Gs (estimula)', '↑ AMPc', 'β1, β2, β3, D1, H2, V2'],
          ['Gi (inhibe)', '↓ AMPc', 'α2, M2, D2, opioides (μ, δ, κ), GABA-B'],
          ['Gq', 'Fosfolipasa C → IP3 y DAG → ↑ Ca²⁺ intracelular', 'α1, M1, M3, H1, V1, 5-HT2']
        ] } },
        { mnemo: 'Para la secuencia α1, α2, β1, β2, M1, M2, M3, D1, D2, H1, H2, V1, V2 hay un truco clásico en inglés: **"qiss and qiq till you\'re siq of sqs"** = q i s s · q i q · s i · q s · q s.' },
        { ul: [
          '**Receptores de reserva:** algunos tejidos dan la respuesta máxima ocupando solo una parte de los receptores (corazón con catecolaminas). Por eso un antagonista irreversible a veces no baja el máximo de inmediato.',
          '**Regulación a la baja (desensibilización):** con agonista continuo hay menos receptores o se desacoplan (β2 agonistas en abuso).',
          '**Regulación a la alta:** con antagonista crónico aparecen más receptores; al suspender de golpe hay **rebote** (β-bloqueadores → taquicardia e infarto).'
        ] }
      ] },
    { id: 'curvas', titulo: 'Curva dosis-respuesta: potencia y eficacia',
      esencial: 'Potencia = cuánta dosis se necesita (CE50; la curva más a la izquierda es más potente). Eficacia = el efecto máximo posible (Emáx; la curva más alta es más eficaz). En clínica importa más la eficacia.',
      bloques: [
        { fig: 'dosisRespuesta', pie: 'A y B son igual de eficaces pero A es más potente (necesita menos dosis). C es un agonista parcial: aunque se suba la dosis no llega al máximo.' },
        { tabla: { cab: ['Concepto', 'Se lee en', 'Ejemplo'], filas: [
          ['Afinidad', 'Qué tan fuerte se une (Kd)', 'La buprenorfina se une más fuerte que la morfina'],
          ['Potencia', 'CE50: posición en el eje X', 'Hidromorfona más potente que morfina: menos mg para el mismo efecto'],
          ['Eficacia (actividad intrínseca)', 'Emáx: altura de la curva', 'Furosemida más eficaz que hidroclorotiazida: logra más diuresis'],
          ['Pendiente', 'Qué tan rápido sube el efecto con la dosis', 'Curvas empinadas: poco margen entre efecto y toxicidad']
        ] } },
        { ojo: 'Un fármaco más potente **no** es mejor por eso: solo necesita menos miligramos. Lo que decide si sirve es la **eficacia**. En el ENARM, "potencia" se refiere a la dosis y "eficacia" al efecto máximo.' },
        { p: 'Hay dos tipos de curva. La **gradual** mide la intensidad del efecto en un individuo (cuánto baja la presión). La **cuantal** mide qué porcentaje de una población responde a cada dosis (todo o nada: duerme o no duerme); de ella salen la DE50 y la DT50.' }
      ] },
    { id: 'ligandos', titulo: 'Agonistas y antagonistas',
      esencial: 'Agonista: se une y activa. Agonista parcial: activa pero nunca al máximo, y frente a un agonista completo actúa como antagonista. Antagonista: se une sin activar. El competitivo se supera con más agonista; el no competitivo baja el efecto máximo.',
      bloques: [
        { tabla: { cab: ['Tipo', 'Qué hace', 'Ejemplos'], filas: [
          ['Agonista completo', 'Afinidad y eficacia máxima', 'Morfina, adrenalina, salbutamol'],
          ['Agonista parcial', 'Eficacia menor al máximo; compite con el completo', 'Buprenorfina, vareniclina, aripiprazol, buspirona, pindolol'],
          ['Agonista inverso', 'Produce el efecto contrario al agonista en receptores con actividad basal', 'Algunos antihistamínicos H1'],
          ['Antagonista competitivo', 'Ocupa el mismo sitio de forma reversible', 'Naloxona, flumazenil, atropina, propranolol, losartán'],
          ['Antagonista no competitivo o irreversible', 'Se une en otro sitio o de forma covalente', 'Fenoxibenzamina (α), ácido acetilsalicílico (COX plaquetaria)'],
          ['Modulador alostérico', 'Se une en otro sitio y aumenta o reduce el efecto del agonista natural', 'Benzodiacepinas sobre GABA-A (aumentan la frecuencia de apertura)']
        ] } },
        { fig: 'antagonistas', pie: 'El antagonista competitivo desplaza la curva a la derecha sin bajar el máximo. El no competitivo baja el máximo y ninguna dosis de agonista lo supera.' },
        { tabla: { cab: ['Otros antagonismos', 'Mecanismo', 'Ejemplo'], filas: [
          ['Fisiológico o funcional', 'Dos agonistas con efectos opuestos en receptores distintos', 'Adrenalina contra la histamina en la anafilaxia; glucagón contra insulina'],
          ['Químico', 'Un fármaco neutraliza al otro directamente', 'Protamina con heparina; quelantes con metales; idarucizumab con dabigatrán; anticuerpo antidigoxina'],
          ['Farmacocinético', 'Uno reduce la concentración del otro', 'Rifampicina baja los anticonceptivos']
        ] } },
        { ojo: 'Clásico del ENARM: un paciente que usa heroína o morfina recibe **buprenorfina** y presenta **abstinencia precipitada**. La buprenorfina, agonista parcial de alta afinidad, desplaza al agonista completo y el efecto neto baja.' }
      ] },
    { id: 'seguridad', titulo: 'Índice terapéutico y margen de seguridad',
      esencial: 'Índice terapéutico (IT) = DT50 ÷ DE50 (en animales, DL50 ÷ DE50). Si es estrecho, la dosis útil está cerca de la tóxica y hay que vigilar niveles.',
      bloques: [
        { fig: 'cuantal', pie: 'Curvas cuantales del efecto terapéutico (verde) y tóxico (rojo). Mientras más separadas, más seguro es el fármaco.' },
        { tabla: { cab: ['Índice estrecho', 'Qué vigilar'], filas: [
          ['Warfarina', 'INR'],
          ['Litio', 'Niveles séricos, función renal y tiroidea'],
          ['Digoxina', 'Niveles, potasio y función renal'],
          ['Fenitoína, carbamazepina, valproato', 'Niveles séricos'],
          ['Teofilina', 'Niveles; muchas interacciones'],
          ['Aminoglucósidos y vancomicina', 'Niveles y creatinina'],
          ['Ciclosporina y tacrolimus', 'Niveles; interacciones por CYP3A4'],
          ['Levotiroxina', 'TSH']
        ] } },
        { mnemo: 'Regla práctica: si un fármaco se vigila con **niveles séricos** o con **INR**, es porque su índice terapéutico es estrecho.' },
        { p: 'La **ventana terapéutica** es el rango de concentraciones entre la mínima eficaz y la mínima tóxica (se ve en la curva de concentración contra tiempo, en Farmacocinética). El **margen de seguridad** compara la dosis que daña al 1% con la que sirve al 99%.' }
      ] },
    { id: 'tolerancia', titulo: 'Tolerancia, taquifilaxia, dependencia y rebote',
      esencial: 'Tolerancia: con el uso se necesita más dosis para el mismo efecto (días a semanas). Taquifilaxia: tolerancia muy rápida (minutos a horas). Al suspender de golpe puede haber rebote o abstinencia.',
      bloques: [
        { tabla: { cab: ['Fenómeno', 'Qué es', 'Ejemplos'], filas: [
          ['Tolerancia farmacodinámica', 'Menos receptores o menos respuesta', 'Opioides, benzodiacepinas, alcohol'],
          ['Tolerancia farmacocinética', 'El fármaco induce su propio metabolismo', 'Barbitúricos, carbamazepina (autoinducción)'],
          ['Taquifilaxia', 'Pérdida rápida del efecto con dosis repetidas', 'Nitratos, efedrina y tiramina (agotan la noradrenalina), desmopresina'],
          ['Tolerancia cruzada', 'Tolerancia a otros fármacos de la misma clase', 'Alcohol con benzodiacepinas y barbitúricos'],
          ['Dependencia física', 'Al suspender aparece un síndrome de abstinencia', 'Opioides, benzodiacepinas, alcohol'],
          ['Rebote', 'El síntoma original regresa más fuerte al suspender', 'β-bloqueadores, clonidina, IBP (hiperacidez), descongestionantes nasales']
        ] } },
        { ul: [
          'Los **nitratos** necesitan un **intervalo libre de 8 a 12 horas** al día (por ejemplo, retirar el parche en la noche) para no perder el efecto.',
          'Hay efectos a los que **no** se hace tolerancia: el **estreñimiento** y la **miosis** de los opioides.',
          'Los **corticoides** usados más de 2 a 3 semanas suprimen el eje hipotálamo-hipófisis-suprarrenal: se retiran en forma gradual para evitar insuficiencia suprarrenal.'
        ] }
      ] },
    { id: 'ram', titulo: 'Reacciones adversas a medicamentos',
      esencial: 'Una reacción adversa (RAM) es una respuesta nociva y no intencionada a dosis normales. Tipo A: predecible y dependiente de la dosis (80%). Tipo B: impredecible, alérgica o idiosincrásica.',
      bloques: [
        { tabla: { cab: ['Tipo', 'Nombre', 'Características', 'Ejemplos'], filas: [
          ['A', 'Aumentada', 'Exageración del efecto conocido; dependiente de la dosis; la más común', 'Hipoglucemia por insulina, sangrado por warfarina'],
          ['B', 'Bizarra', 'No depende de la dosis; impredecible; inmunológica o idiosincrásica', 'Anafilaxia por penicilina, hipertermia maligna'],
          ['C', 'Crónica', 'Por uso prolongado', 'Síndrome de Cushing por esteroides, nefropatía por analgésicos'],
          ['D', 'Diferida (delayed)', 'Aparece tiempo después', 'Teratogenia, carcinogénesis, discinesia tardía'],
          ['E', 'Fin del tratamiento (end)', 'Al suspender', 'Abstinencia de opioides, rebote de β-bloqueadores, insuficiencia suprarrenal'],
          ['F', 'Falla terapéutica', 'Pérdida del efecto, muchas veces por interacción', 'Embarazo con anticonceptivos y rifampicina']
        ] } },
        { tabla: { cab: ['Gell y Coombs', 'Mecanismo', 'Tiempo', 'Ejemplos'], filas: [
          ['I · inmediata', 'IgE y mastocitos', 'Minutos', 'Anafilaxia, urticaria y angioedema por penicilina'],
          ['II · citotóxica', 'IgG o IgM contra células', 'Días', 'Anemia hemolítica por metildopa o penicilina; trombocitopenia inducida por heparina'],
          ['III · inmunocomplejos', 'Complejos que se depositan', '1 a 3 semanas', 'Enfermedad del suero (antivenenos, cefaclor): fiebre, artralgias, exantema'],
          ['IV · tardía', 'Linfocitos T', '48 h a semanas', 'Dermatitis de contacto, Stevens-Johnson y necrólisis epidérmica tóxica, DRESS']
        ] } },
        { ojo: '**Stevens-Johnson** (menos del 10% de superficie con desprendimiento) y **necrólisis epidérmica tóxica** (más del 30%): suspender el fármaco de inmediato. Causas clásicas: **alopurinol, carbamazepina, lamotrigina, fenitoína, sulfonamidas, nevirapina** y AINE tipo oxicam.' },
        { ul: [
          '**Pseudoalergia:** libera histamina sin IgE. La reacción por infusión rápida de **vancomicina** (rubor en cara y cuello) se evita infundiendo en al menos 60 minutos. También medios de contraste y opioides.',
          '**Idiosincrasia:** por un rasgo genético. Hemólisis con primaquina o sulfas en déficit de G6PD; hipertermia maligna con halogenados y succinilcolina.',
          'Hay pruebas genéticas que previenen RAM graves: **HLA-B*5701** antes de abacavir; **HLA-B*1502** antes de carbamazepina en población asiática; **HLA-B*5801** con alopurinol.'
        ] }
      ] },
    { id: 'farmacovigilancia', titulo: 'Farmacovigilancia en México',
      esencial: 'La NOM-220-SSA1-2016 obliga a todo profesional de la salud a notificar las sospechas de reacciones adversas a la COFEPRIS (Centro Nacional de Farmacovigilancia). La causalidad se clasifica como cierta, probable, posible o dudosa.',
      bloques: [
        { flujo: [
          { e: 'Detecta', t: 'Sospecha de RAM', d: 'Cualquier daño que pueda deberse a un medicamento o vacuna (ESAVI).', c: '#e03131' },
          { e: 'Notifica', t: 'Aviso de sospecha', d: 'Formato de la COFEPRIS o en línea. Hasta la sospecha se reporta.', c: '#e67700' },
          { e: 'Evalúa', t: 'Causalidad y gravedad', d: 'Algoritmo de Naranjo o categorías de la OMS.', c: '#0c8599' },
          { e: 'Actúa', t: 'Medidas regulatorias', d: 'Alertas, cambios de etiqueta, retiros del mercado.', c: '#2f9e44' }
        ] },
        { tabla: { cab: ['Algoritmo de Naranjo', 'Puntaje'], filas: [
          ['Cierta (definida)', '9 o más'],
          ['Probable', '5 a 8'],
          ['Posible', '1 a 4'],
          ['Dudosa', '0 o menos']
        ] } },
        { p: 'El algoritmo pregunta, entre otras cosas, si la reacción apareció después del fármaco, si mejoró al suspenderlo (**retirada**), si reapareció al darlo otra vez (**reexposición**) y si hay otra causa que la explique.' },
        { ul: [
          '**Gravedad (seriedad):** es grave si causa muerte, pone en riesgo la vida, requiere hospitalización o la prolonga, deja discapacidad o produce una anomalía congénita.',
          '**Severidad (intensidad):** leve (no requiere cambiar el tratamiento), moderada (requiere cambios, sin riesgo vital) o severa (pone en riesgo la vida o requiere suspender).',
          'En vacunas se habla de **ESAVI**: eventos supuestamente atribuibles a la vacunación o inmunización.'
        ] }
      ] }
  ],

  tarjetas: [
    { id: 'pd-t1', s: 'receptores', f: 'Las 4 familias de receptores y su velocidad', b: ['Canal iónico: milisegundos', 'Acoplado a proteína G: segundos', 'Con actividad enzimática: minutos', 'Intracelular: horas a días'] },
    { id: 'pd-t2', s: 'receptores', f: 'Ejemplos de receptor canal iónico', b: 'Nicotínico, GABA-A, NMDA.' },
    { id: 'pd-t3', s: 'receptores', f: 'Ejemplos de receptor intracelular o nuclear', b: 'Esteroides (glucocorticoides, mineralocorticoides, sexuales), hormona tiroidea, vitamina D, retinoides.' },
    { id: 'pd-t4', s: 'receptores', f: 'Receptores acoplados a Gs', b: 'β1, β2, β3, D1, H2, V2. Aumentan AMPc.' },
    { id: 'pd-t5', s: 'receptores', f: 'Receptores acoplados a Gi', b: 'α2, M2, D2, opioides, GABA-B. Disminuyen AMPc.' },
    { id: 'pd-t6', s: 'receptores', f: 'Receptores acoplados a Gq', b: 'α1, M1, M3, H1, V1, 5-HT2. Fosfolipasa C → IP3 y DAG → calcio.' },
    { id: 'pd-t7', s: 'receptores', f: '¿Qué es el rebote por regulación a la alta?', b: 'Con un antagonista crónico aumentan los receptores; al suspender de golpe la respuesta al agonista natural es exagerada (β-bloqueadores, clonidina).' },
    { id: 'pd-t8', s: 'curvas', f: 'Diferencia entre potencia y eficacia', b: 'Potencia: dosis necesaria (CE50, posición de la curva). Eficacia: efecto máximo (Emáx, altura de la curva).' },
    { id: 'pd-t9', s: 'curvas', f: 'En una gráfica dosis-respuesta, ¿cuál curva es más potente?', b: 'La que está más a la izquierda (menor CE50).' },
    { id: 'pd-t10', s: 'curvas', f: '¿Qué es más importante en clínica, potencia o eficacia?', b: 'La eficacia.' },
    { id: 'pd-t11', s: 'curvas', f: 'Diferencia entre curva gradual y curva cuantal', b: 'Gradual: intensidad del efecto en un individuo. Cuantal: porcentaje de una población que responde (todo o nada).' },
    { id: 'pd-t12', s: 'ligandos', f: 'Definición de agonista parcial y ejemplos', b: 'Activa el receptor sin llegar al máximo y compite con el agonista completo. Buprenorfina, vareniclina, aripiprazol, buspirona, pindolol.' },
    { id: 'pd-t13', s: 'ligandos', f: 'Efecto del antagonista competitivo en la curva', b: 'La desplaza a la derecha (baja la potencia) sin cambiar el efecto máximo. Se supera con más agonista.' },
    { id: 'pd-t14', s: 'ligandos', f: 'Efecto del antagonista no competitivo en la curva', b: 'Baja el efecto máximo; no se supera con más agonista.' },
    { id: 'pd-t15', s: 'ligandos', f: 'Ejemplos de antagonistas competitivos', b: 'Naloxona, flumazenil, atropina, propranolol, losartán.' },
    { id: 'pd-t16', s: 'ligandos', f: 'Ejemplos de antagonistas irreversibles', b: 'Fenoxibenzamina (α) y ácido acetilsalicílico (acetila la COX plaquetaria).' },
    { id: 'pd-t17', s: 'ligandos', f: 'Antagonismo fisiológico: ejemplo', b: 'Adrenalina (β2, α1) contra los efectos de la histamina en la anafilaxia.' },
    { id: 'pd-t18', s: 'ligandos', f: 'Antagonismo químico: ejemplos', b: ['Protamina con heparina', 'Quelantes con metales', 'Idarucizumab con dabigatrán', 'Anticuerpo antidigoxina'] },
    { id: 'pd-t19', s: 'ligandos', f: '¿Por qué la buprenorfina precipita abstinencia en un usuario de heroína?', b: 'Es agonista parcial de alta afinidad: desplaza al agonista completo y el efecto opioide neto baja.' },
    { id: 'pd-t20', s: 'ligandos', f: '¿Cómo actúan las benzodiacepinas sobre el GABA-A?', b: 'Moduladores alostéricos positivos: aumentan la frecuencia de apertura del canal de cloro (los barbitúricos aumentan la duración).' },
    { id: 'pd-t21', s: 'seguridad', f: 'Fórmula del índice terapéutico', b: 'IT = DT50 ÷ DE50 (en animales DL50 ÷ DE50).' },
    { id: 'pd-t22', s: 'seguridad', f: 'Fármacos de índice terapéutico estrecho', b: ['Warfarina', 'Litio', 'Digoxina', 'Fenitoína, carbamazepina, valproato', 'Teofilina', 'Vancomicina y aminoglucósidos', 'Ciclosporina, tacrolimus'] },
    { id: 'pd-t23', s: 'tolerancia', f: 'Diferencia entre tolerancia y taquifilaxia', b: 'Tolerancia: pérdida gradual del efecto (días a semanas). Taquifilaxia: pérdida rápida (minutos a horas).' },
    { id: 'pd-t24', s: 'tolerancia', f: 'Ejemplos de taquifilaxia', b: 'Nitratos, efedrina, tiramina, desmopresina.' },
    { id: 'pd-t25', s: 'tolerancia', f: '¿Cómo se evita la tolerancia a nitratos?', b: 'Con un intervalo libre de nitrato de 8 a 12 horas al día.' },
    { id: 'pd-t26', s: 'tolerancia', f: 'Efectos de los opioides a los que no hay tolerancia', b: 'Estreñimiento y miosis.' },
    { id: 'pd-t27', s: 'tolerancia', f: 'Fármacos con rebote al suspender de golpe', b: ['β-bloqueadores: taquicardia, angina, infarto', 'Clonidina: crisis hipertensiva', 'Corticoides: insuficiencia suprarrenal', 'Benzodiacepinas: ansiedad, convulsiones'] },
    { id: 'pd-t28', s: 'ram', f: 'Definición de reacción adversa a medicamento', b: 'Respuesta nociva y no intencionada que ocurre a dosis normales.' },
    { id: 'pd-t29', s: 'ram', f: 'Clasificación de RAM de la A a la F', b: ['A: aumentada (dosis-dependiente)', 'B: bizarra (alérgica, idiosincrásica)', 'C: crónica', 'D: diferida (teratogenia)', 'E: fin del tratamiento (abstinencia)', 'F: falla terapéutica'] },
    { id: 'pd-t30', s: 'ram', f: '¿Cuál es el tipo de RAM más frecuente?', b: 'Tipo A (aumentada): unas 80% de las RAM.' },
    { id: 'pd-t31', s: 'ram', f: 'Gell y Coombs: tipos y ejemplo farmacológico', b: ['I (IgE): anafilaxia por penicilina', 'II (citotóxica): anemia hemolítica por metildopa', 'III (inmunocomplejos): enfermedad del suero', 'IV (linfocitos T): Stevens-Johnson, dermatitis de contacto'] },
    { id: 'pd-t32', s: 'ram', f: 'Fármacos que causan Stevens-Johnson con más frecuencia', b: ['Alopurinol', 'Carbamazepina, lamotrigina, fenitoína', 'Sulfonamidas', 'Nevirapina', 'AINE tipo oxicam'] },
    { id: 'pd-t33', s: 'ram', f: 'Diferencia entre Stevens-Johnson y necrólisis epidérmica tóxica', b: 'Stevens-Johnson: menos del 10% de superficie con desprendimiento. Necrólisis: más del 30%. Entre 10 y 30%: superposición.' },
    { id: 'pd-t34', s: 'ram', f: 'Prueba genética antes de dar abacavir', b: 'HLA-B*5701 (riesgo de hipersensibilidad grave).' },
    { id: 'pd-t35', s: 'ram', f: '¿Cómo se evita la reacción por infusión de vancomicina?', b: 'Infundirla lento, en al menos 60 minutos. No es alergia por IgE.' },
    { id: 'pd-t36', s: 'farmacovigilancia', f: 'NOM de farmacovigilancia en México', b: 'NOM-220-SSA1-2016. Las notificaciones van a la COFEPRIS (Centro Nacional de Farmacovigilancia).' },
    { id: 'pd-t37', s: 'farmacovigilancia', f: 'Categorías del algoritmo de Naranjo', b: ['Cierta: 9 o más', 'Probable: 5 a 8', 'Posible: 1 a 4', 'Dudosa: 0 o menos'] },
    { id: 'pd-t38', s: 'farmacovigilancia', f: '¿Cuándo una RAM es grave?', b: 'Si causa muerte, pone en riesgo la vida, requiere o prolonga hospitalización, deja discapacidad o causa una anomalía congénita.' },
    { id: 'pd-t39', s: 'farmacovigilancia', f: '¿Qué es un ESAVI?', b: 'Evento supuestamente atribuible a la vacunación o inmunización.' }
  ],

  quiz: [
    { id: 'pd-q1', q: 'El fármaco A logra el efecto máximo con 1 mg y el B con 10 mg; ambos alcanzan el mismo efecto máximo. Entonces:', o: ['A es más eficaz', 'A es más potente', 'B es más eficaz', 'Son iguales en todo'], r: 1, exp: 'Mismo efecto máximo = misma eficacia. A necesita menos dosis: es más potente.' },
    { id: 'pd-q2', q: 'Un antagonista competitivo:', o: ['Baja el efecto máximo del agonista', 'Desplaza la curva a la derecha sin bajar el máximo', 'Se une de forma covalente', 'Activa parcialmente el receptor'], r: 1, exp: 'Compite por el mismo sitio de forma reversible: con más agonista se recupera el máximo.' },
    { id: 'pd-q3', q: '¿Cuál de estos es un agonista parcial?', o: ['Morfina', 'Naloxona', 'Buprenorfina', 'Fentanilo'], r: 2, exp: 'La buprenorfina es agonista parcial μ con alta afinidad. Morfina y fentanilo son agonistas completos; naloxona es antagonista.' },
    { id: 'pd-q4', q: 'Los receptores α1, M3 y H1 se acoplan a:', o: ['Gs', 'Gi', 'Gq', 'Canal iónico'], r: 2, exp: 'Gq activa la fosfolipasa C: IP3 libera calcio y DAG activa la proteína cinasa C. Por eso contraen el músculo liso.' },
    { id: 'pd-q5', q: 'La protamina revierte la heparina por antagonismo:', o: ['Competitivo', 'Fisiológico', 'Químico', 'No competitivo'], r: 2, exp: 'La protamina, con carga positiva, se une a la heparina (negativa) y la neutraliza directamente.' },
    { id: 'pd-q6', q: 'La anafilaxia por penicilina es una reacción tipo:', o: ['I de Gell y Coombs', 'II', 'III', 'IV'], r: 0, exp: 'Mediada por IgE y mastocitos, en minutos.' },
    { id: 'pd-q7', q: 'La enfermedad del suero después de un antiveneno es una reacción tipo:', o: ['I', 'II', 'III', 'IV'], r: 2, exp: 'Inmunocomplejos que se depositan en vasos y articulaciones: fiebre, exantema, artralgias a los 7 a 14 días.' },
    { id: 'pd-q8', q: 'Según Naranjo, un puntaje de 6 corresponde a una RAM:', o: ['Cierta', 'Probable', 'Posible', 'Dudosa'], r: 1, exp: 'Probable: 5 a 8. Cierta: 9 o más. Posible: 1 a 4. Dudosa: 0 o menos.' },
    { id: 'pd-q9', q: 'La hipoglucemia por exceso de insulina es una RAM tipo:', o: ['A', 'B', 'C', 'E'], r: 0, exp: 'Es la exageración del efecto conocido y depende de la dosis: tipo A.' },
    { id: 'pd-q10', q: 'Los receptores de los glucocorticoides son:', o: ['Canales iónicos', 'Acoplados a proteína G', 'Tirosina cinasa', 'Intracelulares'], r: 3, exp: 'Son receptores nucleares: el complejo regula la transcripción de genes. Por eso su efecto tarda horas.' },
    { id: 'pd-q11', q: 'La pérdida de efecto de la nitroglicerina en parche continuo se evita con:', o: ['Subir la dosis cada semana', 'Un intervalo libre de nitrato de 8 a 12 horas', 'Agregar un β-bloqueador', 'Cambiar a vía oral'], r: 1, exp: 'La tolerancia a nitratos aparece en horas a días; el periodo libre (retirar el parche en la noche) la previene.' },
    { id: 'pd-q12', q: 'En la NOM-220-SSA1-2016, ¿quién debe notificar una sospecha de reacción adversa?', o: ['Solo el laboratorio fabricante', 'Solo el médico especialista', 'Cualquier profesional de la salud', 'Solo el paciente'], r: 2, exp: 'Todo profesional de la salud debe notificar, aun cuando sea solo una sospecha. Los pacientes también pueden hacerlo.' }
  ],

  casosBanco: ['fc5', 'fc6'],
  casos: [
    { id: 'pd-c1', caso: 'Hombre de 55 años con angina estable usa nitroglicerina en parche las 24 horas. Al mes refiere que el dolor volvió con el mismo esfuerzo de antes.',
      q: '¿Qué explica la pérdida de efecto y qué se recomienda?', o: ['Resistencia por mutación del receptor; cambiar a ranolazina', 'Tolerancia a nitratos; retirar el parche 8 a 12 horas al día', 'Interacción con la aspirina; suspenderla', 'Inducción enzimática; duplicar la dosis'], r: 1,
      exp: 'La exposición continua a nitratos agota los grupos sulfhidrilo necesarios para liberar óxido nítrico y activa mecanismos contrarreguladores. Un intervalo libre diario (habitualmente nocturno) restaura el efecto.',
      perla: 'Nunca combinar nitratos con inhibidores de la fosfodiesterasa 5 (sildenafil): hipotensión grave.', ref: 'Katzung, cap. 12' },
    { id: 'pd-c2', caso: 'Mujer de 40 años inicia alopurinol por gota. A las 3 semanas tiene fiebre, ardor ocular y lesiones en diana con ampollas y erosiones en boca y genitales que afectan el 8% de la superficie corporal.',
      q: '¿Cuál es el diagnóstico y la primera medida?', o: ['Urticaria; antihistamínico y continuar', 'Síndrome de Stevens-Johnson; suspender el alopurinol de inmediato', 'Eritema multiforme menor; esteroide tópico', 'Necrólisis epidérmica tóxica; reducir la dosis'], r: 1,
      exp: 'Menos del 10% de desprendimiento con afección de mucosas es Stevens-Johnson, una reacción tipo IV. Lo que más cambia el pronóstico es suspender pronto el fármaco causal. Se maneja como un quemado, en unidad especializada.',
      perla: 'El alopurinol es la causa más frecuente en muchos registros; el riesgo sube con HLA-B*5801 y con insuficiencia renal.', ref: 'Goodman & Gilman, cap. 4' },
    { id: 'pd-c3', caso: 'Paciente de 30 años recibe vancomicina IV en 15 minutos. Presenta rubor intenso y prurito en cara, cuello y tórax, con PA estable. No tiene alergias previas.',
      q: '¿Cuál es la conducta correcta?', o: ['Etiquetarlo como alérgico y no volver a usarla', 'Detener la infusión y reiniciarla más lenta, en al menos 60 minutos, con antihistamínico si es necesario', 'Dar adrenalina IM', 'Cambiar a vancomicina oral'], r: 1,
      exp: 'Es una reacción por infusión: la vancomicina libera histamina directamente de los mastocitos, sin IgE. No contraindica el fármaco; se previene con una infusión lenta.',
      perla: 'Antes se llamaba "síndrome del hombre rojo".', ref: 'Goodman & Gilman, cap. 4 y 59' },
    { id: 'pd-c4', caso: 'Mujer de 50 años toma propranolol desde hace años por temblor esencial. Lo suspende de golpe porque "ya no tiembla". Dos días después llega con dolor torácico opresivo, taquicardia y PA de 170/100 mmHg.',
      q: '¿Qué mecanismo explica el cuadro?', o: ['Taquifilaxia', 'Regulación a la alta de receptores β con rebote adrenérgico', 'Reacción tipo B', 'Interacción farmacocinética'], r: 1,
      exp: 'El bloqueo crónico aumenta el número de receptores β. Al suspender de golpe, las catecolaminas actúan sobre más receptores: taquicardia, hipertensión, angina e incluso infarto. Los β-bloqueadores se retiran en 1 a 2 semanas.',
      perla: 'Es una RAM tipo E (de fin de tratamiento).', ref: 'Katzung, cap. 2 y 10' },
    { id: 'pd-c5', caso: 'Hombre de 60 años con anemia hemolítica con Coombs directo positivo. Toma alfametildopa desde hace 6 meses.',
      q: '¿Qué tipo de reacción de hipersensibilidad es?', o: ['Tipo I', 'Tipo II', 'Tipo III', 'Tipo IV'], r: 1,
      exp: 'Los anticuerpos IgG se dirigen contra antígenos del eritrocito: hipersensibilidad tipo II (citotóxica). Se resuelve al suspender el fármaco.',
      perla: 'Hasta 20% de quienes toman metildopa tienen Coombs positivo, pero menos del 1% hace hemólisis.', ref: 'Goodman & Gilman, cap. 4' }
  ]
};
