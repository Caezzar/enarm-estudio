/* Tema: Antiparkinsonianos y demencias.
   Fuentes: Katzung, 16.ª ed., cap. 28; Goodman & Gilman, 14.ª ed., cap. 17; GPC enfermedad de Parkinson y demencia CENETEC. */
window.TEMAS = window.TEMAS || {};
window.TEMAS.antiparkinsonianos = {
  id: 'antiparkinsonianos', modulo: 'm3', nombre: 'Antiparkinsonianos y demencias', color: '#2b8a3e',
  intro: 'En el Parkinson falta dopamina en la vía nigroestriatal y sobra acetilcolina: todo el tratamiento consiste en reponer dopamina o frenar su degradación. La levodopa es la más eficaz, pero a los 5 años aparecen las fluctuaciones y las disquinesias, y en eso se centran las preguntas. En las demencias el arsenal es corto: anticolinesterásicos y memantina.',
  mapa: { centro: 'Parkinson y demencias', sub: 'Reponer dopamina; frenar acetilcolinesterasa', ramas: [
    { t: 'Levodopa', s: 'la más eficaz', c: '#2b8a3e', hijos: ['Siempre con **carbidopa o benserazida** (inhiben la DOPA-descarboxilasa periférica)', 'Náusea, hipotensión, alucinaciones', 'A los 5 años: **wearing-off, on-off y disquinesias**', 'Las proteínas de la dieta compiten con su absorción'] },
    { t: 'Agonistas dopaminérgicos', s: 'retrasan la levodopa', c: '#0c8599', hijos: ['**Pramipexol, ropinirol, rotigotina** (no ergóticos)', '**Apomorfina**: rescate subcutáneo en bloqueos', 'Menos disquinesias, más alucinaciones y somnolencia', '**Trastorno del control de impulsos**: ludopatía, hipersexualidad'] },
    { t: 'Frenar la degradación', s: 'alargan la levodopa', c: '#7048e8', hijos: ['**IMAO-B**: selegilina, rasagilina', '**ICOMT**: entacapona, opicapona (orina oscura)', 'Tolcapona: hepatotoxicidad, casi no se usa', 'Útiles en el wearing-off'] },
    { t: 'Otros', s: 'para síntomas concretos', c: '#f08c00', hijos: ['**Amantadina**: la mejor para las disquinesias', '**Anticolinérgicos** (biperideno, trihexifenidilo): temblor en jóvenes', 'Nunca anticolinérgicos en el anciano', 'Levodopa no sirve en los parkinsonismos atípicos'] },
    { t: 'Demencias', s: 'arsenal corto', c: '#e8590c', hijos: ['**Donepezilo, rivastigmina, galantamina**: leve a moderada', '**Memantina** (antagonista NMDA): moderada a grave', 'Efectos colinérgicos: náusea, diarrea, bradicardia', 'Evitar antipsicóticos: aumentan la mortalidad'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 28',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 17',
    'GPC Diagnóstico y tratamiento de la enfermedad de Parkinson y de la demencia, CENETEC'
  ],
  secciones: [
    { id: 'levodopa', titulo: 'Levodopa: la más eficaz y sus complicaciones',
      esencial: 'La dopamina no cruza la barrera hematoencefálica, pero su precursor sí. La levodopa se combina siempre con un inhibidor periférico de la DOPA-descarboxilasa (carbidopa o benserazida) para que no se convierta en dopamina en la sangre: así se reduce la dosis y se evitan náusea e hipotensión.',
      bloques: [
        { fig: 'parkinson', pie: 'Dónde actúa cada fármaco en la vía de la dopamina, y las complicaciones de la levodopa a largo plazo.' },
        { ficha: { t: 'Levodopa con carbidopa', sub: 'El estándar de la enfermedad de Parkinson', ic: 'cerebro', c: '#2b8a3e', org: ['cerebro'], filas: [
          ['Mecanismo', 'Precursor de la dopamina que sí cruza la barrera hematoencefálica; la **carbidopa** o la **benserazida** inhiben la DOPA-descarboxilasa periférica y no cruzan'],
          ['Qué mejora más', '**Bradicinesia y rigidez**. El temblor responde menos y la inestabilidad postural casi nada'],
          ['Efectos adversos tempranos', 'Náusea y vómito, hipotensión ortostática, somnolencia, alucinaciones y confusión (más en el anciano), coloración oscura de la orina y el sudor'],
          ['Efectos adversos tardíos', 'A los 5 años, hasta la mitad de los pacientes: **wearing-off** (el efecto termina antes de la siguiente dosis), **on-off** (fluctuaciones bruscas e impredecibles) y **disquinesias** (movimientos involuntarios en el pico de dosis)'],
          ['Ojo', 'Las **proteínas de la dieta compiten** por el transportador de aminoácidos: se toma 30 a 60 minutos antes de los alimentos. Nunca se suspende de golpe: riesgo de síndrome similar al neuroléptico maligno']
        ] } },
        { tabla: { cab: ['Complicación', 'Qué es', 'Qué hacer'], filas: [
          ['Wearing-off', 'El beneficio se acaba antes de la siguiente dosis', 'Fraccionar las dosis, agregar **entacapona** o un **IMAO-B**, o un agonista dopaminérgico'],
          ['On-off', 'Cambios bruscos entre moverse bien y bloquearse, sin relación clara con la dosis', 'Agonista de acción prolongada, **apomorfina** subcutánea de rescate, infusión intestinal de levodopa'],
          ['Disquinesias de pico de dosis', 'Movimientos coreicos involuntarios cuando la concentración es máxima', 'Bajar la dosis unitaria y fraccionar, agregar **amantadina** (la mejor opción)'],
          ['Distonía de fin de dosis', 'Calambre doloroso, típicamente del pie, de madrugada', 'Dosis nocturna de liberación prolongada o agonista'],
          ['Alucinaciones y psicosis', 'Más en ancianos y con agonistas', 'Reducir o retirar agonistas y anticolinérgicos; si hace falta, **quetiapina, clozapina o pimavanserina**']
        ] } },
        { mnemo: '**Cuándo iniciar levodopa y cuándo agonista**: en el paciente **mayor de 65 a 70 años o con deterioro cognitivo**, levodopa desde el principio (es eficaz y mejor tolerada en lo cognitivo). En el **joven**, se intenta empezar con agonista o IMAO-B para retrasar las disquinesias, que aparecen antes cuanto más joven es el paciente.' },
        { ojo: 'La levodopa **no debe suspenderse de golpe**: el retiro brusco puede desencadenar un síndrome parecido al neuroléptico maligno, con fiebre, rigidez y CPK elevada. Y si un paciente con Parkinson va a cirugía, hay que planear cómo se mantiene su esquema.' },
        { p: '**Qué no responde a la levodopa.** Los parkinsonismos atípicos (parálisis supranuclear progresiva, atrofia multisistémica, degeneración corticobasal) y el parkinsonismo vascular responden poco o nada; la falta de respuesta a una prueba adecuada de levodopa es, de hecho, un dato en contra de la enfermedad de Parkinson idiopática. El parkinsonismo inducido por fármacos (antipsicóticos, metoclopramida) se trata retirando el fármaco.' }
      ] },
    { id: 'otros-anti', titulo: 'Agonistas, IMAO-B, ICOMT, amantadina y anticolinérgicos',
      esencial: 'Los agonistas dopaminérgicos retrasan la aparición de disquinesias, pero a costa de alucinaciones, somnolencia súbita y trastornos del control de los impulsos. Los IMAO-B y los ICOMT alargan la vida de la levodopa y son la respuesta al wearing-off. La amantadina es la mejor para las disquinesias.',
      bloques: [
        { tabla: { cab: ['Grupo', 'Fármacos', 'Para qué', 'Dato clave'], filas: [
          ['Agonistas dopaminérgicos', 'Pramipexol, ropinirol, rotigotina (parche), apomorfina', 'Inicio en pacientes jóvenes; wearing-off y on-off', '**Trastorno del control de impulsos** (ludopatía, compras e hipersexualidad), **somnolencia súbita** al conducir, alucinaciones, edema de miembros inferiores. La apomorfina es de rescate subcutáneo y exige antiemético (no metoclopramida)'],
          ['IMAO-B', 'Selegilina, rasagilina, safinamida', 'Monoterapia inicial leve; wearing-off', 'La selegilina se metaboliza a anfetamina (insomnio). Riesgo de síndrome serotoninérgico con ISRS, tramadol y meperidina'],
          ['ICOMT', 'Entacapona, opicapona, tolcapona', 'Solo junto con levodopa, para el wearing-off', 'Entacapona: **orina de color anaranjado** y diarrea. **Tolcapona: hepatotoxicidad** grave, requiere vigilancia de transaminasas'],
          ['Amantadina', 'Amantadina', '**Disquinesias** inducidas por levodopa; algo de efecto en temblor y rigidez', 'Antagonista NMDA y liberador de dopamina. Da **livedo reticularis**, edema y confusión; se ajusta en falla renal'],
          ['Anticolinérgicos', 'Biperideno, trihexifenidilo', '**Temblor** en pacientes jóvenes; distonía aguda por antipsicóticos', 'Boca seca, visión borrosa, retención urinaria, estreñimiento y **confusión**: contraindicados de hecho en el anciano']
        ] } },
        { ojo: 'Pregunta clásica: un paciente con Parkinson en tratamiento con pramipexol empieza a apostar en línea o a gastar compulsivamente. No es un problema psiquiátrico nuevo: es un **trastorno del control de los impulsos por el agonista dopaminérgico**, y se resuelve reduciéndolo o retirándolo. Hay que preguntarlo de forma dirigida porque el paciente rara vez lo menciona.' },
        { flujo: [
          { e: 'Paso 1', t: 'Decidir si hace falta tratar', d: 'Si los síntomas no limitan al paciente, se puede vigilar y tratar el ejercicio y la rehabilitación, que sí modifican la evolución funcional.', c: '#2f9e44' },
          { e: 'Paso 2', t: 'Elegir el primer fármaco', d: 'Mayor de 65 a 70 años o con deterioro cognitivo: levodopa. Joven y sin deterioro: agonista o IMAO-B, para retrasar disquinesias.', c: '#0c8599' },
          { e: 'Paso 3', t: 'Aparece wearing-off', d: 'Fraccionar la levodopa, agregar entacapona o un IMAO-B, o un agonista de liberación prolongada.', c: '#f59f00' },
          { e: 'Paso 4', t: 'Aparecen disquinesias', d: 'Bajar la dosis unitaria y fraccionar; agregar amantadina. Si todo falla y el paciente aún responde a levodopa: estimulación cerebral profunda.', c: '#9c36b5' }
        ] },
        { ul: [
          'El **temblor esencial** no es Parkinson: es bilateral, mejora con alcohol, empeora con la acción y se trata con **propranolol o primidona**.',
          'La **metoclopramida y los antipsicóticos** son causas frecuentes de parkinsonismo farmacológico, simétrico y de instalación en semanas; se resuelve al retirarlos, aunque puede tardar meses.',
          'Para el **estreñimiento, la hipotensión ortostática, la sialorrea y el trastorno del sueño REM** del Parkinson hay manejos específicos, y suelen pesar más en la calidad de vida que el temblor.'
        ] }
      ] },
    { id: 'demencias', titulo: 'Demencias: anticolinesterásicos y memantina',
      esencial: 'En la enfermedad de Alzheimer hay déficit colinérgico: los anticolinesterásicos (donepezilo, rivastigmina, galantamina) lo compensan parcialmente en etapas leve a moderada. La memantina, antagonista NMDA, se usa en moderada a grave. Ninguno detiene la enfermedad: mejoran síntomas y función algunos meses.',
      bloques: [
        { tabla: { cab: ['Fármaco', 'Mecanismo', 'Etapa', 'Dato clave'], filas: [
          ['Donepezilo', 'Inhibidor de la acetilcolinesterasa', 'Leve, moderada y grave', 'Una toma al día; el más usado. Vigilar bradicardia y síncope'],
          ['Rivastigmina', 'Inhibe acetilcolinesterasa y butirilcolinesterasa', 'Leve a moderada; también demencia del Parkinson y por cuerpos de Lewy', 'Existe en **parche**, que reduce los efectos digestivos'],
          ['Galantamina', 'Inhibidor y modulador nicotínico', 'Leve a moderada', 'Más efectos digestivos'],
          ['Memantina', 'Antagonista no competitivo del receptor NMDA', '**Moderada a grave**', 'Se puede combinar con un anticolinesterásico; bien tolerada, puede dar mareo y confusión']
        ] } },
        { ficha: { t: 'Efectos adversos de los anticolinesterásicos', sub: 'Son colinérgicos: lo contrario de la atropina', ic: 'alerta', c: '#e8590c', org: ['corazon', 'estomago'], filas: [
          ['Digestivos', 'Náusea, vómito, diarrea, anorexia y pérdida de peso: los más frecuentes y los que más hacen suspender'],
          ['Cardiovasculares', '**Bradicardia, bloqueo auriculoventricular y síncope**: cuidado con β-bloqueadores y en el bloqueo preexistente'],
          ['Otros', 'Calambres, sueños vívidos, incontinencia urinaria, broncoconstricción (precaución en asma y EPOC), aumento de secreciones'],
          ['Ojo', 'Es un error frecuente combinarlos con un **anticolinérgico** como oxibutinina para la incontinencia: se anulan entre sí']
        ] } },
        { ojo: 'En la **demencia por cuerpos de Lewy** los antipsicóticos típicos pueden provocar un deterioro grave y reacciones de hipersensibilidad: hay que evitarlos. Si es indispensable tratar la psicosis, se usa quetiapina o clozapina; la rivastigmina suele mejorar las alucinaciones.' },
        { ul: [
          'Los **síntomas conductuales** de la demencia se abordan primero sin fármacos: identificar dolor, infección, estreñimiento, retención urinaria o cambios de entorno.',
          'Los **antipsicóticos aumentan la mortalidad** en demencia: se reservan para riesgo real, en dosis mínima y con revisión frecuente.',
          'Hay que revisar y **deprescribir fármacos con carga anticolinérgica** (antihistamínicos de primera generación, oxibutinina, tricíclicos, paroxetina), que empeoran la cognición.',
          'En la demencia vascular lo central es el **control de los factores de riesgo**: presión, lípidos, glucosa, tabaco y antiagregación cuando está indicada.'
        ] }
      ] }
  ],

  tarjetas: [
    { id: 'apk-t1', s: 'levodopa', f: '¿Por qué la levodopa se combina siempre con carbidopa o benserazida?', b: 'Porque inhiben la DOPA-descarboxilasa periférica y no cruzan la barrera hematoencefálica: más levodopa llega al cerebro, se reduce la dosis y disminuyen la náusea y la hipotensión.' },
    { id: 'apk-t2', s: 'levodopa', f: '¿Qué síntomas del Parkinson responden mejor a la levodopa?', b: 'La bradicinesia y la rigidez. El temblor responde menos y la inestabilidad postural prácticamente no responde.' },
    { id: 'apk-t3', s: 'levodopa', f: '¿Cuáles son las complicaciones tardías de la levodopa?', b: ['Wearing-off: el efecto se acaba antes de la siguiente dosis', 'On-off: fluctuaciones bruscas e impredecibles', 'Disquinesias de pico de dosis', 'Distonía de fin de dosis'] },
    { id: 'apk-t4', s: 'levodopa', f: '¿Por qué la levodopa se toma antes de los alimentos?', b: 'Porque las proteínas de la dieta compiten con ella por el transportador de aminoácidos, tanto en el intestino como en la barrera hematoencefálica. Se toma 30 a 60 minutos antes.' },
    { id: 'apk-t5', s: 'levodopa', f: '¿Qué ocurre si se suspende la levodopa de golpe?', b: 'Puede desencadenarse un síndrome similar al neuroléptico maligno, con fiebre, rigidez, alteración del alerta y CPK elevada.' },
    { id: 'apk-t6', s: 'levodopa', f: '¿Cuál es el mejor tratamiento de las disquinesias por levodopa?', b: 'Bajar la dosis unitaria y fraccionar, y agregar amantadina, que es el fármaco con mejor evidencia para disquinesias.' },
    { id: 'apk-t7', s: 'levodopa', f: '¿Qué se agrega cuando aparece el wearing-off?', b: 'Fraccionar las dosis de levodopa y agregar entacapona (ICOMT) o un IMAO-B como rasagilina, o un agonista dopaminérgico de liberación prolongada.' },
    { id: 'apk-t8', s: 'levodopa', f: '¿Cuándo se inicia con levodopa y cuándo con agonista?', b: 'Levodopa de entrada en mayores de 65 a 70 años o con deterioro cognitivo. En el paciente joven se prefiere agonista o IMAO-B para retrasar las disquinesias.' },
    { id: 'apk-t9', s: 'levodopa', f: '¿Qué parkinsonismos NO responden a la levodopa?', b: ['Parálisis supranuclear progresiva', 'Atrofia multisistémica', 'Degeneración corticobasal', 'Parkinsonismo vascular', 'Parkinsonismo farmacológico (se trata retirando el fármaco)'] },
    { id: 'apk-t10', s: 'levodopa', f: '¿Cómo se maneja la psicosis en un paciente con Parkinson?', b: 'Primero reducir o retirar anticolinérgicos, amantadina y agonistas; si persiste, quetiapina, clozapina o pimavanserina. Nunca haloperidol ni risperidona.' },
    { id: 'apk-t11', s: 'otros-anti', f: '¿Cuál es el efecto adverso más preguntado de los agonistas dopaminérgicos?', b: 'El trastorno del control de los impulsos: ludopatía, compras compulsivas, hipersexualidad y atracones. Se resuelve reduciendo o retirando el agonista.' },
    { id: 'apk-t12', s: 'otros-anti', f: 'Otros efectos adversos de los agonistas dopaminérgicos', b: ['Somnolencia súbita (riesgo al conducir)', 'Alucinaciones y confusión, más en ancianos', 'Edema de miembros inferiores', 'Náusea e hipotensión ortostática'] },
    { id: 'apk-t13', s: 'otros-anti', f: '¿Para qué se usa la apomorfina?', b: 'Como rescate subcutáneo en episodios de bloqueo motor (off). Requiere antiemético previo, pero no metoclopramida, que empeora el parkinsonismo.' },
    { id: 'apk-t14', s: 'otros-anti', f: '¿Cuál es el riesgo de combinar un IMAO-B con un ISRS o tramadol?', b: 'Síndrome serotoninérgico. Lo mismo con meperidina. Hay que revisar las interacciones antes de añadir rasagilina o selegilina.' },
    { id: 'apk-t15', s: 'otros-anti', f: '¿Qué distingue a entacapona y tolcapona?', b: 'Entacapona da orina anaranjada y diarrea y es la más usada. Tolcapona es más potente pero hepatotóxica: exige vigilar transaminasas y casi no se usa.' },
    { id: 'apk-t16', s: 'otros-anti', f: '¿Cuál es el mecanismo y el efecto adverso cutáneo de la amantadina?', b: 'Antagonista NMDA y liberador de dopamina. Produce livedo reticularis y edema de miembros inferiores; también confusión, y se ajusta en falla renal.' },
    { id: 'apk-t17', s: 'otros-anti', f: '¿Cuándo se usan los anticolinérgicos en el Parkinson y en quién no?', b: 'En pacientes jóvenes con temblor predominante. No se usan en ancianos por confusión, retención urinaria, estreñimiento y deterioro cognitivo.' },
    { id: 'apk-t18', s: 'otros-anti', f: '¿Cómo se trata el temblor esencial?', b: 'Propranolol o primidona. No es Parkinson: es bilateral, de acción, mejora con alcohol y no hay bradicinesia ni rigidez.' },
    { id: 'apk-t19', s: 'otros-anti', f: '¿Qué fármacos causan parkinsonismo con más frecuencia?', b: ['Antipsicóticos típicos y risperidona', 'Metoclopramida', 'Valproato', 'Litio en dosis altas', 'Tetrabenazina'] },
    { id: 'apk-t20', s: 'otros-anti', f: '¿Cuándo se plantea la estimulación cerebral profunda?', b: 'En pacientes con fluctuaciones o disquinesias no controlables que aún responden a levodopa, sin demencia ni depresión grave.' },
    { id: 'apk-t21', s: 'demencias', f: '¿Cuál es el mecanismo de donepezilo, rivastigmina y galantamina?', b: 'Inhiben la acetilcolinesterasa y aumentan la acetilcolina en la sinapsis, compensando el déficit colinérgico del Alzheimer. No modifican la evolución de la enfermedad.' },
    { id: 'apk-t22', s: 'demencias', f: '¿En qué etapa se usa la memantina y cuál es su mecanismo?', b: 'En demencia moderada a grave. Es antagonista no competitivo del receptor NMDA y se puede combinar con un anticolinesterásico.' },
    { id: 'apk-t23', s: 'demencias', f: 'Efectos adversos de los anticolinesterásicos', b: ['Náusea, vómito, diarrea, anorexia y pérdida de peso', 'Bradicardia, bloqueo auriculoventricular y síncope', 'Calambres y sueños vívidos', 'Incontinencia urinaria', 'Broncoconstricción: precaución en asma y EPOC'] },
    { id: 'apk-t24', s: 'demencias', f: '¿Qué ventaja tiene la rivastigmina en parche?', b: 'Menos efectos adversos digestivos y mejor adherencia. La rivastigmina además es la de elección en la demencia del Parkinson y por cuerpos de Lewy.' },
    { id: 'apk-t25', s: 'demencias', f: '¿Qué error frecuente hay que evitar al tratar la incontinencia en un paciente con anticolinesterásico?', b: 'Agregar oxibutinina u otro anticolinérgico: se anulan mutuamente y empeoran la cognición. Se buscan alternativas conductuales o mirabegrón.' },
    { id: 'apk-t26', s: 'demencias', f: '¿Por qué se evitan los antipsicóticos en la demencia por cuerpos de Lewy?', b: 'Porque producen hipersensibilidad con deterioro grave y parkinsonismo. Si es indispensable, quetiapina o clozapina; la rivastigmina mejora las alucinaciones.' },
    { id: 'apk-t27', s: 'demencias', f: '¿Cómo se abordan primero los síntomas conductuales de la demencia?', b: 'Sin fármacos: buscar dolor, infección, estreñimiento, retención urinaria, deshidratación o cambios de entorno, y adaptar rutinas y comunicación.' },
    { id: 'apk-t28', s: 'demencias', f: '¿Qué fármacos con carga anticolinérgica hay que deprescribir en demencia?', b: ['Antihistamínicos de primera generación como difenhidramina', 'Oxibutinina', 'Tricíclicos', 'Paroxetina', 'Antiespasmódicos'] },
    { id: 'apk-t29', s: 'demencias', f: '¿Qué es central en la demencia vascular?', b: 'El control de los factores de riesgo: presión arterial, lípidos, glucosa, tabaquismo, fibrilación auricular y antiagregación cuando está indicada.' },
    { id: 'apk-t30', s: 'demencias', f: '¿Qué hay que descartar siempre ante un deterioro cognitivo?', b: ['Depresión (pseudodemencia)', 'Hipotiroidismo', 'Deficiencia de vitamina B12', 'Fármacos con carga anticolinérgica o benzodiacepinas', 'Hidrocefalia normotensa, hematoma subdural y neurosífilis'] }
  ],

  quiz: [
    { id: 'apk-q1', q: 'La carbidopa se agrega a la levodopa porque:', o: ['Cruza la barrera hematoencefálica y potencia la dopamina central', 'Inhibe la DOPA-descarboxilasa periférica sin cruzar al cerebro', 'Inhibe la COMT', 'Inhibe la MAO-B'], r: 1, exp: 'Así llega más levodopa al cerebro con menos náusea e hipotensión, y se puede reducir la dosis total.' },
    { id: 'apk-q2', q: 'Paciente con Parkinson y levodopa desde hace 6 años que presenta movimientos coreicos involuntarios una hora después de cada dosis. La mejor conducta es:', o: ['Subir la dosis de levodopa', 'Fraccionar la dosis y agregar amantadina', 'Agregar biperideno', 'Agregar haloperidol'], r: 1, exp: 'Son disquinesias de pico de dosis: se reduce la dosis unitaria, se fracciona y la amantadina es el fármaco con mejor evidencia.' },
    { id: 'apk-q3', q: 'Hombre de 62 años con Parkinson en tratamiento con pramipexol empieza a apostar en línea y a gastar compulsivamente. La causa es:', o: ['Demencia incipiente', 'Trastorno del control de impulsos por el agonista dopaminérgico', 'Manía por levodopa', 'Trastorno de personalidad previo'], r: 1, exp: 'Es un efecto adverso bien descrito de los agonistas: se reduce o retira el fármaco. Conviene preguntarlo de forma dirigida.' },
    { id: 'apk-q4', q: 'El fármaco que tiñe la orina de color anaranjado es:', o: ['Entacapona', 'Selegilina', 'Amantadina', 'Pramipexol'], r: 0, exp: 'Es un efecto benigno de los inhibidores de la COMT; su otro efecto frecuente es la diarrea.' },
    { id: 'apk-q5', q: 'El efecto adverso que limita el uso de la tolcapona es:', o: ['Hepatotoxicidad grave', 'Nefrotoxicidad', 'Agranulocitosis', 'Fibrosis pulmonar'], r: 0, exp: 'Obliga a vigilar transaminasas periódicamente, por lo que se prefiere entacapona u opicapona.' },
    { id: 'apk-q6', q: 'Paciente de 78 años con Parkinson de reciente diagnóstico y deterioro cognitivo leve. El tratamiento inicial más adecuado es:', o: ['Trihexifenidilo', 'Pramipexol', 'Levodopa con carbidopa', 'Amantadina'], r: 2, exp: 'En el anciano con deterioro cognitivo se inicia levodopa: los agonistas y los anticolinérgicos producen más confusión y alucinaciones.' },
    { id: 'apk-q7', q: 'El efecto adverso cutáneo característico de la amantadina es:', o: ['Eritema nodoso', 'Livedo reticularis', 'Hiperpigmentación', 'Fotosensibilidad'], r: 1, exp: 'Junto con el edema de miembros inferiores. También puede causar confusión, sobre todo en falla renal.' },
    { id: 'apk-q8', q: 'La suspensión brusca de levodopa puede causar:', o: ['Síndrome serotoninérgico', 'Un cuadro similar al síndrome neuroléptico maligno', 'Crisis hipertensiva', 'Hipertermia maligna'], r: 1, exp: 'Con fiebre, rigidez, alteración del alerta y CPK elevada: la levodopa nunca se suspende de golpe.' },
    { id: 'apk-q9', q: 'El antiemético que NO debe usarse en un paciente con Parkinson es:', o: ['Ondansetrón', 'Metoclopramida', 'Domperidona', 'Difenhidramina'], r: 1, exp: 'Bloquea D2 centralmente y empeora el parkinsonismo; la domperidona casi no cruza la barrera y es preferible.' },
    { id: 'apk-q10', q: 'El tratamiento de primera línea del temblor esencial es:', o: ['Levodopa', 'Propranolol o primidona', 'Biperideno', 'Pramipexol'], r: 1, exp: 'El temblor esencial es bilateral, de acción, mejora con alcohol y no cursa con bradicinesia ni rigidez.' },
    { id: 'apk-q11', q: 'La memantina está indicada principalmente en:', o: ['Alzheimer leve', 'Alzheimer moderado a grave', 'Deterioro cognitivo leve sin demencia', 'Demencia vascular pura'], r: 1, exp: 'Es antagonista NMDA y puede combinarse con un anticolinesterásico en etapas avanzadas.' },
    { id: 'apk-q12', q: 'Antes de iniciar donepezilo hay que vigilar especialmente:', o: ['La función tiroidea', 'La frecuencia cardiaca y la conducción auriculoventricular', 'La función renal', 'El perfil de lípidos'], r: 1, exp: 'Los anticolinesterásicos pueden causar bradicardia, bloqueo y síncope, sobre todo junto con β-bloqueadores.' },
    { id: 'apk-q13', q: 'En la demencia por cuerpos de Lewy está contraindicado:', o: ['Rivastigmina', 'Quetiapina', 'Haloperidol', 'Memantina'], r: 2, exp: 'Produce hipersensibilidad a antipsicóticos con deterioro grave y parkinsonismo; la rivastigmina es el tratamiento de base.' },
    { id: 'apk-q14', q: 'Un paciente con rasagilina requiere analgesia. ¿Qué fármaco evitarías?', o: ['Paracetamol', 'Tramadol', 'Naproxeno', 'Metamizol'], r: 1, exp: 'El tramadol inhibe la recaptación de serotonina y, con un IMAO-B, puede causar síndrome serotoninérgico; la meperidina también se evita.' },
    { id: 'apk-q15', q: 'La estimulación cerebral profunda se considera cuando:', o: ['El paciente ya no responde a levodopa', 'Hay fluctuaciones y disquinesias incontrolables pero aún hay respuesta a levodopa', 'Hay demencia avanzada', 'Es el primer año de la enfermedad'], r: 1, exp: 'La respuesta conservada a levodopa predice el beneficio quirúrgico; la demencia y la depresión grave son contraindicaciones.' }
  ],

  casosBanco: [],
  casos: [
    { id: 'apk-c1', caso: 'Hombre de 71 años con enfermedad de Parkinson de 7 años en tratamiento con levodopa-carbidopa cuatro veces al día. Refiere que, una hora antes de cada toma, vuelve la rigidez y el temblor y le cuesta caminar.',
      q: '¿Cómo se llama el fenómeno y qué haces?', o: ['Disquinesia de pico de dosis; bajar la levodopa', 'Wearing-off; fraccionar la levodopa y agregar entacapona o un IMAO-B', 'On-off; indicar cirugía de inmediato', 'Progresión natural; no hay nada que hacer'], r: 1,
      exp: 'El wearing-off es el deterioro predecible del efecto al final del intervalo entre dosis y refleja la pérdida progresiva de la capacidad de almacenar dopamina. Se maneja acortando los intervalos sin aumentar la dosis total, agregando un inhibidor de la COMT como entacapona (prolonga la vida media de la levodopa) o un IMAO-B como rasagilina, o un agonista de liberación prolongada.',
      perla: 'Antes de cambiar el esquema hay que revisar si el paciente toma la levodopa con alimentos proteicos, que compiten por su absorción.', ref: 'Katzung, cap. 28' },
    { id: 'apk-c2', caso: 'Mujer de 58 años con Parkinson en tratamiento con ropinirol desde hace un año. Su esposo comenta en consulta que ha perdido una cantidad importante de dinero en apuestas en línea, algo totalmente nuevo en ella. Ella lo minimiza.',
      q: '¿Cuál es la conducta?', o: ['Referir a psiquiatría para tratamiento de ludopatía primaria', 'Reducir o retirar el agonista dopaminérgico y ajustar el esquema', 'Agregar un antipsicótico', 'Aumentar el ropinirol porque es un síntoma de enfermedad mal controlada'], r: 1,
      exp: 'Los agonistas dopaminérgicos estimulan receptores D3 del circuito de recompensa y producen trastornos del control de los impulsos en un porcentaje relevante de pacientes: ludopatía, compras compulsivas, hipersexualidad y atracones. Es dosis-dependiente y reversible al reducir o retirar el fármaco, sustituyéndolo por levodopa si hace falta. Debe preguntarse de forma dirigida en cada consulta, porque los pacientes rara vez lo reportan.',
      perla: 'El punding (conductas repetitivas sin propósito) pertenece al mismo espectro.', ref: 'Goodman & Gilman, cap. 17' },
    { id: 'apk-c3', caso: 'Hombre de 80 años con Parkinson avanzado presenta alucinaciones visuales de personas en la casa, sin agitación y con conciencia conservada. Toma levodopa, pramipexol y amantadina.',
      q: '¿Cuál es el primer paso?', o: ['Iniciar haloperidol', 'Retirar escalonadamente amantadina y el agonista, y solo después considerar quetiapina o clozapina', 'Suspender la levodopa', 'Iniciar risperidona en dosis baja'], r: 1,
      exp: 'La psicosis en el Parkinson es con frecuencia yatrógena: los fármacos se retiran en orden de peor relación beneficio-riesgo, empezando por anticolinérgicos, amantadina y agonistas, y dejando la levodopa al final porque es la que sostiene la función motora. Si tras el ajuste persisten las alucinaciones y limitan al paciente, se usa quetiapina, clozapina o pimavanserina. El haloperidol y la risperidona bloquean D2 estriatal y agravarían el parkinsonismo.',
      perla: 'Siempre hay que descartar antes infección urinaria, deshidratación y fármacos nuevos como causa de delirium.', ref: 'Katzung, cap. 28' },
    { id: 'apk-c4', caso: 'Paciente de 68 años con Parkinson es hospitalizado por una fractura y, al no poder tomar la vía oral, se suspenden sus medicamentos durante dos días. Desarrolla fiebre de 39.5 °C, rigidez generalizada, confusión y CPK de 8 000 U/L.',
      q: '¿Qué ocurrió?', o: ['Sepsis de origen urinario', 'Síndrome similar al neuroléptico maligno por retiro brusco de levodopa', 'Hipertermia maligna', 'Síndrome serotoninérgico'], r: 1,
      exp: 'La interrupción abrupta de levodopa o de un agonista dopaminérgico puede producir un cuadro indistinguible del síndrome neuroléptico maligno, con hipertermia, rigidez, disautonomía y rabdomiólisis. El tratamiento es reinstalar la dopaminérgica cuanto antes (sonda nasogástrica, parche de rotigotina o apomorfina subcutánea si no hay vía oral), hidratar y dar soporte; puede requerirse dantroleno o bromocriptina.',
      perla: 'En todo paciente con Parkinson hospitalizado hay que planear la continuidad del esquema y sus horarios exactos.', ref: 'Goodman & Gilman, cap. 17' },
    { id: 'apk-c5', caso: 'Mujer de 76 años con enfermedad de Alzheimer moderada en tratamiento con donepezilo. La familia consulta por incontinencia urinaria de urgencia y un médico le indicó oxibutinina. Desde entonces está más confundida.',
      q: '¿Cuál es el problema?', o: ['Dosis insuficiente de donepezilo', 'Antagonismo farmacológico: la oxibutinina es anticolinérgica y empeora la cognición', 'Progresión natural de la demencia, sin relación con el fármaco', 'Interacción con el citocromo P450 que baja los niveles de donepezilo'], r: 1,
      exp: 'El donepezilo aumenta la acetilcolina mientras la oxibutinina bloquea receptores muscarínicos: se anulan en la vejiga y, al atravesar la barrera hematoencefálica, el anticolinérgico empeora la cognición y puede precipitar delirium. Lo adecuado es suspender la oxibutinina y optar por medidas conductuales, micción programada o, si hace falta un fármaco, mirabegrón, que no es anticolinérgico.',
      perla: 'Conviene calcular la carga anticolinérgica total del paciente: antihistamínicos, tricíclicos y antiespasmódicos suman.', ref: 'Criterios de Beers; Katzung, cap. 28' },
    { id: 'apk-c6', caso: 'Hombre de 74 años con demencia, alucinaciones visuales recurrentes, fluctuaciones marcadas de la atención y parkinsonismo leve. En urgencias, por agitación nocturna, recibe haloperidol y al día siguiente está rígido, somnoliento y no puede caminar.',
      q: '¿Cuál es el diagnóstico de base y la lección?', o: ['Alzheimer; la reacción fue casual', 'Demencia por cuerpos de Lewy; hipersensibilidad a antipsicóticos, hay que evitarlos', 'Parkinson avanzado; subir la levodopa', 'Delirium simple; continuar haloperidol a dosis más alta'], r: 1,
      exp: 'La tríada de demencia con alucinaciones visuales tempranas, fluctuaciones cognitivas y parkinsonismo apunta a demencia por cuerpos de Lewy, en la que hasta la mitad de los pacientes presenta hipersensibilidad a los antipsicóticos, con empeoramiento grave del parkinsonismo, sedación profunda y riesgo de síndrome neuroléptico maligno. El tratamiento de base es rivastigmina, que suele mejorar las alucinaciones, y si hace falta un antipsicótico se usa quetiapina o clozapina.',
      perla: 'El trastorno conductual del sueño REM suele precederla en años y es un dato clínico muy útil.', ref: 'GPC demencia CENETEC; Katzung, cap. 28' }
  ]
};
