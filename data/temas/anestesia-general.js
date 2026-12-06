/* Tema: Anestesia inhalada y relajantes musculares.
   Fuentes: Katzung, 16.ª ed., cap. 25 y 27; Goodman & Gilman, 14.ª ed., cap. 23 y 11; MHAUS (hipertermia maligna). */
window.TEMAS = window.TEMAS || {};
window.TEMAS['anestesia-general'] = {
  id: 'anestesia-general', modulo: 'm3', nombre: 'Anestesia inhalada y relajantes musculares', color: '#0ca678',
  intro: 'La otra mitad de la anestesia: los gases halogenados, con su CAM y su solubilidad, y los relajantes musculares. El tema cierra con la hipertermia maligna, una de las urgencias farmacológicas más preguntadas del examen.',
  mapa: { centro: 'Anestesia general', sub: 'Gases que duermen y fármacos que paralizan', ramas: [
    { t: 'Halogenados', s: 'los -flurano', c: '#0ca678', hijos: ['**Sevoflurano**: inducción en niños', '**Desflurano**: el más rápido, irritante', '**Isoflurano**: barato, estable', '**Halotano**: hepatitis y arritmias'] },
    { t: 'Dos números', s: 'lo que define a un gas', c: '#0c8599', hijos: ['**CAM**: cuánto se necesita (potencia)', 'CAM baja = más potente', '**Solubilidad en sangre**: qué tan rápido actúa', 'Poco soluble = inducción rápida'] },
    { t: 'Óxido nitroso', s: 'el gas aparte', c: '#7048e8', hijos: ['CAM mayor de 100%: no anestesia solo', 'Muy analgésico, poco potente', 'Expande cavidades con aire', 'Hipoxia por difusión; inactiva la B12'] },
    { t: 'Relajantes', s: 'bloquean el nicotínico', c: '#e8590c', hijos: ['**Succinilcolina**: despolarizante, 5 a 10 min', '**Rocuronio, vecuronio**: no despolarizantes', '**Cisatracurio**: Hofmann, para falla renal o hepática', 'Reversión: neostigmina o **sugammadex**'] },
    { t: 'Urgencias', s: 'lo que mata', c: '#e03131', hijos: ['**Hipertermia maligna**: dantroleno', 'Hiperpotasemia por succinilcolina', 'Despertar intraoperatorio', 'Náusea y vómito posoperatorios'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 25 y 27',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 23 y 11',
    'Malignant Hyperthermia Association of the United States (MHAUS), protocolo de manejo'
  ],
  secciones: [
    { id: 'halogenados', titulo: 'Anestésicos inhalados: CAM y solubilidad',
      esencial: 'Dos números explican todo. La CAM (concentración alveolar mínima) mide la potencia: es la concentración a la que el 50% de los pacientes no se mueve ante la incisión, así que CAM baja significa fármaco potente. El coeficiente de partición sangre-gas mide la velocidad: mientras menos soluble en sangre, más rápido sube la presión alveolar y más rápido duerme y despierta el paciente.',
      bloques: [
        { fig: 'halogenados', pie: 'Los anestésicos inhalados comparados: potencia (CAM), velocidad (solubilidad) y el dato clínico de cada uno.' },
        { tabla: { cab: ['Concepto', 'Qué mide', 'Cómo se lee'], filas: [
          ['CAM (concentración alveolar mínima)', 'Potencia del gas', 'A **menor CAM, mayor potencia**. Halotano 0.75%, isoflurano 1.2%, sevoflurano 2%, desflurano 6%, óxido nitroso más de 100%'],
          ['Coeficiente sangre-gas', 'Velocidad de inducción y despertar', 'A **menor solubilidad en sangre, más rápido**. Desflurano y óxido nitroso son los más rápidos; el halotano, el más lento'],
          ['Coeficiente aceite-gas', 'Liposolubilidad, se correlaciona con la potencia', 'Más liposoluble, más potente (regla de Meyer-Overton)'],
          ['Lo que baja la CAM', 'Hace falta menos gas', 'Edad avanzada, hipotermia, embarazo, opioides, benzodiacepinas, alcohol agudo, hiponatremia'],
          ['Lo que sube la CAM', 'Hace falta más gas', 'Niños pequeños, hipertermia, alcoholismo crónico, estimulantes (anfetaminas, cocaína), pelirrojos']
        ] } },
        { mnemo: 'No confundir los dos números: la **CAM es cuánto** (potencia) y la **solubilidad es qué tan rápido**. Un gas puede ser poco potente pero rapidísimo, como el desflurano y el óxido nitroso. La frase para recordarlo: *"poco soluble, pronto dormido"*.' },
        { tabla: { cab: ['Gas', 'CAM', 'Característica clave', 'Problema'], filas: [
          ['Sevoflurano', '~2%', 'No irrita la vía aérea: es el único cómodo para **inducción inhalada en niños**', 'Con cal sodada caliente produce compuesto A (nefrotoxicidad teórica)'],
          ['Desflurano', '~6%', 'El de **despertar más rápido**: ideal en cirugía ambulatoria y en el obeso', 'Muy irritante (tos, laringoespasmo): no sirve para inducción. Taquicardia e hipertensión si se sube rápido'],
          ['Isoflurano', '~1.2%', 'Barato y estable, muy usado en mantenimiento', 'Olor picante; vasodilatación coronaria'],
          ['Halotano', '~0.75%', 'El más potente de los clásicos; histórico en pediatría', '**Hepatitis por halotano**, arritmias por sensibilización a catecolaminas, depresión miocárdica. Prácticamente retirado'],
          ['Óxido nitroso', '>100%', 'Muy analgésico y de inicio rapidísimo; se usa junto con otro gas', 'No anestesia solo; **expande cavidades aéreas**, hipoxia por difusión, inactiva la vitamina B12 (anemia megaloblástica y mielopatía con uso crónico)']
        ] } },
        { ojo: 'El **óxido nitroso está contraindicado** cuando hay una cavidad con aire que no debe crecer: neumotórax, oclusión intestinal, embolia aérea, cirugía de oído medio o de retina con gas. Difunde hacia esos espacios 30 veces más rápido de lo que sale el nitrógeno y los expande. Y al suspenderlo, la salida masiva del gas diluye el oxígeno alveolar: **hipoxia por difusión**, que se previene dando oxígeno al 100% unos minutos.' },
        { ul: [
          'Todos los halogenados producen **depresión respiratoria y cardiovascular dosis-dependiente**, relajan el músculo liso uterino (riesgo de atonía y sangrado en cesárea) y potencian a los relajantes no despolarizantes.',
          'Todos (salvo el óxido nitroso) pueden desencadenar **hipertermia maligna**.',
          'Los halogenados son **broncodilatadores**, lo que los hace útiles en el asma grave refractaria.',
          'La **náusea y el vómito posoperatorios** son más frecuentes con gases halogenados y óxido nitroso que con propofol; por eso en pacientes de riesgo se prefiere anestesia total intravenosa.'
        ] }
      ] },
    { id: 'relajantes', titulo: 'Relajantes musculares y su reversión',
      esencial: 'Succinilcolina: agonista que despolariza la placa y la mantiene despolarizada; inicio en 45 segundos y duración de 5 a 10 minutos; produce fasciculaciones y no se revierte. No despolarizantes (-curio y -curonio): antagonistas competitivos, sin fasciculaciones, reversibles con neostigmina más atropina o, para rocuronio y vecuronio, con sugammadex.',
      bloques: [
        { tabla: { cab: ['', 'Succinilcolina', 'No despolarizantes'], filas: [
          ['Mecanismo', 'Agonista nicotínico que mantiene la placa despolarizada (bloqueo fase I)', 'Antagonistas competitivos del receptor nicotínico'],
          ['Fasciculaciones iniciales', 'Sí', 'No'],
          ['Inicio y duración', '45 segundos; 5 a 10 minutos', '1.5 a 3 minutos; 30 a 60 minutos (rocuronio en dosis alta inicia en 60 segundos)'],
          ['Metabolismo', 'Pseudocolinesterasa plasmática', 'Hígado y riñón, salvo cisatracurio y atracurio (degradación de Hofmann)'],
          ['Reversión', 'No se revierte: hay que esperar', 'Neostigmina con atropina o glicopirrolato; sugammadex para rocuronio y vecuronio'],
          ['Efecto de los anticolinesterásicos', 'Lo **prolongan**', 'Lo **revierten**'],
          ['Uso típico', 'Intubación de secuencia rápida', 'Mantenimiento del bloqueo en cirugía y en terapia intensiva']
        ] } },
        { ficha: { t: 'Succinilcolina', sub: 'Relajante despolarizante · la más rápida y la más peligrosa', ic: 'jeringa', c: '#e8590c', org: ['corazon', 'celula'], filas: [
          ['Mecanismo', 'Dos moléculas de acetilcolina unidas: despolariza la placa y la mantiene así, de modo que el músculo deja de responder'],
          ['Cuándo usarla', 'Intubación de secuencia rápida, laringoespasmo, procedimientos muy cortos'],
          ['Efectos adversos', '**Hiperpotasemia**, **hipertermia maligna**, bradicardia (sobre todo en niños y con la segunda dosis), mialgias, aumento de presión intraocular, intragástrica e intracraneal, apnea prolongada si hay déficit de pseudocolinesterasa'],
          ['Contraindicaciones', 'Quemaduras o traumatismo de más de 24 a 48 horas, lesión medular, denervación y enfermedad neuromuscular, rabdomiólisis, hiperpotasemia, antecedente personal o familiar de hipertermia maligna, miopatías, intoxicación por organofosforados']
        ] } },
        { ojo: 'La **hiperpotasemia por succinilcolina** es el concepto de oro: tras 24 a 48 horas de una quemadura extensa, una lesión medular o una denervación, los receptores nicotínicos se multiplican y se extienden por toda la membrana muscular. Al despolarizarlos todos a la vez sale una cantidad enorme de potasio y puede producirse un paro. La alternativa segura es el **rocuronio**.' },
        { p: '**Cómo se revierte.** La neostigmina aumenta la acetilcolina y desplaza al relajante competitivo, pero también inunda los receptores muscarínicos: por eso siempre se acompaña de **atropina o glicopirrolato** para evitar bradicardia, broncorrea y sialorrea. El **sugammadex** encapsula directamente al rocuronio o al vecuronio y los inactiva: revierte incluso un bloqueo profundo, en minutos, y no necesita antimuscarínico.' },
        { ul: [
          '**Cisatracurio y atracurio** se eliminan por degradación de Hofmann, un proceso químico espontáneo que depende del pH y la temperatura: son los relajantes de elección en insuficiencia renal y hepática.',
          'Potencian el bloqueo neuromuscular los **aminoglucósidos, el magnesio, los calcioantagonistas, el litio y los propios anestésicos inhalados**.',
          'En la **miastenia gravis** hay hipersensibilidad extrema a los no despolarizantes (se usan dosis mucho menores) y resistencia relativa a la succinilcolina.',
          'El **bloqueo residual** al final de la cirugía es causa de hipoxemia y broncoaspiración; se vigila con el tren de cuatro (relación mayor de 0.9 para extubar con seguridad).'
        ] }
      ] },
    { id: 'hipertermia', titulo: 'Hipertermia maligna y otras urgencias del quirófano',
      esencial: 'Hipertermia maligna: reacción farmacogenética del receptor de rianodina, desencadenada por halogenados y succinilcolina. El primer signo suele ser la hipercapnia inexplicable, con rigidez maseterina, taquicardia, acidosis, rabdomiólisis e hipertermia tardía. El tratamiento es dantroleno, suspender el desencadenante y enfriar.',
      bloques: [
        { flujo: [
          { e: 'Paso 1', t: 'Reconocer', d: 'Aumento inexplicable del CO₂ espirado, rigidez del masetero, taquicardia, acidosis mixta y rigidez generalizada. La fiebre es un signo tardío.', c: '#e03131' },
          { e: 'Paso 2', t: 'Suspender el desencadenante', d: 'Retirar el halogenado y la succinilcolina, hiperventilar con oxígeno al 100% con flujos altos y pedir ayuda.', c: '#f76707' },
          { e: 'Paso 3', t: 'Dantroleno', d: '2.5 mg/kg intravenoso, repetido hasta que ceda (puede requerir 10 mg/kg o más). Bloquea el receptor de rianodina y detiene la liberación de calcio.', c: '#0c8599' },
          { e: 'Paso 4', t: 'Soporte', d: 'Enfriamiento activo, corregir acidosis e hiperpotasemia, mantener diuresis para proteger el riñón de la mioglobinuria y vigilar en terapia intensiva 24 a 48 horas.', c: '#2f9e44' }
        ] },
        { tabla: { cab: ['', 'Hipertermia maligna', 'Síndrome neuroléptico maligno', 'Síndrome serotoninérgico'], filas: [
          ['Desencadenante', 'Halogenados y succinilcolina', 'Antipsicóticos (bloqueo D2) o retiro de dopaminérgicos', 'ISRS, IMAO, tramadol, linezolid, combinaciones'],
          ['Inicio', 'Minutos a horas tras la anestesia', 'Días a semanas', 'Horas'],
          ['Rigidez', 'Generalizada, maseterina', '"En tubo de plomo"', 'Predominio en miembros inferiores'],
          ['Reflejos', 'Normales o disminuidos', 'Disminuidos', '**Hiperreflexia y clonus**'],
          ['Pupilas', 'Normales', 'Normales', 'Midriasis'],
          ['Tratamiento', '**Dantroleno**', 'Dantroleno o bromocriptina; suspender el antipsicótico', '**Ciproheptadina**; suspender el serotoninérgico']
        ] } },
        { mnemo: 'Los tres síndromes hipertérmicos se separan por la exploración: **quirófano con gas → hipertermia maligna**; **antipsicótico con rigidez en tubo de plomo y reflejos bajos → neuroléptico maligno**; **antidepresivo con clonus e hiperreflexia → serotoninérgico**. El clonus es el dato que más rápido te lleva al serotoninérgico.' },
        { ul: [
          '**Despertar intraoperatorio:** más frecuente en cesárea, trauma y cirugía cardiaca, donde se usan dosis bajas de anestésico; el riesgo aumenta si hay relajante muscular, porque el paciente no puede avisar. Se previene vigilando la profundidad anestésica.',
          '**Náusea y vómito posoperatorios:** factores de riesgo clásicos son ser mujer, no fumar, antecedente de cinetosis o de náusea previa y uso de opioides. Profilaxis con ondansetrón, dexametasona y, en los casos de alto riesgo, anestesia total intravenosa con propofol.',
          '**Laringoespasmo:** se maneja con presión positiva y profundización de la anestesia; si no cede, succinilcolina en dosis baja.',
          '**Apnea prolongada tras succinilcolina:** sospecha de pseudocolinesterasa atípica. Se mantiene ventilado y sedado hasta que recupere; se estudia después con el número de dibucaína.'
        ] },
        { ojo: 'En el paciente con antecedente de **hipertermia maligna** la anestesia es perfectamente posible: se usa una máquina preparada sin halogenados y se emplean propofol, opioides, óxido nitroso y relajantes no despolarizantes. La prueba diagnóstica de referencia es la **contractura con halotano y cafeína**, y el gen más implicado es *RYR1*.' }
      ] }
  ],

  tarjetas: [
    { id: 'ag-t1', s: 'halogenados', f: '¿Qué mide la CAM y cómo se interpreta?', b: 'La concentración alveolar mínima a la que el 50% de los pacientes no se mueve ante la incisión. Mide potencia: a menor CAM, más potente el gas.' },
    { id: 'ag-t2', s: 'halogenados', f: '¿Qué mide el coeficiente de partición sangre-gas?', b: 'La velocidad de inducción y despertar. A menor solubilidad en sangre, más rápido sube la presión alveolar y más rápido duerme y despierta el paciente.' },
    { id: 'ag-t3', s: 'halogenados', f: 'CAM aproximada de los anestésicos inhalados', b: ['Halotano 0.75%', 'Isoflurano 1.2%', 'Sevoflurano 2%', 'Desflurano 6%', 'Óxido nitroso más de 100% (no anestesia solo)'] },
    { id: 'ag-t4', s: 'halogenados', f: '¿Qué factores BAJAN la CAM?', b: ['Edad avanzada', 'Hipotermia', 'Embarazo', 'Opioides y benzodiacepinas', 'Intoxicación alcohólica aguda', 'Hiponatremia'] },
    { id: 'ag-t5', s: 'halogenados', f: '¿Qué factores SUBEN la CAM?', b: ['Niños pequeños', 'Hipertermia', 'Alcoholismo crónico', 'Anfetaminas y cocaína', 'Pelirrojos'] },
    { id: 'ag-t6', s: 'halogenados', f: '¿Por qué el sevoflurano es el gas de la inducción inhalada en niños?', b: 'Porque no irrita la vía aérea: tiene olor agradable y no provoca tos ni laringoespasmo.' },
    { id: 'ag-t7', s: 'halogenados', f: '¿Cuál es el halogenado de despertar más rápido y cuál es su desventaja?', b: 'El desflurano, por su baja solubilidad. Es muy irritante para la vía aérea (no sirve para inducción) y puede producir taquicardia e hipertensión si se aumenta rápido.' },
    { id: 'ag-t8', s: 'halogenados', f: '¿Qué efecto adverso característico tiene el halotano?', b: 'La hepatitis por halotano (necrosis hepática inmunomediada), además de arritmias por sensibilización a catecolaminas y depresión miocárdica.' },
    { id: 'ag-t9', s: 'halogenados', f: '¿Por qué el óxido nitroso no se usa solo?', b: 'Porque su CAM es mayor de 100%: no alcanza profundidad anestésica. Se usa como coadyuvante por su potente efecto analgésico y su inicio rapidísimo.' },
    { id: 'ag-t10', s: 'halogenados', f: '¿Cuándo está contraindicado el óxido nitroso?', b: ['Neumotórax', 'Oclusión intestinal', 'Embolia aérea', 'Cirugía de oído medio', 'Cirugía de retina con gas intraocular'] },
    { id: 'ag-t11', s: 'halogenados', f: '¿Qué es la hipoxia por difusión y cómo se previene?', b: 'Al suspender el óxido nitroso, el gas sale masivamente al alveolo y diluye el oxígeno. Se previene administrando oxígeno al 100% durante unos minutos al final de la anestesia.' },
    { id: 'ag-t12', s: 'halogenados', f: '¿Qué efecto hematológico tiene el óxido nitroso con uso prolongado o repetido?', b: 'Inactiva la vitamina B12 (oxida el cobalto): anemia megaloblástica y mielopatía por degeneración combinada subaguda.' },
    { id: 'ag-t13', s: 'halogenados', f: 'Efectos generales de todos los halogenados', b: ['Depresión respiratoria y cardiovascular dosis-dependiente', 'Broncodilatación', 'Relajación del músculo liso uterino (riesgo de atonía)', 'Potencian a los relajantes no despolarizantes', 'Pueden desencadenar hipertermia maligna'] },
    { id: 'ag-t14', s: 'relajantes', f: '¿Cuál es el mecanismo de la succinilcolina?', b: 'Es un agonista nicotínico que despolariza la placa motora y la mantiene despolarizada (bloqueo fase I): primero hay fasciculaciones y luego parálisis flácida.' },
    { id: 'ag-t15', s: 'relajantes', f: 'Inicio y duración de la succinilcolina', b: 'Inicio en 45 segundos y duración de 5 a 10 minutos. La degrada la pseudocolinesterasa plasmática.' },
    { id: 'ag-t16', s: 'relajantes', f: 'Contraindicaciones de la succinilcolina', b: ['Quemaduras o traumatismo de más de 24 a 48 horas', 'Lesión medular y denervación', 'Enfermedades neuromusculares y miopatías', 'Rabdomiólisis e hiperpotasemia', 'Antecedente de hipertermia maligna', 'Intoxicación por organofosforados'] },
    { id: 'ag-t17', s: 'relajantes', f: '¿Por qué la succinilcolina causa hiperpotasemia en el quemado o el lesionado medular?', b: 'Porque la denervación multiplica los receptores nicotínicos por toda la membrana muscular: al despolarizarse todos sale mucho potasio y puede haber paro cardiaco.' },
    { id: 'ag-t18', s: 'relajantes', f: '¿Qué es la apnea prolongada tras succinilcolina?', b: 'Un déficit genético de pseudocolinesterasa (variante atípica): el fármaco no se degrada y la parálisis dura horas. Se mantiene al paciente ventilado y sedado; se confirma con el número de dibucaína.' },
    { id: 'ag-t19', s: 'relajantes', f: '¿Cómo se revierte un relajante no despolarizante?', b: 'Con neostigmina más atropina o glicopirrolato, o con sugammadex si es rocuronio o vecuronio (no necesita antimuscarínico).' },
    { id: 'ag-t20', s: 'relajantes', f: '¿Qué efecto tienen los anticolinesterásicos sobre cada tipo de relajante?', b: 'Prolongan el bloqueo de la succinilcolina (hay más acetilcolina que despolariza) y revierten el de los no despolarizantes (la acetilcolina compite y gana).' },
    { id: 'ag-t21', s: 'relajantes', f: '¿Qué relajantes se prefieren en insuficiencia renal o hepática?', b: 'Cisatracurio y atracurio: se eliminan por degradación de Hofmann, espontánea y dependiente de pH y temperatura.' },
    { id: 'ag-t22', s: 'relajantes', f: '¿Qué fármacos potencian el bloqueo neuromuscular?', b: ['Aminoglucósidos', 'Magnesio', 'Calcioantagonistas', 'Litio', 'Anestésicos inhalados'] },
    { id: 'ag-t23', s: 'relajantes', f: '¿Cómo se vigila el bloqueo residual antes de extubar?', b: 'Con el tren de cuatro: se requiere una relación mayor de 0.9 para extubar con seguridad y evitar hipoxemia y broncoaspiración.' },
    { id: 'ag-t24', s: 'hipertermia', f: '¿Qué desencadena la hipertermia maligna y cuál es su mecanismo?', b: 'Los anestésicos halogenados y la succinilcolina, en portadores de una mutación del receptor de rianodina (RYR1): se libera calcio descontrolado del retículo sarcoplásmico.' },
    { id: 'ag-t25', s: 'hipertermia', f: '¿Cuál es el primer signo de la hipertermia maligna?', b: 'El aumento inexplicable del CO₂ espirado (hipercapnia), junto con rigidez maseterina y taquicardia. La fiebre es un signo tardío.' },
    { id: 'ag-t26', s: 'hipertermia', f: 'Tratamiento de la hipertermia maligna', b: ['Suspender halogenado y succinilcolina; oxígeno al 100% con flujos altos', 'Dantroleno 2.5 mg/kg IV, repetido hasta que ceda', 'Enfriamiento activo', 'Corregir acidosis e hiperpotasemia', 'Mantener diuresis por la mioglobinuria y vigilar 24 a 48 horas'] },
    { id: 'ag-t27', s: 'hipertermia', f: '¿Cómo se diferencian hipertermia maligna, síndrome neuroléptico maligno y serotoninérgico?', b: ['Hipertermia maligna: quirófano con gas o succinilcolina; dantroleno', 'Neuroléptico maligno: antipsicótico, rigidez en tubo de plomo, reflejos bajos; dantroleno o bromocriptina', 'Serotoninérgico: antidepresivo, clonus e hiperreflexia, midriasis; ciproheptadina'] },
    { id: 'ag-t28', s: 'hipertermia', f: '¿Cómo se anestesia a un paciente con antecedente de hipertermia maligna?', b: 'Con máquina preparada sin halogenados: propofol, opioides, óxido nitroso y relajantes no despolarizantes. El diagnóstico de referencia es la prueba de contractura con halotano y cafeína.' },
    { id: 'ag-t29', s: 'hipertermia', f: 'Factores de riesgo de náusea y vómito posoperatorios', b: ['Sexo femenino', 'No fumador', 'Antecedente de cinetosis o de náusea posoperatoria', 'Uso de opioides', 'Anestesia inhalada y óxido nitroso'] },
    { id: 'ag-t30', s: 'hipertermia', f: '¿En qué cirugías es más frecuente el despertar intraoperatorio?', b: 'En cesárea, trauma y cirugía cardiaca, donde se usan dosis bajas de anestésico. El relajante muscular lo agrava porque impide que el paciente avise.' }
  ],

  quiz: [
    { id: 'ag-q1', q: 'Un anestésico inhalado con CAM baja es:', o: ['Poco potente', 'Muy potente', 'De inducción rápida', 'De despertar lento'], r: 1, exp: 'La CAM mide potencia: se necesita poca concentración para evitar el movimiento. La velocidad la determina la solubilidad en sangre.' },
    { id: 'ag-q2', q: 'El gas con despertar más rápido es:', o: ['Halotano', 'Isoflurano', 'Desflurano', 'Sevoflurano'], r: 2, exp: 'Su bajísima solubilidad en sangre lo hace el más rápido en entrar y salir, aunque es muy irritante para la vía aérea.' },
    { id: 'ag-q3', q: 'El óxido nitroso está contraindicado en:', o: ['Asma', 'Neumotórax', 'Hipertensión', 'Diabetes'], r: 1, exp: 'Difunde hacia las cavidades con aire mucho más rápido de lo que sale el nitrógeno y las expande. También en oclusión intestinal, embolia aérea y cirugía de oído medio o retina.' },
    { id: 'ag-q4', q: 'La hipoxia por difusión ocurre:', o: ['Al inicio de la anestesia con halotano', 'Al suspender el óxido nitroso', 'Al usar desflurano', 'Al revertir con sugammadex'], r: 1, exp: 'La salida masiva del óxido nitroso diluye el oxígeno alveolar. Se previene con oxígeno al 100% al final de la anestesia.' },
    { id: 'ag-q5', q: 'El primer signo de la hipertermia maligna suele ser:', o: ['La fiebre', 'El aumento inexplicable del CO₂ espirado', 'La bradicardia', 'La hipotensión'], r: 1, exp: 'El hipermetabolismo muscular produce mucho CO₂ antes de que suba la temperatura, que es un signo tardío.' },
    { id: 'ag-q6', q: 'El tratamiento específico de la hipertermia maligna es:', o: ['Bromocriptina', 'Dantroleno', 'Ciproheptadina', 'Fisostigmina'], r: 1, exp: 'Bloquea el receptor de rianodina y frena la liberación de calcio. Se acompaña de suspender el agente, enfriar y corregir acidosis e hiperpotasemia.' },
    { id: 'ag-q7', q: 'La succinilcolina está contraindicada en:', o: ['Intubación de secuencia rápida en paciente sano', 'Lesión medular de 2 semanas de evolución', 'Laringoespasmo agudo', 'Cirugía electiva breve'], r: 1, exp: 'La denervación multiplica los receptores nicotínicos y la despolarización masiva libera potasio suficiente para causar un paro.' },
    { id: 'ag-q8', q: 'La neostigmina, sobre el bloqueo por succinilcolina:', o: ['Lo revierte', 'Lo prolonga', 'No lo modifica', 'Lo convierte en despolarizante'], r: 1, exp: 'Más acetilcolina refuerza la despolarización de la placa. Solo revierte a los no despolarizantes.' },
    { id: 'ag-q9', q: 'El relajante muscular de elección en insuficiencia renal y hepática es:', o: ['Vecuronio', 'Rocuronio', 'Cisatracurio', 'Pancuronio'], r: 2, exp: 'Se elimina por degradación de Hofmann, un proceso espontáneo independiente del hígado y el riñón.' },
    { id: 'ag-q10', q: 'El sugammadex se diferencia de la neostigmina en que:', o: ['Aumenta más la acetilcolina', 'Encapsula al rocuronio y no requiere antimuscarínico', 'Revierte la succinilcolina', 'Solo sirve en bloqueo superficial'], r: 1, exp: 'Al no actuar sobre la colinesterasa, no produce efectos muscarínicos y revierte incluso bloqueos profundos en minutos.' },
    { id: 'ag-q11', q: 'Un paciente presenta apnea de 4 horas tras una dosis única de succinilcolina. La causa es:', o: ['Hipertermia maligna', 'Déficit de pseudocolinesterasa', 'Sobredosis de opioide', 'Bloqueo residual por rocuronio'], r: 1, exp: 'La variante atípica de la enzima no degrada el fármaco. Se mantiene ventilado y sedado hasta la recuperación espontánea.' },
    { id: 'ag-q12', q: '¿Qué factor BAJA la concentración alveolar mínima?', o: ['Fiebre', 'Alcoholismo crónico', 'Embarazo', 'Consumo de anfetaminas'], r: 2, exp: 'También la bajan la edad avanzada, la hipotermia, los opioides y las benzodiacepinas: hace falta menos gas.' },
    { id: 'ag-q13', q: 'Paciente con rigidez "en tubo de plomo", fiebre y CK elevada 5 días después de iniciar haloperidol. El cuadro es:', o: ['Hipertermia maligna', 'Síndrome neuroléptico maligno', 'Síndrome serotoninérgico', 'Golpe de calor'], r: 1, exp: 'El antecedente de antipsicótico, el inicio en días y los reflejos disminuidos lo separan del serotoninérgico, que cursa con clonus e hiperreflexia.' },
    { id: 'ag-q14', q: 'El anestésico inhalado que se prefiere para inducción en niños es:', o: ['Desflurano', 'Sevoflurano', 'Isoflurano', 'Óxido nitroso solo'], r: 1, exp: 'No irrita la vía aérea, por lo que permite una inducción con mascarilla sin tos ni laringoespasmo.' },
    { id: 'ag-q15', q: 'La relajación uterina producida por los halogenados puede causar:', o: ['Parto precipitado', 'Atonía uterina y hemorragia en cesárea', 'Hipertensión materna', 'Sufrimiento fetal por vasoconstricción'], r: 1, exp: 'Por eso en cesárea se limita la concentración de halogenado y se usan uterotónicos como la oxitocina tras la extracción.' }
  ],

  casosBanco: ['snc10'],
  casos: [
    { id: 'ag-c1', caso: 'Hombre de 19 años en apendicectomía bajo sevoflurano. Tras la succinilcolina presenta rigidez del masetero que dificulta la intubación. A los 20 minutos el CO₂ espirado sube de 35 a 70 mmHg pese a hiperventilar, FC 150 lpm, rigidez generalizada y temperatura de 39.5 °C en ascenso.',
      q: '¿Cuál es el tratamiento específico y su mecanismo?', o: ['Bromocriptina, agonista dopaminérgico', 'Dantroleno, bloquea el receptor de rianodina', 'Ciproheptadina, antagonista serotoninérgico', 'Paracetamol y medios físicos'], r: 1,
      exp: 'Es una hipertermia maligna. La mutación del receptor de rianodina permite una liberación descontrolada de calcio del retículo sarcoplásmico: el músculo entra en contracción e hipermetabolismo, con producción masiva de CO₂, acidosis, rabdomiólisis e hipertermia. El dantroleno bloquea ese canal y revierte el cuadro. Se suspende el halogenado, se ventila con oxígeno al 100% y se corrigen acidosis e hiperpotasemia.',
      perla: 'La rigidez maseterina tras succinilcolina en un paciente joven obliga a sospecharla de inmediato, antes de que aparezca la fiebre.', ref: 'MHAUS; Katzung, cap. 27' },
    { id: 'ag-c2', caso: 'Mujer de 45 años con obesidad se somete a colecistectomía laparoscópica ambulatoria. El anestesiólogo quiere el despertar más rápido posible para el alta el mismo día.',
      q: '¿Qué anestésico inhalado elige y por qué?', o: ['Halotano, por ser el más potente', 'Desflurano, por su baja solubilidad en sangre', 'Isoflurano, por ser el más barato', 'Óxido nitroso solo, por su rapidez'], r: 1,
      exp: 'La velocidad de despertar depende de la solubilidad en sangre: el desflurano, con el coeficiente más bajo, se elimina muy rápido, lo que resulta especialmente útil en el obeso y en cirugía ambulatoria. Su limitación es que irrita la vía aérea, por lo que no se usa para la inducción (que se hace con propofol intravenoso).',
      perla: 'El óxido nitroso es rapidísimo pero su CAM es mayor de 100%: nunca anestesia solo.', ref: 'Katzung, cap. 25' },
    { id: 'ag-c3', caso: 'Paciente de 30 años con lesión medular cervical de 10 días requiere cirugía urgente. El residente planea intubación de secuencia rápida con succinilcolina.',
      q: '¿Qué complicación puede producirse y cuál es la alternativa?', o: ['Hipertermia maligna; usar halotano', 'Hiperpotasemia con paro cardiaco; usar rocuronio', 'Apnea prolongada; usar cisatracurio', 'Bradicardia; premedicar con atropina'], r: 1,
      exp: 'A partir de las 24 a 48 horas de la denervación, los receptores nicotínicos proliferan y se extienden por toda la membrana muscular. La succinilcolina los despolariza todos y libera una cantidad masiva de potasio, con riesgo de arritmia y paro. El rocuronio en dosis alta logra condiciones de intubación en unos 60 segundos y puede revertirse con sugammadex.',
      perla: 'La ventana de riesgo dura meses: no se trata solo de los primeros días.', ref: 'Katzung, cap. 27' },
    { id: 'ag-c4', caso: 'Durante una cirugía de oído medio, el anestesiólogo utiliza óxido nitroso al 70%. El cirujano refiere que la membrana timpánica se está abombando y dificulta el procedimiento.',
      q: '¿Cuál es la explicación?', o: ['Edema por la manipulación quirúrgica', 'El óxido nitroso difunde al oído medio y expande el gas atrapado', 'Hipertensión arterial', 'Reacción alérgica al halogenado'], r: 1,
      exp: 'El óxido nitroso es mucho más soluble que el nitrógeno: entra a las cavidades cerradas más rápido de lo que el nitrógeno sale, con lo que aumenta su volumen y su presión. Por eso está contraindicado en cirugía de oído medio, neumotórax, oclusión intestinal, embolia aérea y cirugía de retina con gas.',
      perla: 'El mismo mecanismo explica por qué puede expandir el globo del tubo endotraqueal durante la cirugía.', ref: 'Goodman & Gilman, cap. 23' },
    { id: 'ag-c5', caso: 'Al final de una cirugía abdominal, un paciente de 68 años con enfermedad renal crónica que recibió vecuronio no recupera fuerza suficiente. El tren de cuatro muestra una relación de 0.4. Se administra neostigmina sola.',
      q: '¿Qué complicación se puede esperar y qué faltó?', o: ['Hipertensión; faltó un vasodilatador', 'Bradicardia, broncorrea y sialorrea; faltó atropina o glicopirrolato', 'Hipertermia maligna; faltó dantroleno', 'Hipoglucemia; faltó glucosa'], r: 1,
      exp: 'La neostigmina aumenta la acetilcolina en todas las sinapsis colinérgicas, no solo en la placa: en los receptores muscarínicos produce bradicardia, broncoespasmo, broncorrea, sialorrea y cólico. Por eso siempre se coadministra un antimuscarínico. En este paciente con falla renal habría sido preferible usar cisatracurio desde el inicio, o revertir con sugammadex si el relajante hubiera sido rocuronio o vecuronio.',
      perla: 'Se requiere un tren de cuatro mayor de 0.9 para extubar con seguridad: por debajo hay riesgo de hipoxemia y broncoaspiración.', ref: 'Katzung, cap. 27' },
    { id: 'ag-c6', caso: 'Mujer de 28 años se somete a cesárea bajo anestesia general con isoflurano a concentración alta. Tras la extracción del producto, el útero se mantiene blando y hay sangrado abundante que no responde a masaje.',
      q: '¿Qué papel tiene el anestésico y qué debe hacerse?', o: ['Ninguno; el sangrado es solo obstétrico', 'Los halogenados relajan el útero: bajar la concentración y usar uterotónicos', 'El isoflurano causa coagulopatía: transfundir plasma', 'Cambiar a óxido nitroso para contraer el útero'], r: 1,
      exp: 'Todos los anestésicos halogenados relajan el músculo liso uterino de forma dosis-dependiente y pueden favorecer la atonía. La conducta es reducir la concentración del gas en cuanto nace el producto, profundizar con agentes intravenosos si hace falta y administrar uterotónicos (oxitocina y, según el caso, carbetocina, misoprostol o ergonovina).',
      perla: 'Esa misma relajación uterina se aprovecha de forma deliberada en maniobras como la extracción de una placenta retenida.', ref: 'Katzung, cap. 25; guías de hemorragia obstétrica' }
  ]
};
