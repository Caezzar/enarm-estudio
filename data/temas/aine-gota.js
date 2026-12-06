/* Tema: AINE, paracetamol y gota.
   Fuentes: Katzung, 16.ª ed., cap. 36; Goodman & Gilman, 14.ª ed., cap. 38; GPC gota y dolor CENETEC. */
window.TEMAS = window.TEMAS || {};
window.TEMAS['aine-gota'] = {
  id: 'aine-gota', modulo: 'm3', nombre: 'AINE, paracetamol y gota', color: '#f76707',
  intro: 'Todo sale de una sola enzima: la ciclooxigenasa. La COX-1 protege el estómago y hace que las plaquetas se agreguen; la COX-2 genera la inflamación. Bloquear las dos quita dolor pero úlcera el estómago y daña el riñón; bloquear solo la COX-2 cuida el estómago pero trombosa. En gota, lo urgente es antiinflamar y lo crónico es bajar el ácido úrico, nunca al mismo tiempo sin profilaxis.',
  mapa: { centro: 'AINE, paracetamol y gota', sub: 'Una enzima, dos isoformas', ramas: [
    { t: 'Las dos COX', s: 'de ahí sale todo', c: '#f76707', hijos: ['**COX-1**: moco gástrico, flujo renal, tromboxano A2 plaquetario', '**COX-2**: inducible, inflamación, prostaciclina endotelial', 'Bloquear COX-1 → úlcera y sangrado', 'Bloquear solo COX-2 → riesgo trombótico'] },
    { t: 'AINE', s: 'antiinflamatorio, analgésico, antipirético', c: '#e8590c', hijos: ['**Aspirina**: inhibición **irreversible**, 7 a 10 días', '**Ketorolaco**: potente, máximo 5 días', '**Indometacina**: cierre del conducto arterioso', '**Celecoxib**: selectivo COX-2, menos gástrico'] },
    { t: 'Riesgos', s: 'lo que preguntan', c: '#e03131', hijos: ['**Gástrico**: úlcera y sangrado → inhibidor de bomba', '**Renal**: lesión aguda, sobre todo con IECA y diurético', '**Cardiovascular**: todos menos la aspirina', '**Asma por aspirina** y síndrome de Reye'] },
    { t: 'Paracetamol', s: 'ni antiinflamatorio ni gástrico', c: '#2f9e44', hijos: ['Analgésico y antipirético; **no** antiinflamatorio', 'Seguro en embarazo, úlcera y asma', 'Máximo 4 g al día (3 g en hepatopatía o alcoholismo)', 'Sobredosis: **N-acetilcisteína**'] },
    { t: 'Gota', s: 'agudo y crónico, nunca igual', c: '#9c36b5', hijos: ['**Agudo**: AINE, colchicina o esteroide', '**Crónico**: alopurinol o febuxostat', 'Nunca iniciar hipouricemiante sin profilaxis', 'Alopurinol: hipersensibilidad grave (HLA-B*5801)'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 36',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 38',
    'GPC Diagnóstico y tratamiento de la gota, CENETEC'
  ],
  secciones: [
    { id: 'cox', titulo: 'Las dos ciclooxigenasas y los AINE',
      esencial: 'Los AINE inhiben la ciclooxigenasa y con ella la síntesis de prostaglandinas. La COX-1 es constitutiva: produce el moco gástrico, mantiene el flujo renal y genera el tromboxano A2 que agrega las plaquetas. La COX-2 es inducible por la inflamación. Todo el perfil de riesgo de un AINE se deduce de cuál bloquea más.',
      bloques: [
        { fig: 'coxAine', pie: 'La cascada del ácido araquidónico: qué hace cada isoforma de la COX y dónde actúa cada fármaco.' },
        { tabla: { cab: ['Isoforma', 'Dónde está y qué hace', 'Qué pasa al bloquearla'], filas: [
          ['COX-1', 'Constitutiva: estómago (moco y bicarbonato), riñón (vasodilatación de la arteriola aferente), plaquetas (**tromboxano A2**)', 'Úlcera y sangrado digestivo, lesión renal aguda, inhibición de la agregación plaquetaria'],
          ['COX-2', 'Inducible en la inflamación; también constitutiva en riñón y endotelio (**prostaciclina**, antiagregante y vasodilatadora)', 'Efecto antiinflamatorio deseado; al perder la prostaciclina sin tocar el tromboxano, **aumenta el riesgo trombótico**']
        ] } },
        { ficha: { t: 'AINE', sub: 'Ibuprofeno, naproxeno, diclofenaco, ketorolaco, indometacina, celecoxib', ic: 'pastilla', c: '#e8590c', org: ['estomago', 'rinon', 'corazon'], filas: [
          ['Mecanismo', 'Inhiben la ciclooxigenasa: menos prostaglandinas. La aspirina lo hace de forma **irreversible** (acetilación); los demás, de forma reversible'],
          ['Qué consiguen', '**Analgesia, antipiresis y antiinflamación**; la aspirina en dosis bajas, antiagregación'],
          ['Efectos adversos', '**Gastropatía** (dispepsia, úlcera, sangrado), **lesión renal aguda** y retención de sodio, **riesgo cardiovascular**, hipertensión, hipersensibilidad y broncoespasmo, hepatotoxicidad'],
          ['Contraindicaciones', 'Úlcera activa, enfermedad renal crónica avanzada, insuficiencia cardiaca descompensada, **tercer trimestre del embarazo** (cierre del conducto arterioso y oligohidramnios), triada de aspirina'],
          ['Ojo', 'Nunca se combinan dos AINE: se suma la toxicidad sin ganar analgesia']
        ] } },
        { tabla: { cab: ['AINE', 'Lo que lo distingue'], filas: [
          ['Aspirina', 'Inhibición **irreversible**: su efecto antiagregante dura toda la vida de la plaqueta (7 a 10 días). Dosis baja antiagrega; dosis alta es antiinflamatoria. Produce **síndrome de Reye** en niños con infección viral y, en intoxicación, alcalosis respiratoria seguida de acidosis metabólica'],
          ['Ibuprofeno', 'El más usado; mejor perfil gástrico entre los no selectivos. Si se toma junto con aspirina, puede interferir con su efecto antiagregante'],
          ['Naproxeno', 'Vida media larga, dos tomas al día; es el de **menor riesgo cardiovascular** entre los no selectivos'],
          ['Diclofenaco', 'Potente, pero el de **mayor riesgo cardiovascular** y hepatotoxicidad entre los clásicos'],
          ['Ketorolaco', 'Muy potente por vía parenteral, comparable a opioides en dolor agudo; **máximo 5 días** por riesgo de sangrado y daño renal'],
          ['Indometacina', 'Muy potente; de elección en la **pericarditis** y para el **cierre del conducto arterioso** en el recién nacido. Mucha toxicidad digestiva y del sistema nervioso central'],
          ['Celecoxib', '**Selectivo COX-2**: mucho menos daño gástrico y no afecta las plaquetas; riesgo cardiovascular y renal persisten. Es sulfonamida'],
          ['Metamizol', 'Buen analgésico y antipirético, muy usado en México; riesgo de **agranulocitosis** e hipotensión intravenosa']
        ] } },
        { ojo: 'La **tríada de aspirina** (asma, poliposis nasal e intolerancia a AINE) ocurre porque al bloquear la COX el ácido araquidónico se desvía a la vía de la lipooxigenasa y se produce un exceso de leucotrienos. En esos pacientes se usa paracetamol o un coxib con precaución, y el tratamiento de fondo incluye antileucotrienos como montelukast.' },
        { mnemo: 'La **triple amenaza renal**: AINE más **IECA o ARA II** más **diurético** es la combinación que más lesión renal aguda produce, porque se bloquean a la vez la vasodilatación aferente (prostaglandinas), la constricción eferente (angiotensina II) y el volumen. En el anciano deshidratado basta con una dosis.' }
      ] },
    { id: 'seguridad', titulo: 'Cómo usarlos sin hacer daño, y el paracetamol',
      esencial: 'Antes de prescribir un AINE hay que mirar tres cosas: estómago (edad, úlcera previa, anticoagulantes, esteroides), riñón (filtrado, volumen, IECA y diuréticos) y corazón (cardiopatía isquémica, insuficiencia cardiaca). El paracetamol no es antiinflamatorio, pero es el analgésico más seguro en casi todos esos escenarios.',
      bloques: [
        { flujo: [
          { e: 'Paso 1', t: '¿Hace falta un AINE?', d: 'Si no hay inflamación, el paracetamol suele bastar y es más seguro. En dolor musculoesquelético localizado, un AINE tópico tiene mucha menos toxicidad sistémica.', c: '#2f9e44' },
          { e: 'Paso 2', t: 'Evaluar el riesgo gástrico', d: 'Mayor de 65 años, úlcera o sangrado previo, uso de esteroide, anticoagulante o antiagregante: agregar inhibidor de bomba de protones o elegir celecoxib.', c: '#0c8599' },
          { e: 'Paso 3', t: 'Evaluar riñón y corazón', d: 'Filtrado bajo, deshidratación, IECA o ARA II con diurético, insuficiencia cardiaca o cardiopatía isquémica: evitar el AINE o usar naproxeno, dosis mínima y el menor tiempo posible.', c: '#f59f00' },
          { e: 'Paso 4', t: 'Dosis mínima, tiempo mínimo', d: 'Nunca dos AINE juntos, revisar presión arterial y función renal, y reevaluar la necesidad en cada consulta.', c: '#e8590c' }
        ] },
        { ficha: { t: 'Paracetamol (acetaminofén)', sub: 'Analgésico y antipirético, no antiinflamatorio', ic: 'pastilla', c: '#2f9e44', org: ['higado'], filas: [
          ['Mecanismo', 'Inhibición central de la COX, con poca acción periférica: no es antiinflamatorio ni antiagregante'],
          ['Por qué se elige', 'Primera opción en **embarazo, lactancia, úlcera, asma por aspirina, enfermedad renal y niños**; es el antipirético de elección en el niño'],
          ['Dosis máxima', '**4 g al día** en el adulto sano; **3 g o menos** en hepatopatía, alcoholismo, desnutrición o bajo peso'],
          ['Toxicidad', 'Su metabolito **NAPQI** agota el glutatión y produce **necrosis hepática centrolobulillar**; la hepatotoxicidad se potencia con alcohol, ayuno e inductores enzimáticos'],
          ['Antídoto', '**N-acetilcisteína**, lo más temprano posible (idealmente en las primeras 8 a 10 horas); la decisión se guía por el **nomograma de Rumack-Matthew**']
        ] } },
        { ojo: 'En la intoxicación por paracetamol el paciente puede estar **asintomático las primeras 24 horas** y empezar con dolor en hipocondrio derecho y elevación de transaminasas al segundo o tercer día. Esperar a que tenga síntomas para dar N-acetilcisteína es el error que cuesta el hígado. Ojo con las presentaciones combinadas de paracetamol con opioide o antigripales: es una vía frecuente de sobredosis involuntaria.' },
        { ul: [
          'Los **AINE tópicos** (diclofenaco gel) son una buena opción en osteoartrosis de rodilla o mano en el anciano: eficacia razonable con mínima absorción sistémica.',
          'En el **tercer trimestre del embarazo** los AINE están contraindicados: cierre prematuro del conducto arterioso, oligohidramnios y disfunción renal fetal. El analgésico de elección es el paracetamol.',
          'Los AINE **suben la presión arterial** y reducen el efecto de los antihipertensivos, salvo los calcioantagonistas.',
          'La **aspirina está contraindicada en niños** con cuadro viral por el síndrome de Reye; se exceptúa la enfermedad de Kawasaki.'
        ] }
      ] },
    { id: 'gota', titulo: 'Gota: el ataque agudo y el tratamiento de fondo',
      esencial: 'En el ataque agudo se antiinflama: AINE, colchicina o esteroide, según las comorbilidades. El tratamiento de fondo baja el ácido úrico con alopurinol o febuxostat, con meta menor de 6 mg/dL, y siempre con profilaxis antiinflamatoria durante los primeros meses porque bajar el urato rápido desencadena ataques.',
      bloques: [
        { tabla: { cab: ['Ataque agudo', 'Cuándo lo eliges', 'Precauciones'], filas: [
          ['AINE (naproxeno, indometacina)', 'Paciente joven sin comorbilidad; es la opción más usada', 'Evitar en falla renal, úlcera, insuficiencia cardiaca y anticoagulación'],
          ['Colchicina', 'Cuando el AINE está contraindicado; mejor en las primeras 24 a 36 horas', '**Diarrea** dosis-dependiente; ajustar en falla renal y hepática. Interacción grave con **claritromicina, ciclosporina y verapamilo** (inhibidores de CYP3A4 y glicoproteína P)'],
          ['Esteroide (prednisona oral o intraarticular)', 'Falla renal, úlcera, anticoagulado, anciano, o una sola articulación afectada', 'Hay que descartar artritis séptica antes de inyectar; vigilar glucosa en el diabético'],
          ['Inhibidores de IL-1 (anakinra, canakinumab)', 'Casos refractarios con contraindicación a todo lo demás', 'Costo y riesgo de infección']
        ] } },
        { tabla: { cab: ['Tratamiento de fondo', 'Mecanismo', 'Cuándo y cuidados'], filas: [
          ['Alopurinol', 'Inhibe la **xantina oxidasa**: menos producción de urato', 'Primera línea. Se inicia en dosis baja y se titula a meta (< 6 mg/dL). **Hipersensibilidad grave** (Stevens-Johnson, DRESS), más en asiáticos con **HLA-B*5801** y en falla renal. Interacción con **azatioprina y mercaptopurina**: aumenta su toxicidad'],
          ['Febuxostat', 'Inhibe la xantina oxidasa (no purínico)', 'Alternativa si hay intolerancia al alopurinol o falla renal; alerta de **mortalidad cardiovascular** en pacientes con cardiopatía'],
          ['Probenecid', '**Uricosúrico**: inhibe la reabsorción tubular de urato', 'Solo si la excreción de urato es baja y no hay litiasis ni falla renal; requiere buena hidratación'],
          ['Pegloticasa', 'Uricasa recombinante: degrada el urato', 'Gota tofácea grave refractaria; infusión, riesgo de anafilaxia y contraindicada en deficiencia de G6PD'],
          ['Losartán y fenofibrato', 'Efecto uricosúrico modesto', 'Útiles como antihipertensivo o hipolipemiante en el paciente con gota']
        ] } },
        { ojo: 'Dos reglas que el examen pregunta sin falta: **no se inicia ni se suspende el hipouricemiante durante el ataque agudo** si el paciente no lo tomaba (si ya lo tomaba, no se suspende); y al iniciarlo se da **profilaxis con colchicina en dosis baja o AINE durante 3 a 6 meses**, porque la movilización de los cristales desencadena ataques.' },
        { mnemo: 'Los fármacos que **suben el ácido úrico**: **tiazidas y diuréticos de asa**, **aspirina en dosis baja**, **ciclosporina y tacrolimús**, **pirazinamida y etambutol**, **levodopa** y el **alcohol**. Si un paciente con gota necesita antihipertensivo, el **losartán** es buena idea; si necesita hipolipemiante, el **fenofibrato**.' },
        { ul: [
          'El diagnóstico de certeza es el **cristal de urato monosódico** en el líquido articular: agujas con **birrefringencia negativa**. En el seudogota (pirofosfato de calcio) los cristales son romboidales con birrefringencia positiva.',
          'El ácido úrico puede estar **normal durante el ataque**: un valor normal no descarta gota.',
          'Siempre hay que **descartar artritis séptica** ante una monoartritis aguda: la fiebre y el aspecto del líquido no bastan, se hace tinción y cultivo.',
          'Medidas no farmacológicas: bajar de peso, limitar alcohol (sobre todo cerveza), carnes rojas, vísceras, mariscos y bebidas con fructosa; la leche baja en grasa y el café tienen efecto protector.'
        ] }
      ] }
  ],

  tarjetas: [
    { id: 'ag2-t1', s: 'cox', f: '¿Qué hace la COX-1 y qué ocurre al bloquearla?', b: 'Es constitutiva: produce moco gástrico, mantiene el flujo renal y genera el tromboxano A2 plaquetario. Al bloquearla aparecen úlcera y sangrado, lesión renal aguda e inhibición de la agregación plaquetaria.' },
    { id: 'ag2-t2', s: 'cox', f: '¿Por qué los inhibidores selectivos de COX-2 aumentan el riesgo trombótico?', b: 'Porque reducen la prostaciclina endotelial (antiagregante y vasodilatadora) sin inhibir el tromboxano A2 plaquetario, que depende de COX-1: el balance queda a favor de la trombosis.' },
    { id: 'ag2-t3', s: 'cox', f: '¿Qué distingue a la aspirina del resto de los AINE?', b: 'Inhibe la COX de forma irreversible por acetilación: su efecto antiagregante dura toda la vida de la plaqueta, 7 a 10 días. Los demás AINE son inhibidores reversibles.' },
    { id: 'ag2-t4', s: 'cox', f: '¿Qué AINE tiene menor y cuál mayor riesgo cardiovascular?', b: 'Menor: naproxeno. Mayor: diclofenaco (y los coxibs). La aspirina en dosis baja es la excepción: protege.' },
    { id: 'ag2-t5', s: 'cox', f: '¿Cuál es el límite de uso del ketorolaco y por qué?', b: 'Máximo 5 días, por riesgo de sangrado digestivo, lesión renal aguda e inhibición plaquetaria. Es muy potente por vía parenteral.' },
    { id: 'ag2-t6', s: 'cox', f: '¿Para qué se usa la indometacina de forma particular?', b: 'Para el cierre farmacológico del conducto arterioso en el recién nacido y en la pericarditis aguda. Es muy potente pero muy tóxica.' },
    { id: 'ag2-t7', s: 'cox', f: '¿Qué es la tríada de aspirina y por qué ocurre?', b: 'Asma, poliposis nasal e intolerancia a AINE. Al bloquear la COX, el ácido araquidónico se desvía a la lipooxigenasa y aumentan los leucotrienos, que broncoconstriñen.' },
    { id: 'ag2-t8', s: 'cox', f: '¿Qué es el síndrome de Reye?', b: 'Encefalopatía y falla hepática aguda en niños con infección viral (influenza, varicela) expuestos a aspirina. Por eso la aspirina está contraindicada en niños, salvo en la enfermedad de Kawasaki.' },
    { id: 'ag2-t9', s: 'cox', f: '¿Cuál es el efecto adverso temido del metamizol?', b: 'La agranulocitosis. También puede causar hipotensión grave por vía intravenosa rápida.' },
    { id: 'ag2-t10', s: 'cox', f: '¿Qué ocurre en la intoxicación por aspirina?', b: 'Primero alcalosis respiratoria por hiperventilación central y después acidosis metabólica con anión gap elevado, con tinnitus, fiebre y confusión. El manejo incluye alcalinizar la orina con bicarbonato y hemodiálisis si es grave.' },
    { id: 'ag2-t11', s: 'seguridad', f: '¿Cuál es la combinación que más lesión renal aguda produce?', b: 'AINE más IECA o ARA II más diurético: se bloquean a la vez la vasodilatación aferente, la constricción eferente y el volumen. En el anciano deshidratado basta una dosis.' },
    { id: 'ag2-t12', s: 'seguridad', f: '¿Quién necesita protección gástrica al tomar un AINE?', b: ['Mayores de 65 años', 'Úlcera o sangrado digestivo previo', 'Uso concomitante de esteroide, anticoagulante o antiagregante', 'Dosis altas o uso prolongado', 'Infección por Helicobacter pylori'] },
    { id: 'ag2-t13', s: 'seguridad', f: '¿Por qué los AINE están contraindicados en el tercer trimestre?', b: 'Por cierre prematuro del conducto arterioso, oligohidramnios y disfunción renal fetal. El analgésico de elección en el embarazo es el paracetamol.' },
    { id: 'ag2-t14', s: 'seguridad', f: '¿Cuál es la dosis máxima de paracetamol?', b: '4 g al día en el adulto sano; 3 g o menos en hepatopatía, alcoholismo, desnutrición o bajo peso. Ojo con las presentaciones combinadas.' },
    { id: 'ag2-t15', s: 'seguridad', f: '¿Cuál es el mecanismo de la hepatotoxicidad del paracetamol?', b: 'Su metabolito NAPQI agota las reservas de glutatión y produce necrosis hepática centrolobulillar. El alcohol, el ayuno y los inductores enzimáticos aumentan el riesgo.' },
    { id: 'ag2-t16', s: 'seguridad', f: '¿Cuál es el antídoto del paracetamol y cuándo se da?', b: 'N-acetilcisteína, que repone el glutatión. Lo más temprano posible, idealmente en las primeras 8 a 10 horas; la decisión se guía con el nomograma de Rumack-Matthew.' },
    { id: 'ag2-t17', s: 'seguridad', f: '¿Por qué es peligrosa la intoxicación por paracetamol en las primeras horas?', b: 'Porque el paciente está asintomático: los síntomas y la elevación de transaminasas aparecen al segundo o tercer día, cuando el antídoto ya es menos eficaz.' },
    { id: 'ag2-t18', s: 'seguridad', f: '¿Por qué el paracetamol no es antiinflamatorio?', b: 'Porque su inhibición de la COX es sobre todo central y débil en los tejidos periféricos inflamados. Tampoco es antiagregante ni daña la mucosa gástrica.' },
    { id: 'ag2-t19', s: 'seguridad', f: '¿Cuándo son útiles los AINE tópicos?', b: 'En dolor musculoesquelético localizado y osteoartrosis de rodilla o mano, especialmente en el anciano: eficacia razonable con mínima absorción sistémica.' },
    { id: 'ag2-t20', s: 'seguridad', f: '¿Cómo interfieren los AINE con los antihipertensivos?', b: 'Retienen sodio y agua y reducen las prostaglandinas vasodilatadoras, lo que sube la presión y disminuye el efecto de diuréticos, IECA, ARA II y β-bloqueadores. Los calcioantagonistas se afectan menos.' },
    { id: 'ag2-t21', s: 'gota', f: '¿Cuáles son las opciones para el ataque agudo de gota?', b: ['AINE como naproxeno o indometacina', 'Colchicina, mejor en las primeras 24 a 36 horas', 'Esteroide oral o intraarticular', 'Inhibidores de IL-1 en casos refractarios'] },
    { id: 'ag2-t22', s: 'gota', f: '¿Cuándo eliges esteroide en lugar de AINE en el ataque de gota?', b: 'En falla renal, úlcera o sangrado previo, anticoagulación, insuficiencia cardiaca y en el anciano; si está afectada una sola articulación grande, la inyección intraarticular es excelente opción.' },
    { id: 'ag2-t23', s: 'gota', f: '¿Cuál es el efecto adverso y las interacciones clave de la colchicina?', b: 'Diarrea dosis-dependiente. Interacciones graves con claritromicina, ciclosporina y verapamilo (inhiben CYP3A4 y glicoproteína P); requiere ajuste en falla renal y hepática.' },
    { id: 'ag2-t24', s: 'gota', f: '¿Cuál es el mecanismo del alopurinol y su meta terapéutica?', b: 'Inhibe la xantina oxidasa y reduce la producción de urato. Meta: ácido úrico menor de 6 mg/dL (menor de 5 si hay tofos).' },
    { id: 'ag2-t25', s: 'gota', f: '¿Cuáles son los riesgos del alopurinol?', b: 'Síndrome de hipersensibilidad grave con Stevens-Johnson o DRESS, más frecuente con HLA-B*5801 (población asiática) y en falla renal; aumenta la toxicidad de azatioprina y mercaptopurina.' },
    { id: 'ag2-t26', s: 'gota', f: '¿Por qué se da profilaxis al iniciar un hipouricemiante?', b: 'Porque la movilización de los cristales al bajar el urato desencadena ataques. Se usa colchicina en dosis baja o un AINE durante 3 a 6 meses.' },
    { id: 'ag2-t27', s: 'gota', f: '¿Se suspende el alopurinol durante un ataque agudo?', b: 'No: si el paciente ya lo tomaba, se mantiene y se trata el ataque. Si no lo tomaba, se inicia después, una vez resuelto o con profilaxis adecuada.' },
    { id: 'ag2-t28', s: 'gota', f: '¿Qué fármacos elevan el ácido úrico?', b: ['Tiazidas y diuréticos de asa', 'Aspirina en dosis baja', 'Ciclosporina y tacrolimús', 'Pirazinamida y etambutol', 'Levodopa', 'Alcohol'] },
    { id: 'ag2-t29', s: 'gota', f: '¿Qué antihipertensivo e hipolipemiante convienen en el paciente con gota?', b: 'Losartán y fenofibrato, que tienen efecto uricosúrico modesto. Se evitan las tiazidas.' },
    { id: 'ag2-t30', s: 'gota', f: '¿Cómo se confirma el diagnóstico de gota?', b: 'Con cristales de urato monosódico en el líquido articular: agujas con birrefringencia negativa. El ácido úrico sérico puede ser normal durante el ataque.' },
    { id: 'ag2-t31', s: 'gota', f: '¿Qué hay que descartar siempre en una monoartritis aguda?', b: 'Artritis séptica: se hace artrocentesis con tinción de Gram, cultivo y conteo celular. Es una urgencia y puede coexistir con la gota.' },
    { id: 'ag2-t32', s: 'gota', f: '¿Cuáles son las medidas no farmacológicas en la gota?', b: 'Pérdida de peso, limitar alcohol (sobre todo cerveza), carnes rojas, vísceras, mariscos y bebidas con fructosa. La leche baja en grasa y el café tienen efecto protector.' }
  ],

  quiz: [
    { id: 'ag2-q1', q: 'El efecto antiagregante prolongado de la aspirina se explica por:', o: ['Su vida media larga', 'La inhibición irreversible de la COX plaquetaria', 'Su unión a proteínas plasmáticas', 'La inhibición de la COX-2'], r: 1, exp: 'La plaqueta no tiene núcleo y no puede sintetizar nueva enzima: el efecto dura los 7 a 10 días de su vida.' },
    { id: 'ag2-q2', q: 'Paciente de 72 años con hipertensión tratada con enalapril e hidroclorotiazida que toma naproxeno por lumbalgia. A los 4 días la creatinina sube de 0.9 a 2.3 mg/dL. El mecanismo es:', o: ['Nefritis intersticial alérgica', 'Lesión renal prerrenal por pérdida de la vasodilatación por prostaglandinas', 'Necrosis tubular aguda por el diurético', 'Obstrucción urinaria'], r: 1, exp: 'Es la triple amenaza renal: el AINE quita la vasodilatación aferente, el IECA la constricción eferente y el diurético el volumen.' },
    { id: 'ag2-q3', q: 'El AINE con menor riesgo cardiovascular entre los no selectivos es:', o: ['Diclofenaco', 'Naproxeno', 'Celecoxib', 'Ketorolaco'], r: 1, exp: 'Por eso se prefiere en pacientes con riesgo cardiovascular que requieren un AINE, siempre con protección gástrica si hace falta.' },
    { id: 'ag2-q4', q: 'Niño de 6 años con varicela y fiebre. ¿Qué antipirético está contraindicado?', o: ['Paracetamol', 'Aspirina', 'Ibuprofeno', 'Metamizol'], r: 1, exp: 'Por el riesgo de síndrome de Reye: encefalopatía y falla hepática. El antipirético de elección en el niño es el paracetamol.' },
    { id: 'ag2-q5', q: 'El antídoto de la intoxicación por paracetamol es:', o: ['N-acetilcisteína', 'Naloxona', 'Flumazenil', 'Bicarbonato de sodio'], r: 0, exp: 'Repone el glutatión necesario para neutralizar el NAPQI. Es más eficaz en las primeras 8 a 10 horas.' },
    { id: 'ag2-q6', q: 'Paciente con asma, poliposis nasal y broncoespasmo tras tomar ibuprofeno. El analgésico más seguro es:', o: ['Naproxeno', 'Aspirina en dosis baja', 'Paracetamol', 'Ketorolaco'], r: 2, exp: 'Es la tríada de aspirina, por desviación hacia la vía de los leucotrienos: se evitan todos los AINE no selectivos.' },
    { id: 'ag2-q7', q: 'Hombre de 50 años con ataque agudo de gota y creatinina de 2.8 mg/dL con úlcera gástrica previa. El tratamiento más adecuado es:', o: ['Indometacina', 'Prednisona oral o esteroide intraarticular', 'Alopurinol en dosis alta', 'Ketorolaco intramuscular'], r: 1, exp: 'Con falla renal y úlcera están contraindicados los AINE y la colchicina requiere ajuste: el esteroide es la mejor opción.' },
    { id: 'ag2-q8', q: 'Al iniciar alopurinol en un paciente con gota hay que:', o: ['Suspenderlo si aparece un ataque', 'Dar profilaxis con colchicina en dosis baja o AINE por 3 a 6 meses', 'Iniciar con la dosis máxima', 'Esperar a tener tofos'], r: 1, exp: 'La movilización de cristales al bajar el urato desencadena ataques; el alopurinol no se suspende si ya se estaba tomando.' },
    { id: 'ag2-q9', q: 'La interacción más peligrosa del alopurinol es con:', o: ['Metformina', 'Azatioprina o mercaptopurina', 'Omeprazol', 'Atorvastatina'], r: 1, exp: 'Al inhibir la xantina oxidasa se acumulan y producen mielosupresión grave: hay que reducir drásticamente su dosis o evitar la combinación.' },
    { id: 'ag2-q10', q: 'El diurético que eleva el ácido úrico y debe evitarse en la gota es:', o: ['Espironolactona', 'Hidroclorotiazida', 'Acetazolamida', 'Manitol'], r: 1, exp: 'Las tiazidas y los diuréticos de asa reducen la excreción de urato; en el paciente con gota se prefiere losartán.' },
    { id: 'ag2-q11', q: 'Los cristales de la gota en el líquido articular son:', o: ['Agujas con birrefringencia negativa', 'Romboidales con birrefringencia positiva', 'Esféricos sin birrefringencia', 'En forma de cruz de Malta'], r: 0, exp: 'Los romboidales con birrefringencia positiva corresponden al pirofosfato de calcio (seudogota).' },
    { id: 'ag2-q12', q: 'La principal limitación de la colchicina es:', o: ['Hepatotoxicidad', 'Diarrea y sus interacciones con inhibidores de CYP3A4', 'Agranulocitosis', 'Nefritis intersticial'], r: 1, exp: 'Claritromicina, ciclosporina y verapamilo elevan sus niveles y pueden causar toxicidad grave, incluida mielosupresión.' },
    { id: 'ag2-q13', q: 'En el tercer trimestre del embarazo los AINE están contraindicados por:', o: ['Teratogenia mayor', 'Cierre prematuro del conducto arterioso y oligohidramnios', 'Riesgo de aborto', 'Hipoglucemia neonatal'], r: 1, exp: 'Las prostaglandinas mantienen el conducto abierto y el flujo renal fetal. El paracetamol es la alternativa.' },
    { id: 'ag2-q14', q: 'El efecto adverso que caracteriza al metamizol es:', o: ['Agranulocitosis', 'Hipertensión', 'Priapismo', 'Hiperuricemia'], r: 0, exp: 'Es raro pero grave: fiebre y odinofagia en un paciente que lo toma obligan a una biometría hemática.' },
    { id: 'ag2-q15', q: 'La ventaja del celecoxib frente a los AINE no selectivos es:', o: ['Menor riesgo cardiovascular', 'Menor toxicidad gástrica y sin efecto antiagregante', 'Menor riesgo renal', 'Puede usarse en el embarazo'], r: 1, exp: 'El riesgo renal y cardiovascular persiste; además es una sulfonamida y debe evitarse si hay alergia a sulfas.' }
  ],

  casosBanco: ['snc12'],
  casos: [
    { id: 'ag2-c1', caso: 'Hombre de 68 años con hipertensión, diabetes y enfermedad renal crónica estadio 3, en tratamiento con losartán y furosemida. Acude por gonalgia y automedicación con diclofenaco durante una semana. Creatinina de 1.2 a 2.6 mg/dL, potasio de 5.8 mEq/L y edema.',
      q: '¿Qué ocurrió y qué haces?', o: ['Progresión de la nefropatía diabética; iniciar diálisis', 'Lesión renal aguda por AINE sobre la triple amenaza; suspenderlo, corregir volumen y potasio', 'Nefritis lúpica; esteroide', 'Obstrucción prostática; sondeo'], r: 1,
      exp: 'En un riñón que depende de las prostaglandinas para mantener la vasodilatación de la arteriola aferente, un AINE precipita una caída del filtrado, con retención de sodio, hiperpotasemia (potenciada por el bloqueo del sistema renina-angiotensina) y edema. El manejo es suspender el AINE, ajustar volumen, tratar la hiperpotasemia y revalorar los antihipertensivos. Para el dolor, paracetamol o un AINE tópico.',
      perla: 'A todo paciente con enfermedad renal crónica hay que advertirle explícitamente que no se automedique AINE.', ref: 'Katzung, cap. 36' },
    { id: 'ag2-c2', caso: 'Mujer de 19 años acude 6 horas después de ingerir 25 tabletas de paracetamol de 500 mg con intención suicida. Está asintomática, con exploración normal y transaminasas normales.',
      q: '¿Cuál es la conducta?', o: ['Alta con cita en 48 horas por estar asintomática', 'Medir concentración de paracetamol a las 4 horas o más e iniciar N-acetilcisteína según el nomograma, sin retrasarla', 'Esperar la elevación de transaminasas para iniciar el antídoto', 'Administrar flumazenil'], r: 1,
      exp: 'La dosis ingerida (12.5 g) es claramente tóxica y la ausencia de síntomas es la norma en las primeras 24 horas: la hepatotoxicidad por NAPQI se manifiesta al segundo o tercer día, cuando el antídoto pierde eficacia. La N-acetilcisteína es máximamente protectora en las primeras 8 a 10 horas, así que se inicia sin esperar resultados si hay demora, guiándose después por el nomograma de Rumack-Matthew. También requiere valoración psiquiátrica.',
      perla: 'En ingestas escalonadas o de tiempo desconocido, el nomograma no aplica: se trata directamente.', ref: 'Goodman & Gilman, cap. 38' },
    { id: 'ag2-c3', caso: 'Hombre de 45 años con dolor intenso, eritema y calor en la primera articulación metatarsofalángica desde hace 12 horas, tras una cena con mariscos y cerveza. Es el tercer episodio en dos años. No tiene comorbilidades y la creatinina es normal.',
      q: '¿Cuál es el tratamiento del episodio y qué sigue después?', o: ['Alopurinol en dosis alta de inmediato', 'AINE o colchicina ahora; iniciar alopurinol después, con profilaxis', 'Solo reposo y dieta', 'Antibiótico empírico'], r: 1,
      exp: 'El ataque agudo se trata con antiinflamatorio: un AINE como naproxeno o indometacina en el paciente sin comorbilidad, o colchicina si se inicia en las primeras 24 a 36 horas. Iniciar un hipouricemiante durante el ataque en un paciente que no lo tomaba puede prolongarlo. Con tres episodios en dos años hay indicación de tratamiento de fondo: alopurinol titulado a meta menor de 6 mg/dL, con profilaxis antiinflamatoria durante 3 a 6 meses.',
      perla: 'Si el paciente ya tomaba alopurinol, no se suspende durante el ataque.', ref: 'GPC gota CENETEC' },
    { id: 'ag2-c4', caso: 'Paciente de 60 años con gota inicia alopurinol. Dos semanas después presenta exantema extenso con afectación de mucosas, fiebre, eosinofilia y elevación de transaminasas.',
      q: '¿Cuál es el diagnóstico y la conducta?', o: ['Exantema viral; continuar el fármaco', 'Síndrome de hipersensibilidad al alopurinol; suspenderlo de inmediato y manejo de soporte', 'Ataque de gota generalizado; subir la dosis', 'Celulitis; antibiótico'], r: 1,
      exp: 'El síndrome de hipersensibilidad al alopurinol abarca desde exantema hasta DRESS y Stevens-Johnson o Lyell, con mortalidad significativa. Es más frecuente en los primeros dos meses, con dosis iniciales altas, en falla renal y en portadores del HLA-B*5801 (población asiática). Se suspende de inmediato, no se reintroduce y la alternativa es febuxostat, valorando su alerta cardiovascular.',
      perla: 'Iniciar con dosis baja y titular lentamente reduce el riesgo de hipersensibilidad.', ref: 'Katzung, cap. 36' },
    { id: 'ag2-c5', caso: 'Mujer de 70 años con osteoartrosis de rodillas, hipertensión y antecedente de sangrado digestivo por úlcera hace 3 años. Pide algo para el dolor porque el paracetamol ya no le alcanza.',
      q: '¿Cuál es la estrategia más segura?', o: ['Naproxeno oral a dosis plena', 'AINE tópico y, si hace falta oral, el de menor riesgo con inhibidor de bomba de protones', 'Ketorolaco intramuscular semanal', 'Celecoxib sin protección gástrica'], r: 1,
      exp: 'Con antecedente de sangrado por úlcera e hipertensión, el riesgo gástrico, renal y cardiovascular es alto. El AINE tópico ofrece eficacia razonable en la osteoartrosis de rodilla con absorción sistémica mínima y es de primera elección en el anciano. Si se requiere un AINE oral, se usa el de menor riesgo en la dosis mínima y el menor tiempo posible, con inhibidor de bomba de protones, además de ejercicio, fortalecimiento y control de peso.',
      perla: 'Conviene investigar y erradicar Helicobacter pylori antes de un tratamiento prolongado con AINE.', ref: 'Katzung, cap. 36' },
    { id: 'ag2-c6', caso: 'Hombre de 55 años con gota en tratamiento con colchicina profiláctica recibe claritromicina por una neumonía atípica. A los 5 días presenta diarrea intensa, debilidad muscular, elevación de CPK, leucopenia y trombocitopenia.',
      q: '¿Qué ocurrió?', o: ['Efecto adverso del antibiótico, sin relación con la colchicina', 'Toxicidad por colchicina: la claritromicina inhibe CYP3A4 y glicoproteína P', 'Sepsis con falla multiorgánica', 'Rabdomiólisis por ejercicio'], r: 1,
      exp: 'La colchicina tiene margen terapéutico estrecho y se elimina por CYP3A4 y glicoproteína P. Los inhibidores potentes de esas vías (claritromicina, ciclosporina, verapamilo, ritonavir, itraconazol) elevan sus concentraciones y producen toxicidad con diarrea, miopatía con elevación de CPK, neuropatía y mielosupresión, que puede ser mortal. Hay que suspender la colchicina, dar soporte y elegir un antibiótico sin esa interacción, como un β-lactámico con doxiciclina.',
      perla: 'El riesgo es mayor si además hay falla renal o hepática, donde la dosis debe ajustarse de entrada.', ref: 'Goodman & Gilman, cap. 38' }
  ]
};
