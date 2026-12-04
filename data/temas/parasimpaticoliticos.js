/* Tema: Parasimpaticolíticos (antimuscarínicos y bloqueadores nicotínicos).
   Fuentes: Katzung, 16.ª ed., cap. 8 y 27; Goodman & Gilman, 14.ª ed., cap. 9; criterios de Beers; GPC EPOC y vejiga hiperactiva. */
window.TEMAS = window.TEMAS || {};
window.TEMAS.parasimpaticoliticos = {
  id: 'parasimpaticoliticos', modulo: 'm2', nombre: 'Parasimpaticolíticos', color: '#1098ad',
  intro: 'Bloquean el receptor muscarínico y por eso producen siempre la misma lista: seco, dilatado, taquicárdico, estreñido y confuso. Lo que cambia es la vía: atropina al corazón, ipratropio al bronquio, oxibutinina a la vejiga, escopolamina al mareo. Aquí también entran los relajantes musculares, que bloquean el receptor nicotínico.',
  mapa: { centro: 'Parasimpaticolíticos', sub: 'Antagonistas muscarínicos y nicotínicos', ramas: [
    { t: 'Antimuscarínicos sistémicos', s: 'cuerpo entero', c: '#1098ad', hijos: ['**Atropina**: bradicardia y antídoto', '**Escopolamina**: mareo (parche)', '**Glicopirrolato**: no cruza al cerebro', '**Butilhioscina**: cólico'] },
    { t: 'Por órgano', s: 'uso local', c: '#0c8599', hijos: ['**Bronquio**: ipratropio, tiotropio', '**Vejiga**: oxibutinina, tolterodina, solifenacina', '**Ojo**: tropicamida, ciclopentolato, atropina', '**Estómago**: pirenzepina (histórico)'] },
    { t: 'Nervioso central', s: 'cruzan la barrera', c: '#7048e8', hijos: ['**Biperideno, trihexifenidilo**: parkinsonismo por antipsicóticos', 'Antihistamínicos de 1.ª generación', 'Tricíclicos y antipsicóticos típicos'] },
    { t: 'Bloqueadores nicotínicos', s: 'placa y ganglio', c: '#e03131', hijos: ['**Despolarizante**: succinilcolina', '**No despolarizantes**: rocuronio, vecuronio, cisatracurio, atracurio', 'Ganglioplégicos: trimetafán (histórico)'] },
    { t: 'Adversos y riesgos', s: 'lo que preguntan', c: '#f08c00', hijos: ['Síndrome anticolinérgico', 'Glaucoma de ángulo cerrado', 'Retención urinaria en próstata', 'Delirio y caídas en el anciano (Beers)'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 8 y 27',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 9',
    'American Geriatrics Society, criterios de Beers',
    'GPC EPOC y GPC incontinencia urinaria, CENETEC'
  ],
  secciones: [
    { id: 'atropina', titulo: 'Atropina y antimuscarínicos sistémicos',
      esencial: 'Al bloquear M se pierde todo lo parasimpático: midriasis y cicloplejía, boca y piel secas, taquicardia, broncodilatación, íleo, retención urinaria y, si el fármaco cruza la barrera, delirio. Atropina para bradicardia sintomática y como antídoto colinérgico; escopolamina para el mareo; glicopirrolato cuando no se quiere efecto central; butilhioscina para el cólico.',
      bloques: [
        { fig: 'antimuscarinicos', pie: 'Un antimuscarínico, órgano por órgano: el mismo bloqueo explica el efecto buscado y el adverso.' },
        { ficha: { t: 'Atropina', sub: 'Antagonista muscarínico no selectivo · alcaloide terciario', ic: 'jeringa', c: '#1098ad', org: ['corazon', 'ojo', 'estomago'], filas: [
          ['Mecanismo', 'Antagonista competitivo de M1, M2 y M3. Al bloquear M2 cardiaco retira el freno vagal y sube la frecuencia; al bloquear M3 seca secreciones, dilata la pupila, relaja el músculo liso y broncodilata'],
          ['Cuándo usarla', '**Bradicardia sintomática** (0.5 a 1 mg IV, repetible hasta 3 mg), **intoxicación por organofosforados y carbamatos** (titulada hasta secar bronquios), premedicación anestésica para reducir secreciones, midriasis y cicloplejía prolongadas, con neostigmina al revertir relajantes'],
          ['Efectos adversos', 'Boca seca, visión borrosa y fotofobia, taquicardia, retención urinaria, estreñimiento, anhidrosis con hipertermia, confusión y delirio (cruza al sistema nervioso central)'],
          ['Contraindicaciones', 'Glaucoma de ángulo cerrado, hiperplasia prostática con obstrucción, íleo y megacolon, taquiarritmias, miastenia gravis, reflujo grave']
        ] } },
        { tabla: { cab: ['Fármaco', 'Particularidad', 'Uso'], filas: [
          ['Atropina', 'Terciaria: cruza al sistema nervioso central', 'Bradicardia, antídoto colinérgico, midriasis prolongada (hasta 1 a 2 semanas), premedicación'],
          ['Escopolamina (hioscina)', 'Terciaria con mucho efecto central y antiemético', 'Parche transdérmico para cinetosis y vértigo; sedación y amnesia; **delirio en ancianos**'],
          ['Butilhioscina (butilescopolamina)', 'Cuaternaria: no cruza al cerebro', 'Cólico biliar, renal e intestinal, y dolor menstrual (espasmolítico)'],
          ['Glicopirrolato', 'Cuaternaria: sin efecto central', 'Reducir secreciones en anestesia y al revertir con neostigmina; hiperhidrosis; sialorrea'],
          ['Homatropina y metescopolamina', 'Variantes', 'Antiespasmódicos y midriáticos de duración intermedia'],
          ['Benztropina, biperideno, trihexifenidilo', 'Terciarias con acción central', 'Distonía aguda y parkinsonismo por antipsicóticos; temblor del parkinson'],
          ['Difenhidramina y otros antihistamínicos de primera generación', 'Bloqueo H1 más antimuscarínico', 'Alergia, insomnio, cinetosis; causa frecuente de síndrome anticolinérgico'],
          ['Antidepresivos tricíclicos y antipsicóticos típicos y clozapina', 'Bloqueo antimuscarínico incidental', 'Explican boca seca, estreñimiento, retención y delirio'],
          ['Oxibutinina y tolterodina', 'Antimuscarínicos vesicales', 'Vejiga hiperactiva (ver la sección de vejiga)']
        ] } },
        { mnemo: 'Para la vía de administración y el efecto central, la regla es la carga: **las aminas cuaternarias (butilhioscina, glicopirrolato, ipratropio, tiotropio) NO cruzan la barrera hematoencefálica ni se absorben bien por boca**; las terciarias (atropina, escopolamina, biperideno, oxibutinina) sí. Por eso la escopolamina marea menos al estómago pero confunde al anciano, y la butilhioscina quita el cólico sin tocar la cabeza.' },
        { ojo: 'En el **algoritmo de bradicardia** la atropina es el primer fármaco (0.5 a 1 mg IV cada 3 a 5 minutos, máximo 3 mg). **Dosis menores de 0.5 mg pueden producir bradicardia paradójica** por efecto sobre receptores presinápticos. No sirve en bloqueo AV de tercer grado con QRS ancho ni en pacientes trasplantados (corazón denervado): ahí se va a marcapasos o a infusión de catecolaminas.' }
      ] },
    { id: 'organos', titulo: 'Antimuscarínicos por órgano: bronquio, vejiga y ojo',
      esencial: 'Inhalados (ipratropio, tiotropio): broncodilatadores de la EPOC, casi sin efectos sistémicos. Vesicales (oxibutinina, tolterodina, solifenacina, darifenacina): vejiga hiperactiva, con la carga anticolinérgica como precio. Oftálmicos (tropicamida, ciclopentolato, atropina): midriasis y cicloplejía para explorar el fondo o tratar la uveítis.',
      bloques: [
        { ficha: { t: 'Antimuscarínicos inhalados', sub: 'Ipratropio (corto) · tiotropio, umeclidinio, glicopirronio (largos)', ic: 'pulmon', c: '#0c8599', org: ['pulmon'], filas: [
          ['Mecanismo', 'Bloquean M3 del músculo liso bronquial y de las glándulas: broncodilatan y reducen la secreción. Son aminas cuaternarias: casi no se absorben'],
          ['Cuándo usarlos', '**EPOC: broncodilatador de base** (de acción larga, solos o con β2); crisis asmática grave y crisis de EPOC (ipratropio junto con salbutamol); rinorrea (ipratropio nasal)'],
          ['Efectos adversos', 'Boca seca y sabor metálico, tos, faringitis; raros: retención urinaria y glaucoma si el aerosol llega al ojo'],
          ['Ojo', 'En EPOC los antimuscarínicos de acción larga son el pilar; en **asma** el control es con corticoide inhalado y el tiotropio solo se agrega como terapia adicional']
        ] } },
        { tabla: { cab: ['Grupo', 'Fármacos', 'Uso y dato clave'], filas: [
          ['Inhalados de acción corta', 'Bromuro de ipratropio', 'Crisis de asma o EPOC junto con salbutamol; efecto en 15 a 30 minutos'],
          ['Inhalados de acción larga', 'Tiotropio, umeclidinio, glicopirronio, aclidinio', 'Mantenimiento de la EPOC (reducen exacerbaciones); tiotropio como terapia adicional en asma grave'],
          ['Vesicales no selectivos', 'Oxibutinina, tolterodina, trospio', 'Vejiga hiperactiva. Oxibutinina es la que más boca seca y confusión produce; el trospio es cuaternario y no cruza al cerebro'],
          ['Vesicales M3 selectivos', 'Solifenacina, darifenacina, fesoterodina', 'Menos efectos centrales; igual causan estreñimiento y boca seca'],
          ['Alternativa sin anticolinérgicos', 'Mirabegrón (agonista β3)', 'De elección cuando hay deterioro cognitivo, glaucoma o estreñimiento importante'],
          ['Oftálmicos de acción corta', 'Tropicamida (4 a 6 h), ciclopentolato (hasta 24 h)', 'Midriasis y cicloplejía para fondo de ojo y refracción en niños'],
          ['Oftálmicos de acción larga', 'Atropina (7 a 14 días), homatropina', 'Uveítis y ambliopía (penalización óptica); midriasis prolongada'],
          ['Digestivos', 'Butilhioscina, diciclomina, pirenzepina (M1, histórica)', 'Cólico y espasmo; la pirenzepina reducía el ácido antes de los inhibidores de bomba']
        ] } },
        { ojo: 'Un antimuscarínico vesical en un **varón con hiperplasia prostática** puede precipitar **retención urinaria aguda**, y en un **anciano con deterioro cognitivo** empeora la confusión. En esos casos se prefiere **mirabegrón**. Y nunca se combina un antimuscarínico vesical con un inhibidor de colinesterasa para el alzhéimer: uno anula al otro.' },
        { p: '**Por qué el ipratropio sirve más en EPOC que en asma.** En la EPOC hay un componente importante de tono colinérgico reversible, y los antimuscarínicos de acción larga reducen exacerbaciones y mejoran la calidad de vida. En el asma el problema central es inflamatorio: el pilar es el corticoide inhalado, con el β2 como broncodilatador, y el antimuscarínico queda como terapia añadida en los casos graves o en la crisis.' },
        { mnemo: 'Midriáticos por duración: **tropicamida** horas (la de la consulta diaria), **ciclopentolato** un día (la de la refracción en niños), **atropina** una a dos semanas (la de la uveítis). Si en el examen aparece un paciente con midriasis que dura días tras unas gotas, piensa en atropina.' }
      ] },
    { id: 'nicotinicos', titulo: 'Bloqueadores nicotínicos: relajantes musculares',
      esencial: 'Succinilcolina: agonista que despolariza y mantiene despolarizada la placa; inicio en 45 segundos, duración de 5 a 10 minutos, produce fasciculaciones y no se revierte. No despolarizantes (-curio y -curonio): antagonistas competitivos, sin fasciculaciones, reversibles con neostigmina o sugammadex.',
      bloques: [
        { tabla: { cab: ['', 'Succinilcolina (despolarizante)', 'No despolarizantes (rocuronio, vecuronio, cisatracurio)'], filas: [
          ['Mecanismo', 'Agonista nicotínico que mantiene la placa despolarizada (bloqueo fase I)', 'Antagonistas competitivos del receptor nicotínico'],
          ['Fasciculaciones', 'Sí, al inicio', 'No'],
          ['Inicio y duración', '45 segundos; 5 a 10 minutos', '1.5 a 3 minutos; 30 a 60 minutos (rocuronio en dosis alta inicia en 60 s)'],
          ['Reversión', 'No se revierte: hay que esperar', 'Neostigmina con atropina, o sugammadex para rocuronio y vecuronio'],
          ['Efecto de los anticolinesterásicos', 'Lo **prolongan**', 'Lo **revierten**'],
          ['Uso típico', 'Intubación de secuencia rápida', 'Mantenimiento del bloqueo en cirugía'],
          ['Riesgos propios', 'Hiperpotasemia, hipertermia maligna, bradicardia en niños, mialgias, aumento de presión intraocular e intracraneal, apnea prolongada si hay deficiencia de pseudocolinesterasa', 'Liberación de histamina (atracurio, mivacurio), bloqueo prolongado con aminoglucósidos o magnesio']
        ] } },
        { ojo: 'La **succinilcolina está contraindicada** cuando hay riesgo de hiperpotasemia: quemaduras extensas o traumatismo de más de 24 a 48 horas, lesión medular o enfermedad neuromuscular con denervación (los receptores nicotínicos se multiplican y liberan mucho potasio), rabdomiólisis, hiperpotasemia conocida, antecedente personal o familiar de **hipertermia maligna** y miopatías. También se evita en intoxicación por organofosforados porque la pseudocolinesterasa está inhibida.' },
        { p: '**Hipertermia maligna:** reacción farmacogenética (receptor de rianodina) desencadenada por **succinilcolina y anestésicos halogenados**. Da rigidez maseterina, hipercapnia, hipertermia, acidosis y rabdomiólisis. El tratamiento es **dantroleno**, suspender el desencadenante, enfriar y corregir la acidosis y la hiperpotasemia.' },
        { ul: [
          '**Cisatracurio y atracurio** se eliminan por degradación de Hofmann (espontánea, dependiente de pH y temperatura): son los relajantes de elección en insuficiencia renal y hepática.',
          '**Rocuronio** es la alternativa a la succinilcolina en la intubación de secuencia rápida cuando esta está contraindicada, y existe sugammadex para revertirlo.',
          'Los **aminoglucósidos, el magnesio, los calcioantagonistas y los anestésicos inhalados** potencian el bloqueo neuromuscular.',
          'Los **ganglioplégicos** (hexametonio, trimetafán) bloquean el receptor nicotínico ganglionar: hoy no se usan, pero son el clásico de examen para mostrar qué tono predomina en cada órgano (al bloquear el ganglio se pierde el tono dominante: taquicardia, por el tono vagal perdido, y vasodilatación, por el tono simpático perdido).'
        ] }
      ] },
    { id: 'adversos', titulo: 'Síndrome anticolinérgico, contraindicaciones y el anciano',
      esencial: 'La intoxicación es la caricatura del efecto: midriasis, piel seca y caliente, rubor, hipertermia, taquicardia, íleo, retención urinaria y delirio agitado. El antídoto es la fisostigmina. En el anciano, la carga anticolinérgica acumulada causa caídas, retención, estreñimiento y deterioro cognitivo.',
      bloques: [
        { tabla: { cab: ['Signo', 'Mecanismo', 'Frase clásica'], filas: [
          ['Rubor cutáneo', 'Vasodilatación compensatoria para disipar calor', 'Rojo como betabel'],
          ['Piel y mucosas secas', 'Bloqueo M3 glandular (y de las sudoríparas, que son colinérgicas)', 'Seco como hueso'],
          ['Hipertermia', 'No puede sudar', 'Caliente como liebre'],
          ['Midriasis y cicloplejía', 'Bloqueo del esfínter del iris y del músculo ciliar', 'Ciego como murciélago'],
          ['Delirio agitado y alucinaciones', 'Bloqueo muscarínico central (solo fármacos terciarios)', 'Loco como sombrerero'],
          ['Retención urinaria y globo vesical', 'El detrusor no contrae', 'Lleno como un tonel'],
          ['Taquicardia', 'Pérdida del freno vagal M2', '—'],
          ['Íleo y ruidos ausentes', 'Pérdida de la peristalsis M3', '—']
        ] } },
        { ojo: 'La **hipertermia anticolinérgica no responde al paracetamol**: el problema es que el paciente no puede sudar. Se trata con medidas físicas de enfriamiento e hidratación. Y el **antídoto es la fisostigmina**, que está contraindicada si se sospechan **antidepresivos tricíclicos con QRS ancho** por riesgo de convulsiones y asistolia: ahí se usa bicarbonato.' },
        { tabla: { cab: ['Contraindicación', 'Por qué', 'Ejemplos de fármacos a evitar'], filas: [
          ['Glaucoma de ángulo cerrado', 'La midriasis cierra el ángulo y desencadena la crisis', 'Atropina, escopolamina, antihistamínicos, oxibutinina, tricíclicos, midriáticos'],
          ['Hiperplasia prostática con obstrucción', 'El detrusor no contrae: retención aguda', 'Oxibutinina, antihistamínicos de primera generación, descongestivos'],
          ['Íleo, megacolon y estenosis digestiva', 'Pérdida de la peristalsis', 'Antiespasmódicos, tricíclicos, opioides asociados'],
          ['Miastenia gravis', 'Empeora la transmisión en la placa (los nicotínicos) y descompensa', 'Relajantes musculares; precaución con antimuscarínicos'],
          ['Reflujo grave y acalasia', 'Relaja el esfínter esofágico inferior', 'Antiespasmódicos'],
          ['Demencia y deterioro cognitivo', 'Delirio, caídas y peor cognición', 'Oxibutinina, escopolamina, difenhidramina, biperideno'],
          ['Taquiarritmias', 'Aumentan la frecuencia', 'Atropina, antimuscarínicos vesicales']
        ] } },
        { p: '**La carga anticolinérgica en el anciano** es uno de los puntos favoritos de los criterios de Beers: antihistamínicos de primera generación, oxibutinina, escopolamina, tricíclicos, antipsicóticos típicos, biperideno y algunos antiespasmódicos se suman y producen un cuadro de confusión, caídas, estreñimiento, retención urinaria y boca seca que con frecuencia se atribuye a "la edad" o a la demencia. Antes de agregar un fármaco nuevo, se revisa la lista completa y se retira lo que se pueda.' },
        { mnemo: 'Las tres parejas opuestas que el examen pregunta sin parar: **pilocarpina (miosis) ↔ atropina (midriasis)**; **neostigmina (más acetilcolina) ↔ atropina (bloquea el receptor)**; **fisostigmina (antídoto del anticolinérgico) ↔ atropina (antídoto del colinérgico)**.' }
      ] }
  ],

  tarjetas: [
    { id: 'pl-t1', s: 'atropina', f: 'Efectos de bloquear los receptores muscarínicos, órgano por órgano', b: ['Ojo: midriasis, cicloplejía y visión borrosa de cerca', 'Glándulas: boca seca, ojo seco, anhidrosis', 'Corazón: taquicardia', 'Bronquio: broncodilatación y menos secreción', 'Digestivo: íleo y estreñimiento', 'Vejiga: retención urinaria', 'Sistema nervioso central: confusión y delirio (solo los terciarios)'] },
    { id: 'pl-t2', s: 'atropina', f: 'Dosis de atropina en bradicardia sintomática', b: '0.5 a 1 mg intravenosos cada 3 a 5 minutos, hasta un máximo de 3 mg. Dosis menores de 0.5 mg pueden causar bradicardia paradójica.' },
    { id: 'pl-t3', s: 'atropina', f: '¿Cuándo NO funciona la atropina para la bradicardia?', b: ['Bloqueo AV de tercer grado con QRS ancho', 'Corazón trasplantado (denervado)', 'Bradicardia por hipoxia o por intoxicación por β-bloqueadores o calcioantagonistas (ahí hacen falta otros antídotos)'] },
    { id: 'pl-t4', s: 'atropina', f: 'Indicaciones de la atropina', b: ['Bradicardia sintomática', 'Intoxicación por organofosforados y carbamatos', 'Junto con neostigmina al revertir relajantes musculares', 'Premedicación anestésica para reducir secreciones', 'Midriasis y cicloplejía prolongadas (uveítis)'] },
    { id: 'pl-t5', s: 'atropina', f: '¿Qué antimuscarínicos NO cruzan la barrera hematoencefálica y por qué?', b: 'Las aminas cuaternarias: butilhioscina, glicopirrolato, ipratropio, tiotropio y trospio. Su carga positiva permanente lo impide.' },
    { id: 'pl-t6', s: 'atropina', f: '¿Para qué sirve la escopolamina y qué riesgo tiene en el anciano?', b: 'Parche transdérmico para cinetosis y vértigo (es el mejor antiemético antimuscarínico). En el anciano produce confusión, delirio y retención urinaria.' },
    { id: 'pl-t7', s: 'atropina', f: '¿Por qué se prefiere glicopirrolato a atropina en anestesia?', b: 'Porque es cuaternario: reduce secreciones y bloquea los efectos muscarínicos de la neostigmina sin causar confusión ni delirio posoperatorio.' },
    { id: 'pl-t8', s: 'atropina', f: '¿Para qué sirve la butilhioscina?', b: 'Antiespasmódico del cólico biliar, renal, intestinal y menstrual. Es cuaternaria: no produce efectos centrales.' },
    { id: 'pl-t9', s: 'atropina', f: '¿Qué antimuscarínicos se usan en el parkinsonismo inducido por antipsicóticos?', b: 'Biperideno, trihexifenidilo y benztropina (y difenhidramina en la distonía aguda). Restauran el equilibrio dopamina-acetilcolina en los ganglios basales.' },
    { id: 'pl-t10', s: 'organos', f: '¿Cuáles son los antimuscarínicos inhalados y para qué se usan?', b: ['Ipratropio (acción corta): crisis de asma o EPOC, junto con salbutamol', 'Tiotropio, umeclidinio, glicopirronio, aclidinio (acción larga): mantenimiento de la EPOC'] },
    { id: 'pl-t11', s: 'organos', f: '¿Por qué los antimuscarínicos inhalados casi no dan efectos sistémicos?', b: 'Porque son aminas cuaternarias que no se absorben bien desde la vía aérea ni el tubo digestivo. Lo más frecuente es boca seca y sabor metálico.' },
    { id: 'pl-t12', s: 'organos', f: '¿Qué lugar tiene el tiotropio en el asma?', b: 'Terapia añadida en asma grave mal controlada, nunca el pilar: el control del asma se basa en el corticoide inhalado.' },
    { id: 'pl-t13', s: 'organos', f: '¿Cuáles son los antimuscarínicos para vejiga hiperactiva?', b: ['Oxibutinina (la que más efectos adversos da)', 'Tolterodina y fesoterodina', 'Solifenacina y darifenacina (M3 selectivas)', 'Trospio (cuaternario: no cruza al cerebro)'] },
    { id: 'pl-t14', s: 'organos', f: '¿Cuándo se prefiere mirabegrón en lugar de un antimuscarínico vesical?', b: ['Deterioro cognitivo o demencia', 'Glaucoma de ángulo cerrado', 'Estreñimiento o boca seca importantes', 'Riesgo de retención urinaria (hiperplasia prostática)'] },
    { id: 'pl-t15', s: 'organos', f: 'Midriáticos y su duración', b: ['Tropicamida: 4 a 6 horas (fondo de ojo de rutina)', 'Ciclopentolato: hasta 24 horas (refracción en niños)', 'Atropina: 7 a 14 días (uveítis, ambliopía)'] },
    { id: 'pl-t16', s: 'organos', f: '¿Qué es la cicloplejía y para qué se usa?', b: 'La parálisis del músculo ciliar por bloqueo M3: impide la acomodación (no se enfoca de cerca). Sirve para refracción objetiva en niños y para aliviar el dolor de la uveítis.' },
    { id: 'pl-t17', s: 'nicotinicos', f: '¿Cuál es el mecanismo de la succinilcolina y cuánto dura?', b: 'Es agonista nicotínico que mantiene la placa despolarizada (bloqueo fase I): produce fasciculaciones y luego parálisis. Inicia en 45 segundos y dura 5 a 10 minutos; la degrada la pseudocolinesterasa.' },
    { id: 'pl-t18', s: 'nicotinicos', f: 'Contraindicaciones de la succinilcolina', b: ['Quemaduras o trauma de más de 24 a 48 horas', 'Lesión medular y enfermedades con denervación', 'Rabdomiólisis e hiperpotasemia', 'Antecedente de hipertermia maligna', 'Miopatías y distrofias', 'Intoxicación por organofosforados'] },
    { id: 'pl-t19', s: 'nicotinicos', f: '¿Por qué la succinilcolina causa hiperpotasemia en el quemado o el lesionado medular?', b: 'Porque la denervación multiplica los receptores nicotínicos en la membrana muscular: al despolarizarse todos sale mucho potasio, con riesgo de paro.' },
    { id: 'pl-t20', s: 'nicotinicos', f: '¿Qué es la hipertermia maligna y cómo se trata?', b: 'Reacción farmacogenética del receptor de rianodina ante succinilcolina y halogenados: rigidez maseterina, hipercapnia, hipertermia, acidosis y rabdomiólisis. Se trata con dantroleno, suspensión del agente, enfriamiento y corrección metabólica.' },
    { id: 'pl-t21', s: 'nicotinicos', f: '¿Cómo actúan los relajantes no despolarizantes y cómo se revierten?', b: 'Son antagonistas competitivos del receptor nicotínico: no hay fasciculaciones. Se revierten con neostigmina más atropina, o con sugammadex en el caso de rocuronio y vecuronio.' },
    { id: 'pl-t22', s: 'nicotinicos', f: '¿Qué relajantes se prefieren en insuficiencia renal o hepática y por qué?', b: 'Cisatracurio y atracurio: se eliminan por degradación de Hofmann, un proceso espontáneo que depende del pH y la temperatura, no del hígado ni del riñón.' },
    { id: 'pl-t23', s: 'nicotinicos', f: '¿Qué efecto tienen los anticolinesterásicos sobre cada tipo de relajante?', b: 'Prolongan el bloqueo de la succinilcolina (hay más acetilcolina que despolariza) y revierten el de los no despolarizantes (la acetilcolina compite y gana).' },
    { id: 'pl-t24', s: 'nicotinicos', f: '¿Qué fármacos potencian el bloqueo neuromuscular?', b: ['Aminoglucósidos', 'Magnesio', 'Calcioantagonistas', 'Anestésicos inhalados', 'Litio'] },
    { id: 'pl-t25', s: 'nicotinicos', f: '¿Qué pasa al bloquear el ganglio autónomo con un ganglioplégico?', b: 'Se pierde el tono que predomina en cada órgano: en el corazón había tono vagal, así que hay taquicardia; en los vasos había tono simpático, así que hay vasodilatación e hipotensión ortostática.' },
    { id: 'pl-t26', s: 'adversos', f: 'Signos del síndrome anticolinérgico', b: ['Rojo como betabel: rubor', 'Seco como hueso: piel y mucosas secas', 'Caliente como liebre: hipertermia', 'Ciego como murciélago: midriasis y cicloplejía', 'Loco como sombrerero: delirio', 'Lleno como tonel: retención urinaria', 'Taquicardia e íleo'] },
    { id: 'pl-t27', s: 'adversos', f: '¿Cómo se trata la hipertermia del síndrome anticolinérgico?', b: 'Con medidas físicas de enfriamiento e hidratación. El paracetamol no sirve porque el problema es la falta de sudoración, no un cambio del punto de ajuste térmico.' },
    { id: 'pl-t28', s: 'adversos', f: '¿Cuándo está contraindicada la fisostigmina como antídoto?', b: 'Cuando se sospecha intoxicación por antidepresivos tricíclicos con QRS ancho: puede causar convulsiones y asistolia. Ahí el tratamiento es bicarbonato de sodio.' },
    { id: 'pl-t29', s: 'adversos', f: 'Contraindicaciones de los antimuscarínicos', b: ['Glaucoma de ángulo cerrado', 'Hiperplasia prostática con obstrucción', 'Íleo, megacolon y estenosis digestiva', 'Taquiarritmias', 'Miastenia gravis', 'Demencia y deterioro cognitivo', 'Reflujo grave'] },
    { id: 'pl-t30', s: 'adversos', f: '¿Qué es la carga anticolinérgica y por qué importa en el anciano?', b: 'La suma de fármacos con efecto antimuscarínico (antihistamínicos de primera generación, oxibutinina, escopolamina, tricíclicos, antipsicóticos, biperideno). Produce confusión, caídas, estreñimiento, retención y boca seca; los criterios de Beers recomiendan evitarlos.' },
    { id: 'pl-t31', s: 'adversos', f: 'Fármacos "escondidos" con efecto antimuscarínico que causan intoxicación', b: ['Antihistamínicos de primera generación (difenhidramina, clorfenamina, hidroxizina)', 'Antidepresivos tricíclicos', 'Antipsicóticos típicos y clozapina', 'Antiparkinsonianos (biperideno, trihexifenidilo)', 'Antiespasmódicos y antieméticos', 'Plantas: Datura (toloache), belladona'] }
  ],

  quiz: [
    { id: 'pl-q1', q: 'El antídoto del síndrome anticolinérgico es:', o: ['Atropina', 'Fisostigmina', 'Pralidoxima', 'Neostigmina'], r: 1, exp: 'La fisostigmina inhibe la acetilcolinesterasa y, por ser amina terciaria, cruza la barrera hematoencefálica y corrige también el delirio. La neostigmina no cruza.' },
    { id: 'pl-q2', q: 'La dosis de atropina en bradicardia sintomática es:', o: ['0.1 mg IV', '0.5 a 1 mg IV cada 3 a 5 min, máximo 3 mg', '3 mg IV en bolo único', '10 mg IM'], r: 1, exp: 'Dosis menores de 0.5 mg pueden producir bradicardia paradójica por efecto presináptico.' },
    { id: 'pl-q3', q: '¿Cuál de estos antimuscarínicos NO produce efectos en el sistema nervioso central?', o: ['Atropina', 'Escopolamina', 'Glicopirrolato', 'Biperideno'], r: 2, exp: 'El glicopirrolato es una amina cuaternaria: su carga permanente le impide cruzar la barrera hematoencefálica.' },
    { id: 'pl-q4', q: 'Un varón de 72 años con hiperplasia prostática inicia oxibutinina por urgencia urinaria. El riesgo principal es:', o: ['Hiponatremia', 'Retención urinaria aguda y confusión', 'Hipertensión', 'Broncoespasmo'], r: 1, exp: 'El bloqueo M3 impide que el detrusor contraiga. En este perfil se prefiere mirabegrón (agonista β3).' },
    { id: 'pl-q5', q: 'El broncodilatador antimuscarínico de mantenimiento en la EPOC es:', o: ['Salbutamol', 'Ipratropio cada 4 horas', 'Tiotropio', 'Teofilina'], r: 2, exp: 'Los antimuscarínicos de acción larga reducen exacerbaciones y mejoran la calidad de vida en EPOC. El ipratropio es de acción corta, para crisis.' },
    { id: 'pl-q6', q: 'La succinilcolina está contraindicada en:', o: ['Intubación de secuencia rápida', 'Quemadura extensa de 5 días de evolución', 'Paciente sano joven', 'Cirugía abdominal electiva'], r: 1, exp: 'Después de 24 a 48 horas la denervación multiplica receptores nicotínicos y la despolarización masiva produce hiperpotasemia con riesgo de paro.' },
    { id: 'pl-q7', q: 'El tratamiento de la hipertermia maligna es:', o: ['Dantroleno', 'Bromocriptina', 'Ciproheptadina', 'Fisostigmina'], r: 0, exp: 'Dantroleno, suspensión del halogenado o de la succinilcolina, enfriamiento y corrección de acidosis e hiperpotasemia.' },
    { id: 'pl-q8', q: '¿Qué relajante muscular se prefiere en insuficiencia renal y hepática?', o: ['Vecuronio', 'Rocuronio', 'Cisatracurio', 'Succinilcolina'], r: 2, exp: 'Se elimina por degradación de Hofmann, un proceso espontáneo independiente de hígado y riñón.' },
    { id: 'pl-q9', q: 'Los anticolinesterásicos como la neostigmina, sobre el bloqueo por succinilcolina:', o: ['Lo revierten', 'Lo prolongan', 'No lo modifican', 'Lo convierten en competitivo'], r: 1, exp: 'Al aumentar la acetilcolina se refuerza la despolarización de la placa. Solo revierten el bloqueo de los no despolarizantes.' },
    { id: 'pl-q10', q: 'Un antimuscarínico está contraindicado en glaucoma de ángulo cerrado porque:', o: ['Aumenta la producción de humor acuoso', 'La midriasis cierra el ángulo y bloquea el drenaje', 'Produce miosis', 'Reseca la córnea'], r: 1, exp: 'La midriasis empuja el iris contra la malla trabecular. En el ángulo cerrado se usa pilocarpina (miosis) y están prohibidos los midriáticos.' },
    { id: 'pl-q11', q: '¿Qué antimuscarínico es el más eficaz para la cinetosis?', o: ['Atropina oral', 'Escopolamina transdérmica', 'Butilhioscina', 'Ipratropio'], r: 1, exp: 'El parche de escopolamina actúa en el sistema vestibular central; debe aplicarse horas antes del viaje. En ancianos causa confusión.' },
    { id: 'pl-q12', q: 'La hipertermia del síndrome anticolinérgico se trata con:', o: ['Paracetamol', 'Enfriamiento físico e hidratación', 'Dantroleno', 'Metamizol'], r: 1, exp: 'No hay cambio del punto de ajuste térmico: el paciente simplemente no puede sudar, así que los antipiréticos no sirven.' },
    { id: 'pl-q13', q: 'Cicloplejía significa:', o: ['Parálisis del esfínter del iris', 'Parálisis del músculo ciliar con pérdida de la acomodación', 'Espasmo de acomodación', 'Miosis sostenida'], r: 1, exp: 'Por bloqueo M3 del músculo ciliar: el paciente no enfoca de cerca. Se usa para refracción en niños y en uveítis.' },
    { id: 'pl-q14', q: 'En un anciano con demencia que toma donepezilo y presenta vejiga hiperactiva, lo más adecuado es:', o: ['Oxibutinina', 'Mirabegrón', 'Escopolamina', 'Tolterodina'], r: 1, exp: 'El agonista β3 relaja el detrusor sin carga anticolinérgica y sin antagonizar el efecto cognitivo del donepezilo.' },
    { id: 'pl-q15', q: 'El bloqueo ganglionar con un ganglioplégico produce en el corazón:', o: ['Bradicardia, porque se pierde el simpático', 'Taquicardia, porque el tono predominante era vagal', 'Ningún cambio', 'Bloqueo AV completo'], r: 1, exp: 'Al bloquear el ganglio se pierde el tono dominante de cada órgano: en el corazón es parasimpático, así que la frecuencia sube; en los vasos es simpático, así que hay hipotensión ortostática.' }
  ],

  casosBanco: ['sna2'],
  casos: [
    { id: 'pl-c1', caso: 'Mujer de 78 años con demencia leve inicia difenhidramina para dormir. Tres días después está desorientada, con alucinaciones visuales, temperatura de 38.2 °C, piel seca y caliente, FC 112 lpm, pupilas de 6 mm, abdomen silente y globo vesical.',
      q: '¿Cuál es la conducta inicial más adecuada?', o: ['Iniciar antipsicótico para el delirio', 'Suspender el fármaco, hidratar, enfriar físicamente y sondar; fisostigmina si es grave', 'Dar paracetamol y observar', 'Administrar atropina'], r: 1,
      exp: 'Es un síndrome anticolinérgico por difenhidramina, un antihistamínico de primera generación con potente efecto antimuscarínico, en una paciente especialmente vulnerable. Lo esencial es retirar el fármaco y dar soporte: hidratación, enfriamiento físico (el paracetamol no sirve porque el problema es la anhidrosis) y descompresión vesical. La fisostigmina se reserva para casos graves con delirio o taquiarritmia significativa, descartando intoxicación por tricíclicos.',
      perla: 'Los criterios de Beers recomiendan evitar antihistamínicos de primera generación en mayores de 65 años; para el insomnio se prefieren medidas no farmacológicas.', ref: 'Katzung, cap. 8; criterios de Beers' },
    { id: 'pl-c2', caso: 'Hombre de 24 años politraumatizado requiere intubación de secuencia rápida 72 horas después de un accidente con quemaduras de 40% de superficie corporal. El residente propone succinilcolina.',
      q: '¿Qué complicación se puede desencadenar y cuál es la alternativa?', o: ['Hipertermia maligna; usar halogenados', 'Hiperpotasemia con paro cardiaco; usar rocuronio', 'Apnea prolongada; usar vecuronio', 'Bradicardia; premedicar con atropina'], r: 1,
      exp: 'Después de 24 a 48 horas de una quemadura extensa, una lesión medular o una denervación, los receptores nicotínicos se multiplican y se distribuyen por toda la membrana muscular. La despolarización masiva por succinilcolina libera gran cantidad de potasio y puede provocar paro cardiaco. La alternativa es rocuronio en dosis alta, que logra condiciones de intubación en unos 60 segundos y puede revertirse con sugammadex.',
      perla: 'La ventana de riesgo se abre a las 24 a 48 horas y puede durar meses: en el quemado agudo de pocas horas la succinilcolina aún es segura.', ref: 'Katzung, cap. 27' },
    { id: 'pl-c3', caso: 'Mujer de 66 años con antecedente de glaucoma de ángulo cerrado tratado con iridotomía acude por cólico renal. Le indican butilhioscina y mejora. En otra consulta, por insomnio, se le receta un antihistamínico con escopolamina.',
      q: '¿Por qué el segundo fármaco es más riesgoso que el primero?', o: ['Porque la butilhioscina no es antimuscarínica', 'Porque la escopolamina es amina terciaria, cruza al cerebro y produce más efectos sistémicos y oculares', 'Porque la butilhioscina se da por vía oral', 'Porque la escopolamina no bloquea M3'], r: 1,
      exp: 'Los dos son antimuscarínicos, pero la butilhioscina es una amina cuaternaria que casi no se absorbe ni cruza la barrera hematoencefálica: su efecto es principalmente espasmolítico visceral. La escopolamina es terciaria: produce sedación, confusión, midriasis significativa y retención urinaria, con mayor riesgo ocular y cognitivo.',
      perla: 'Aunque la iridotomía reduce mucho el riesgo de crisis, la regla práctica sigue siendo preferir fármacos sin acción central en estos pacientes.', ref: 'Goodman & Gilman, cap. 9' },
    { id: 'pl-c4', caso: 'Hombre de 64 años con EPOC GOLD grupo B, con disnea al caminar y una exacerbación en el último año. Usa solo salbutamol a demanda, varias veces al día.',
      q: '¿Cuál es el ajuste correcto del tratamiento?', o: ['Agregar corticoide inhalado solo', 'Iniciar un broncodilatador de acción larga: antimuscarínico (tiotropio) o β2, o la combinación', 'Agregar teofilina', 'Agregar ipratropio cada 6 horas como único cambio'], r: 1,
      exp: 'El pilar del tratamiento de la EPOC es el broncodilatador de acción larga: un antimuscarínico como el tiotropio, un β2 de acción larga, o ambos combinados, según los síntomas. Los antimuscarínicos de acción larga reducen exacerbaciones. El corticoide inhalado se reserva para perfiles con exacerbaciones frecuentes o eosinofilia, no como primer paso.',
      perla: 'Al revés del asma, donde el corticoide inhalado es la base y el antimuscarínico es terapia añadida.', ref: 'GPC EPOC CENETEC; GOLD' },
    { id: 'pl-c5', caso: 'Niño de 7 años acude a valoración oftalmológica por bajo rendimiento escolar. Se requiere medir su refracción de forma objetiva, sin que su propia acomodación falsee el resultado.',
      q: '¿Qué fármaco se utiliza y cuál es su mecanismo?', o: ['Pilocarpina, por miosis', 'Ciclopentolato, por bloqueo M3 del músculo ciliar que produce cicloplejía', 'Timolol, por reducir el humor acuoso', 'Fenilefrina, por midriasis α1'], r: 1,
      exp: 'En los niños la acomodación es muy potente y puede ocultar una hipermetropía. El ciclopentolato bloquea los receptores M3 del músculo ciliar y produce cicloplejía durante unas 24 horas, lo que permite una refracción objetiva. La fenilefrina dilata la pupila pero no paraliza la acomodación.',
      perla: 'Para fondo de ojo basta tropicamida (4 a 6 horas); la atropina, con 7 a 14 días de efecto, se reserva para uveítis y tratamiento de la ambliopía.', ref: 'Katzung, cap. 8' },
    { id: 'pl-c6', caso: 'Hombre de 58 años con esquizofrenia en tratamiento con haloperidol presenta desde hace dos días rigidez, temblor de reposo y marcha lenta. No tiene fiebre, la creatina cinasa es normal y está alerta y orientado.',
      q: '¿Qué fármaco se indica y por qué funciona?', o: ['Dantroleno, por hipertermia maligna', 'Biperideno, porque restaura el equilibrio dopamina-acetilcolina en los ganglios basales', 'Fisostigmina, para aumentar la acetilcolina', 'Bromocriptina, por síndrome neuroléptico maligno'], r: 1,
      exp: 'Es parkinsonismo inducido por un antipsicótico típico: el bloqueo D2 en la vía nigroestriatal deja predominar la actividad colinérgica. Un antimuscarínico central (biperideno, trihexifenidilo, benztropina) reequilibra el sistema. La ausencia de fiebre, rigidez extrema y elevación de creatina cinasa descarta el síndrome neuroléptico maligno.',
      perla: 'En el anciano hay que ser cauto: estos fármacos añaden carga anticolinérgica y pueden causar delirio; a veces es mejor reducir la dosis o cambiar a un antipsicótico con menos efecto extrapiramidal.', ref: 'Katzung, cap. 8 y 29' }
  ]
};
