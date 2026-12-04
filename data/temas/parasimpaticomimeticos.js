/* Tema: Parasimpaticomiméticos (colinérgicos).
   Fuentes: Katzung, 16.ª ed., cap. 7; Goodman & Gilman, 14.ª ed., cap. 10; GPC miastenia gravis y GPC intoxicación por plaguicidas. */
window.TEMAS = window.TEMAS || {};
window.TEMAS.parasimpaticomimeticos = {
  id: 'parasimpaticomimeticos', modulo: 'm2', nombre: 'Parasimpaticomiméticos', color: '#2f9e44',
  intro: 'Los fármacos que aumentan la actividad colinérgica, ya sea estimulando el receptor o impidiendo que la acetilcolinesterasa destruya la acetilcolina. De aquí salen la miastenia gravis, el glaucoma, la reversión de los relajantes musculares, el alzhéimer y una de las intoxicaciones más preguntadas del ENARM: los organofosforados.',
  mapa: { centro: 'Parasimpaticomiméticos', sub: 'Directos sobre el receptor o indirectos por inhibir la colinesterasa', ramas: [
    { t: 'Agonistas directos', s: 'van al receptor', c: '#2f9e44', hijos: ['**Pilocarpina**: glaucoma y boca seca', '**Betanecol**: vejiga e íleo', '**Carbacol y cevimelina**', 'Metacolina: prueba de asma'] },
    { t: 'Anticolinesterásicos reversibles', s: 'minutos a horas', c: '#0c8599', hijos: ['**Neostigmina**: no cruza al cerebro', '**Piridostigmina**: miastenia', '**Fisostigmina**: sí cruza (antídoto)', '**Edrofonio**: ultracorto', '**Donepezilo, rivastigmina, galantamina**'] },
    { t: 'Irreversibles', s: 'organofosforados', c: '#e03131', hijos: ['Insecticidas: paratión, malatión', 'Gases nerviosos: sarín', '**Ecotiofato** (oftálmico)', 'Antídoto: atropina + **pralidoxima**'] },
    { t: 'Usos', s: 'lo que preguntan', c: '#7048e8', hijos: ['**Miastenia**: piridostigmina', '**Glaucoma de ángulo cerrado**: pilocarpina', '**Íleo y retención**: neostigmina, betanecol', '**Revertir relajantes**: neostigmina + atropina', '**Alzhéimer**: donepezilo'] },
    { t: 'Efectos adversos', s: 'exceso colinérgico', c: '#f08c00', hijos: ['**DUMBBELSS**', 'Bradicardia y broncoespasmo', 'Crisis colinérgica vs miasténica', 'Contraindicados en asma y obstrucción'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 7',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 10',
    'GPC Diagnóstico y tratamiento de miastenia gravis, CENETEC',
    'GPC Intoxicación aguda por plaguicidas inhibidores de colinesterasas, CENETEC'
  ],
  secciones: [
    { id: 'directos', titulo: 'Agonistas colinérgicos directos',
      esencial: 'Estimulan el receptor muscarínico o nicotínico directamente. Los ésteres de colina (acetilcolina, metacolina, carbacol, betanecol) los degrada la colinesterasa en grado variable; los alcaloides naturales (pilocarpina, muscarina, nicotina) no, por lo que duran más. Los dos que se usan de verdad son la pilocarpina (ojo y boca seca) y el betanecol (vejiga e íleo).',
      bloques: [
        { tabla: { cab: ['Fármaco', 'Receptor y resistencia a la colinesterasa', 'Uso clínico'], filas: [
          ['Acetilcolina', 'M y N; la destruye la colinesterasa en segundos', 'Solo intraocular en cirugía (miosis rápida); sin uso sistémico'],
          ['Metacolina', 'M; se degrada lentamente', 'Prueba de provocación bronquial para diagnosticar asma (hiperreactividad)'],
          ['Carbacol', 'M y N; resistente a la colinesterasa', 'Glaucoma y miosis quirúrgica'],
          ['Betanecol', 'M selectivo (no N); resistente', 'Retención urinaria no obstructiva posoperatoria o posparto, íleo paralítico, vejiga neurogénica'],
          ['Pilocarpina', 'M; alcaloide resistente', '**Glaucoma de ángulo cerrado** (miosis que abre el ángulo), xerostomía por síndrome de Sjögren o radioterapia'],
          ['Cevimelina', 'M1 y M3', 'Xerostomía del síndrome de Sjögren'],
          ['Nicotina', 'N (ganglionar)', 'Terapia de reemplazo para dejar de fumar; en exceso, bloqueo despolarizante'],
          ['Vareniclina', 'Agonista parcial del receptor nicotínico α4β2', 'Dejar de fumar; náusea y sueños vívidos']
        ] } },
        { ficha: { t: 'Pilocarpina', sub: 'Agonista muscarínico directo · alcaloide', ic: 'ojo', c: '#2f9e44', org: ['ojo', 'glandula'], filas: [
          ['Mecanismo', 'Estimula M3: contrae el esfínter del iris (miosis) y el músculo ciliar, lo que tensa la malla trabecular y aumenta el drenaje del humor acuoso. En glándulas aumenta la secreción'],
          ['Cuándo usarla', 'Crisis de **glaucoma de ángulo cerrado** (con los demás fármacos del esquema), xerostomía de Sjögren o posradioterapia'],
          ['Efectos adversos', 'Miosis con mala visión nocturna, espasmo de acomodación con cefalea frontal y visión borrosa de cerca, sudoración, salivación, náusea, broncoespasmo'],
          ['Contraindicaciones', 'Asma, úlcera péptica activa, obstrucción intestinal o urinaria, bradiarritmias']
        ] } },
        { ojo: 'En **glaucoma de ángulo cerrado** el objetivo es abrir el ángulo: la pilocarpina (miosis) ayuda y los midriáticos están contraindicados. En **glaucoma de ángulo abierto** el tratamiento son análogos de prostaglandinas, β-bloqueadores tópicos, agonistas α2 e inhibidores de anhidrasa carbónica: la pilocarpina casi no se usa por sus efectos visuales.' },
        { p: '**Betanecol** es el único agonista directo de uso sistémico frecuente porque es selectivo muscarínico (no estimula receptores nicotínicos) y resiste la colinesterasa. Contrae el detrusor y relaja el trígono: útil solo si la retención **no es obstructiva**. Si hay obstrucción (próstata, estenosis), contraer la vejiga contra una salida cerrada puede provocar una rotura.' }
      ] },
    { id: 'reversibles', titulo: 'Inhibidores reversibles de la colinesterasa',
      esencial: 'Aumentan la acetilcolina en todas las sinapsis colinérgicas. Los que no cruzan la barrera hematoencefálica (neostigmina, piridostigmina, edrofonio: aminas cuaternarias, con carga) sirven para músculo y vísceras. Los que sí cruzan (fisostigmina, donepezilo, rivastigmina, galantamina: aminas terciarias) sirven para el sistema nervioso central.',
      bloques: [
        { fig: 'anticolinesterasicos', pie: 'Los inhibidores de colinesterasa: cuáles cruzan al sistema nervioso central, cuánto duran y para qué se usan.' },
        { tabla: { cab: ['Fármaco', '¿Cruza al cerebro?', 'Duración', 'Uso principal'], filas: [
          ['Edrofonio', 'No (cuaternario)', '5 a 15 minutos', 'Diagnóstico histórico de miastenia y diferenciación de crisis colinérgica o miasténica'],
          ['Neostigmina', 'No (cuaternario)', '30 minutos a 2 horas', 'Reversión de relajantes no despolarizantes (con atropina o glicopirrolato), íleo paralítico y seudoobstrucción (síndrome de Ogilvie), retención urinaria, miastenia por vía parenteral'],
          ['Piridostigmina', 'No (cuaternario)', '3 a 6 horas', '**Tratamiento sintomático de la miastenia gravis**; profilaxis frente a gases nerviosos'],
          ['Fisostigmina', 'Sí (terciario)', '30 minutos a 2 horas', '**Antídoto del síndrome anticolinérgico**: corrige también el delirio'],
          ['Donepezilo', 'Sí', 'Una vez al día', 'Enfermedad de Alzheimer (leve a grave)'],
          ['Rivastigmina', 'Sí (inhibe también la butirilcolinesterasa)', '12 horas o parche', 'Alzhéimer y demencia por enfermedad de Parkinson'],
          ['Galantamina', 'Sí (además modula el receptor nicotínico)', '12 a 24 horas', 'Alzhéimer leve a moderado'],
          ['Tacrina', 'Sí', '—', 'Retirada por hepatotoxicidad (dato histórico)']
        ] } },
        { mnemo: 'Para recordar quién cruza la barrera hematoencefálica: **"fisostigmina es la que piensa"** (amina terciaria, trata el delirio anticolinérgico), mientras **neostigmina y piridostigmina se quedan en el cuerpo** (cuaternarias, con carga positiva). Por eso la neostigmina no sirve como antídoto del delirio por atropina.' },
        { ojo: 'Al revertir un relajante muscular no despolarizante con **neostigmina** siempre se administra un **antimuscarínico (atropina o glicopirrolato)**: la neostigmina aumenta la acetilcolina en la placa (lo que se busca) pero también en los receptores muscarínicos, lo que produciría bradicardia grave, broncorrea y salivación. El **sugammadex** es la alternativa moderna: encapsula el rocuronio y no necesita antimuscarínico.' },
        { p: '**Miastenia gravis.** Hay anticuerpos contra el receptor nicotínico de la placa: debilidad fluctuante que empeora con el uso, con ptosis y diplopía. El tratamiento sintomático es la **piridostigmina**; el de fondo, esteroides e inmunosupresores, timectomía si hay timoma, y plasmaféresis o inmunoglobulina en la crisis. Empeoran la miastenia: aminoglucósidos, macrólidos, quinolonas, β-bloqueadores, magnesio y relajantes musculares.' },
        { tabla: { cab: ['', 'Crisis miasténica', 'Crisis colinérgica'], filas: [
          ['Causa', 'Poca medicación, infección, cirugía, fármaco que empeora la miastenia', 'Exceso de anticolinesterásico'],
          ['Pupila', 'Normal', 'Miosis'],
          ['Secreciones', 'Normales', 'Sialorrea, lagrimeo, broncorrea'],
          ['Frecuencia cardiaca', 'Normal o alta', 'Bradicardia'],
          ['Abdomen', 'Normal', 'Cólico y diarrea'],
          ['Fasciculaciones', 'Ausentes', 'Presentes'],
          ['Qué hacer', 'Soporte ventilatorio, plasmaféresis o inmunoglobulina, aumentar el tratamiento', 'Suspender el anticolinesterásico, atropina y soporte ventilatorio']
        ] } }
      ] },
    { id: 'irreversibles', titulo: 'Organofosforados y carbamatos',
      esencial: 'Los organofosforados fosforilan la acetilcolinesterasa de forma irreversible y, con el tiempo, el enlace "envejece" y ya no se puede revertir. Producen el síndrome colinérgico completo: muscarínico (DUMBBELSS), nicotínico (fasciculaciones, debilidad, parálisis) y central (convulsiones, coma). Antídotos: atropina (muscarínico) y pralidoxima (nicotínico, reactiva la enzima).',
      bloques: [
        { flujo: [
          { e: 'Paso 1', t: 'Proteger y descontaminar', d: 'Equipo de protección para el personal, retirar la ropa, lavar piel y cabello con agua y jabón. Vía aérea y oxígeno.', c: '#e03131' },
          { e: 'Paso 2', t: 'Atropina', d: '1 a 3 mg IV en adulto (0.02 a 0.05 mg/kg en niño), duplicando cada 5 minutos hasta secar las secreciones bronquiales. Después, infusión.', c: '#f76707' },
          { e: 'Paso 3', t: 'Pralidoxima', d: '30 mg/kg en bolo y luego infusión. Reactiva la enzima antes de que envejezca: corrige la debilidad y las fasciculaciones.', c: '#0c8599' },
          { e: 'Paso 4', t: 'Benzodiacepina y vigilancia', d: 'Diazepam para las convulsiones. Vigilar el síndrome intermedio (24 a 96 h) y la neuropatía tardía.', c: '#2f9e44' }
        ] },
        { tabla: { cab: ['Grupo', 'Ejemplos', 'Características'], filas: [
          ['Organofosforados insecticidas', 'Paratión, malatión, clorpirifós, diclorvós', 'Liposolubles, se absorben por piel, pulmón y digestivo; efecto prolongado; muchos son profármacos que requieren activación hepática'],
          ['Gases nerviosos', 'Sarín, tabún, soman, VX', 'Uso militar; efecto en segundos'],
          ['Uso oftálmico', 'Ecotiofato', 'Glaucoma (ya casi en desuso)'],
          ['Carbamatos', 'Carbaril, aldicarb; neostigmina y piridostigmina como fármacos', 'Carbamilación **reversible** (horas): cuadro más breve y no requieren pralidoxima de forma rutinaria'],
          ['Organoclorados (no son inhibidores)', 'DDT, lindano', 'Distractor frecuente: producen convulsiones, no síndrome colinérgico']
        ] } },
        { ojo: 'Tres puntos que se preguntan siempre: **1)** lo que mata es la insuficiencia respiratoria (broncorrea, broncoespasmo, debilidad diafragmática), por eso la meta de la atropina es **secar el tórax**, sin dosis máxima; **2)** la **pralidoxima** debe darse pronto porque la enzima "envejece" en horas y es la única que corrige los síntomas **nicotínicos**; **3)** la **succinilcolina está contraindicada** si hay que intubar, porque la pseudocolinesterasa también está inhibida y la parálisis se prolonga.' },
        { ul: [
          '**Síndrome colinérgico agudo:** minutos a horas. Muscarínico y nicotínico simultáneos.',
          '**Síndrome intermedio:** 24 a 96 horas después, debilidad proximal, de cuello y de músculos respiratorios, sin signos muscarínicos. Requiere vigilancia ventilatoria.',
          '**Neuropatía tardía por organofosforados:** 2 a 3 semanas después, polineuropatía sensitivomotora distal, por inhibición de otra esterasa neuronal. No responde a atropina ni a pralidoxima.',
          'El diagnóstico se confirma midiendo la actividad de **colinesterasa eritrocitaria** (más fiel) o **plasmática** (baja antes, se recupera antes), pero el tratamiento es clínico y no debe esperar el resultado.'
        ] },
        { mnemo: 'Antídotos del examen: síndrome **colinérgico** → **atropina + pralidoxima**. Síndrome **anticolinérgico** → **fisostigmina**. Es fácil confundirlos: el colinérgico tiene miosis y escurre todo; el anticolinérgico tiene midriasis y está seco.' }
      ] },
    { id: 'adversos', titulo: 'Efectos adversos y contraindicaciones',
      esencial: 'Todos los colinérgicos producen la misma lista por exceso muscarínico: miosis, lagrimeo, sialorrea, broncoespasmo y broncorrea, bradicardia, cólico y diarrea, incontinencia, sudoración. Están contraindicados en asma, obstrucción digestiva o urinaria, úlcera péptica activa y bradiarritmias.',
      bloques: [
        { tabla: { cab: ['Órgano', 'Efecto del exceso colinérgico', 'Relevancia clínica'], filas: [
          ['Ojo', 'Miosis, espasmo de acomodación, visión borrosa de cerca', 'Útil en ángulo cerrado; molesto en el resto'],
          ['Glándulas', 'Sialorrea, lagrimeo, sudoración, broncorrea', 'La broncorrea es la que compromete la vida en intoxicación'],
          ['Bronquio', 'Broncoconstricción y secreción', 'Contraindicación en asma y EPOC'],
          ['Corazón', 'Bradicardia, bloqueo AV, hipotensión', 'Riesgo al revertir relajantes sin atropina'],
          ['Tubo digestivo', 'Cólico, diarrea, náusea, vómito', 'Útil en íleo; peligroso si hay obstrucción mecánica'],
          ['Vejiga', 'Contracción del detrusor, urgencia, incontinencia', 'Útil en retención no obstructiva; riesgo de rotura si hay obstrucción'],
          ['Músculo esquelético', 'Fasciculaciones, calambres, debilidad y parálisis por exceso', 'Base de la crisis colinérgica en miastenia'],
          ['Sistema nervioso central', 'Solo con los que cruzan: confusión, convulsiones, coma', 'Fisostigmina y organofosforados']
        ] } },
        { ojo: 'Los inhibidores de colinesterasa del **alzhéimer** (donepezilo, rivastigmina, galantamina) tienen exactamente los mismos efectos adversos en dosis terapéutica: náusea, vómito, diarrea, anorexia, pérdida de peso, bradicardia con síncope, calambres, pesadillas e incontinencia. En un anciano con síncope, un donepezilo recién iniciado es una causa que hay que buscar; y combinarlo con un antimuscarínico para la vejiga es un error frecuente porque uno anula al otro.' },
        { p: '**Cuándo NO dar un colinérgico:** asma o EPOC con broncoespasmo, obstrucción mecánica intestinal o urinaria, úlcera péptica activa, bradicardia o bloqueo AV, epilepsia no controlada (los que cruzan al cerebro) y, en el caso de la fisostigmina, sospecha de intoxicación por antidepresivos tricíclicos con QRS ancho.' }
      ] }
  ],

  tarjetas: [
    { id: 'pm-t1', s: 'directos', f: '¿Cuáles son los agonistas colinérgicos directos y para qué sirve cada uno?', b: ['Pilocarpina: glaucoma de ángulo cerrado y xerostomía', 'Betanecol: retención urinaria no obstructiva e íleo', 'Carbacol: glaucoma y miosis quirúrgica', 'Cevimelina: boca seca de Sjögren', 'Metacolina: prueba de provocación bronquial'] },
    { id: 'pm-t2', s: 'directos', f: '¿Por qué la pilocarpina sirve en el glaucoma de ángulo cerrado?', b: 'Porque contrae el esfínter del iris (miosis) y el músculo ciliar: el iris se retira del ángulo y la malla trabecular se tensa, lo que aumenta el drenaje del humor acuoso.' },
    { id: 'pm-t3', s: 'directos', f: '¿Qué agonista colinérgico es selectivo muscarínico y resistente a la colinesterasa?', b: 'El betanecol: contrae el detrusor sin efecto nicotínico, por lo que sirve para la retención urinaria no obstructiva.' },
    { id: 'pm-t4', s: 'directos', f: '¿Por qué el betanecol está contraindicado si la retención es obstructiva?', b: 'Porque contraer la vejiga contra una salida cerrada (próstata, estenosis) puede provocar rotura vesical.' },
    { id: 'pm-t5', s: 'directos', f: '¿Para qué se usa la metacolina?', b: 'Para la prueba de provocación bronquial: demuestra hiperreactividad de la vía aérea cuando la espirometría es normal y se sospecha asma.' },
    { id: 'pm-t6', s: 'directos', f: '¿Qué fármacos se usan para la xerostomía del síndrome de Sjögren?', b: ['Pilocarpina', 'Cevimelina (agonista M1 y M3)'] },
    { id: 'pm-t7', s: 'directos', f: '¿Qué es la vareniclina y para qué sirve?', b: 'Agonista parcial del receptor nicotínico α4β2: reduce el deseo de fumar y el placer del cigarro. Efectos adversos: náusea y sueños vívidos.' },
    { id: 'pm-t8', s: 'reversibles', f: '¿Qué inhibidores de colinesterasa NO cruzan la barrera hematoencefálica y por qué?', b: 'Neostigmina, piridostigmina y edrofonio: son aminas cuaternarias con carga positiva permanente. Por eso no sirven para efectos centrales.' },
    { id: 'pm-t9', s: 'reversibles', f: '¿Qué inhibidores de colinesterasa SÍ cruzan al sistema nervioso central?', b: ['Fisostigmina (antídoto del síndrome anticolinérgico)', 'Donepezilo, rivastigmina y galantamina (alzhéimer)'] },
    { id: 'pm-t10', s: 'reversibles', f: '¿Cuál es el tratamiento sintomático de primera línea de la miastenia gravis?', b: 'La piridostigmina, inhibidor reversible de la acetilcolinesterasa con duración de 3 a 6 horas.' },
    { id: 'pm-t11', s: 'reversibles', f: '¿Por qué se da atropina o glicopirrolato junto con neostigmina al revertir un relajante muscular?', b: 'Porque la neostigmina aumenta la acetilcolina también en receptores muscarínicos: produciría bradicardia grave, broncorrea, salivación y cólico.' },
    { id: 'pm-t12', s: 'reversibles', f: '¿Qué es el sugammadex y qué ventaja tiene?', b: 'Una ciclodextrina que encapsula el rocuronio (y el vecuronio) y lo inactiva: revierte el bloqueo sin aumentar la acetilcolina, por lo que no requiere antimuscarínico.' },
    { id: 'pm-t13', s: 'reversibles', f: '¿Para qué se usaba el edrofonio?', b: 'Para el diagnóstico de miastenia gravis (prueba de Tensilon) y para distinguir crisis miasténica de colinérgica, por su acción ultracorta de 5 a 15 minutos.' },
    { id: 'pm-t14', s: 'reversibles', f: '¿Cómo se distingue una crisis miasténica de una colinérgica?', b: ['Miasténica: pupila normal, sin secreciones, sin fasciculaciones; falta medicación', 'Colinérgica: miosis, sialorrea y broncorrea, bradicardia, diarrea y fasciculaciones; exceso de medicación'] },
    { id: 'pm-t15', s: 'reversibles', f: '¿Qué fármacos empeoran la miastenia gravis?', b: ['Aminoglucósidos, macrólidos y quinolonas', 'β-bloqueadores', 'Magnesio', 'Relajantes musculares', 'Penicilamina (puede inducirla)'] },
    { id: 'pm-t16', s: 'reversibles', f: '¿Para qué sirve la neostigmina además de la miastenia?', b: ['Revertir relajantes no despolarizantes', 'Íleo paralítico y seudoobstrucción colónica (síndrome de Ogilvie)', 'Retención urinaria no obstructiva'] },
    { id: 'pm-t17', s: 'reversibles', f: '¿Qué inhibidores de colinesterasa se usan en la enfermedad de Alzheimer?', b: ['Donepezilo (una vez al día, todas las etapas)', 'Rivastigmina (oral o parche; también en demencia por Parkinson)', 'Galantamina (leve a moderada)'] },
    { id: 'pm-t18', s: 'reversibles', f: 'Efectos adversos de los inhibidores de colinesterasa en el alzhéimer', b: ['Náusea, vómito, diarrea, anorexia y pérdida de peso', 'Bradicardia y síncope', 'Calambres, pesadillas, incontinencia'] },
    { id: 'pm-t19', s: 'irreversibles', f: '¿Cómo inhiben los organofosforados a la acetilcolinesterasa?', b: 'La fosforilan de forma covalente. Con las horas el enlace "envejece" y se vuelve irreversible: por eso la pralidoxima debe darse pronto.' },
    { id: 'pm-t20', s: 'irreversibles', f: 'Signos muscarínicos de la intoxicación por organofosforados (DUMBBELSS)', b: ['Diarrea', 'Urinación', 'Miosis', 'Bradicardia y Broncoespasmo', 'Broncorrea', 'Emesis', 'Lagrimeo', 'Sialorrea y Sudoración'] },
    { id: 'pm-t21', s: 'irreversibles', f: 'Signos nicotínicos de la intoxicación por organofosforados', b: ['Fasciculaciones y calambres', 'Debilidad y parálisis (incluida la diafragmática)', 'Taquicardia e hipertensión iniciales por estímulo ganglionar'] },
    { id: 'pm-t22', s: 'irreversibles', f: '¿Cuál es la meta de la atropina en la intoxicación por organofosforados?', b: 'Secar las secreciones bronquiales. No tiene dosis máxima: se duplica cada 5 minutos hasta lograrlo. No se guía por pupilas ni por frecuencia cardiaca.' },
    { id: 'pm-t23', s: 'irreversibles', f: '¿Qué hace la pralidoxima y por qué es indispensable?', b: 'Reactiva la acetilcolinesterasa fosforilada, antes de que envejezca. Es la única que corrige los síntomas nicotínicos (debilidad y fasciculaciones), que la atropina no toca.' },
    { id: 'pm-t24', s: 'irreversibles', f: '¿Por qué está contraindicada la succinilcolina en intoxicación por organofosforados?', b: 'Porque también se inhibe la pseudocolinesterasa plasmática que la degrada: la parálisis se prolonga de forma peligrosa. Se prefiere rocuronio.' },
    { id: 'pm-t25', s: 'irreversibles', f: '¿Qué es el síndrome intermedio de los organofosforados?', b: 'Debilidad proximal, de cuello y de músculos respiratorios que aparece 24 a 96 horas después, sin signos muscarínicos. Requiere vigilancia y soporte ventilatorio.' },
    { id: 'pm-t26', s: 'irreversibles', f: '¿Qué es la neuropatía tardía por organofosforados?', b: 'Polineuropatía sensitivomotora distal 2 a 3 semanas después, por inhibición de otra esterasa neuronal. No responde a atropina ni a pralidoxima.' },
    { id: 'pm-t27', s: 'irreversibles', f: '¿Cuál es la diferencia entre organofosforados y carbamatos?', b: 'Los carbamatos carbamilan la enzima de forma reversible (horas): el cuadro es más breve y por lo general no requiere pralidoxima. Los organofosforados fosforilan de forma irreversible.' },
    { id: 'pm-t28', s: 'irreversibles', f: '¿Cómo se confirma por laboratorio una intoxicación por inhibidores de colinesterasa?', b: 'Midiendo la actividad de colinesterasa eritrocitaria (más fiel al daño sináptico) o plasmática (baja y se recupera antes). El tratamiento no debe esperar el resultado.' },
    { id: 'pm-t29', s: 'adversos', f: 'Contraindicaciones de los parasimpaticomiméticos', b: ['Asma y EPOC con broncoespasmo', 'Obstrucción mecánica intestinal o urinaria', 'Úlcera péptica activa', 'Bradicardia y bloqueo AV', 'Fisostigmina: sospecha de tricíclicos con QRS ancho'] },
    { id: 'pm-t30', s: 'adversos', f: '¿Por qué es un error dar oxibutinina a un paciente con donepezilo?', b: 'Porque el antimuscarínico anula el efecto central del inhibidor de colinesterasa y empeora la cognición. Si hay vejiga hiperactiva, se prefiere mirabegrón (β3).' }
  ],

  quiz: [
    { id: 'pm-q1', q: 'El tratamiento sintomático de primera línea en la miastenia gravis es:', o: ['Atropina', 'Piridostigmina', 'Succinilcolina', 'Neostigmina oral permanente'], r: 1, exp: 'La piridostigmina aumenta la acetilcolina en la placa y mejora la fuerza, con duración de 3 a 6 horas. El tratamiento de fondo es inmunosupresor.' },
    { id: 'pm-q2', q: '¿Qué inhibidor de colinesterasa se usa como antídoto del síndrome anticolinérgico?', o: ['Neostigmina', 'Piridostigmina', 'Fisostigmina', 'Edrofonio'], r: 2, exp: 'Es amina terciaria: cruza la barrera hematoencefálica y corrige también el delirio. Las cuaternarias no lo hacen.' },
    { id: 'pm-q3', q: 'Al revertir un bloqueo neuromuscular con neostigmina se administra además:', o: ['Pralidoxima', 'Atropina o glicopirrolato', 'Fisostigmina', 'Adrenalina'], r: 1, exp: 'Para prevenir los efectos muscarínicos del exceso de acetilcolina: bradicardia, broncorrea, salivación y cólico.' },
    { id: 'pm-q4', q: 'En la intoxicación por organofosforados la meta de la atropina es:', o: ['Dilatar las pupilas', 'Llevar la frecuencia a 120 lpm', 'Secar las secreciones bronquiales', 'Corregir las fasciculaciones'], r: 2, exp: 'Lo que mata es la insuficiencia respiratoria. Las fasciculaciones son nicotínicas y solo responden a la pralidoxima.' },
    { id: 'pm-q5', q: 'La pralidoxima actúa:', o: ['Bloqueando receptores muscarínicos', 'Reactivando la acetilcolinesterasa fosforilada', 'Inhibiendo la MAO', 'Bloqueando el receptor nicotínico'], r: 1, exp: 'Rompe el enlace entre el organofosforado y la enzima antes de que envejezca. Es la única que corrige los síntomas nicotínicos.' },
    { id: 'pm-q6', q: 'La pilocarpina está indicada en:', o: ['Glaucoma de ángulo cerrado', 'Midriasis diagnóstica', 'Vejiga hiperactiva', 'Bradicardia sinusal'], r: 0, exp: 'La miosis y la contracción ciliar abren el ángulo y aumentan el drenaje del humor acuoso. También se usa en xerostomía.' },
    { id: 'pm-q7', q: 'Paciente con miastenia que llega con debilidad, miosis, sialorrea, bradicardia, diarrea y fasciculaciones. El diagnóstico es:', o: ['Crisis miasténica', 'Crisis colinérgica', 'Síndrome de Guillain-Barré', 'Botulismo'], r: 1, exp: 'Hay signos de exceso colinérgico. Se suspende el anticolinesterásico, se da atropina y se asegura la ventilación.' },
    { id: 'pm-q8', q: '¿Por qué la neostigmina no sirve para revertir el delirio por atropina?', o: ['Porque no inhibe la colinesterasa', 'Porque es una amina cuaternaria y no cruza la barrera hematoencefálica', 'Porque se degrada muy rápido', 'Porque bloquea el receptor muscarínico'], r: 1, exp: 'Su carga positiva permanente le impide cruzar al sistema nervioso central: ahí se usa fisostigmina.' },
    { id: 'pm-q9', q: 'El betanecol está contraindicado si:', o: ['Hay retención urinaria posparto', 'Hay íleo paralítico', 'La obstrucción urinaria es mecánica', 'Hay vejiga neurogénica'], r: 2, exp: 'Contraer el detrusor contra una salida obstruida puede provocar rotura vesical. Solo se usa en retención no obstructiva.' },
    { id: 'pm-q10', q: '¿Qué relajante muscular está contraindicado en la intoxicación por organofosforados?', o: ['Rocuronio', 'Succinilcolina', 'Vecuronio', 'Cisatracurio'], r: 1, exp: 'La pseudocolinesterasa que la degrada también está inhibida: la parálisis se prolonga. Se prefiere rocuronio.' },
    { id: 'pm-q11', q: 'El síndrome intermedio de los organofosforados se caracteriza por:', o: ['Miosis y sialorrea en las primeras horas', 'Debilidad proximal y respiratoria a las 24 a 96 horas sin signos muscarínicos', 'Polineuropatía distal a las 3 semanas', 'Convulsiones inmediatas'], r: 1, exp: 'Obliga a mantener vigilancia ventilatoria aun cuando el paciente parezca haber mejorado.' },
    { id: 'pm-q12', q: 'La prueba de provocación bronquial para diagnosticar asma se hace con:', o: ['Pilocarpina', 'Metacolina', 'Betanecol', 'Carbacol'], r: 1, exp: 'La metacolina es un agonista muscarínico que demuestra hiperreactividad bronquial cuando la espirometría basal es normal.' },
    { id: 'pm-q13', q: '¿Qué fármaco revierte el rocuronio sin necesidad de un antimuscarínico?', o: ['Neostigmina', 'Sugammadex', 'Fisostigmina', 'Edrofonio'], r: 1, exp: 'El sugammadex encapsula el rocuronio: no aumenta la acetilcolina y por tanto no produce efectos muscarínicos.' },
    { id: 'pm-q14', q: 'Un anciano con donepezilo presenta síncope. La causa más probable relacionada con el fármaco es:', o: ['Hipoglucemia', 'Bradicardia por efecto colinérgico', 'Taquiarritmia', 'Hipertensión'], r: 1, exp: 'El exceso colinérgico en M2 cardiaco produce bradicardia y bloqueo AV: es causa reconocida de síncope y caídas.' },
    { id: 'pm-q15', q: 'Los carbamatos se diferencian de los organofosforados porque:', o: ['No inhiben la colinesterasa', 'La inhibición es reversible y de horas', 'Siempre requieren pralidoxima', 'No producen síntomas muscarínicos'], r: 1, exp: 'La carbamilación se hidroliza espontáneamente: el cuadro es más corto y la pralidoxima no es rutinaria.' }
  ],

  casosBanco: ['sna1', 'sna6'],
  casos: [
    { id: 'pm-c1', caso: 'Jornalero de 28 años es traído por sus compañeros tras aplicar insecticida sin equipo de protección. Tiene miosis de 1 mm, sialorrea, estertores húmedos bilaterales, FC 48 lpm, TA 90/60 mmHg, fasciculaciones generalizadas e incontinencia. La saturación es de 84%.',
      q: '¿Cuál es la secuencia correcta de manejo?', o: ['Pralidoxima, luego atropina solo si hay bradicardia', 'Protección del personal y descontaminación, vía aérea, atropina titulada hasta secar bronquios y pralidoxima', 'Fisostigmina y soporte', 'Naloxona y observación'], r: 1,
      exp: 'Primero se protege al personal y se descontamina (retirar ropa, lavar piel y cabello) porque los organofosforados se absorben por la piel. Se asegura la vía aérea y se administra atropina en dosis crecientes hasta secar las secreciones bronquiales, que es lo que mata. La pralidoxima se agrega para los síntomas nicotínicos (fasciculaciones y debilidad) y debe darse pronto. Si hay que intubar, se usa rocuronio y no succinilcolina.',
      perla: 'El diazepam se agrega si hay convulsiones y reduce la lesión neurológica.', ref: 'GPC intoxicación por plaguicidas CENETEC; Katzung, cap. 7' },
    { id: 'pm-c2', caso: 'Mujer de 34 años con miastenia gravis en tratamiento con piridostigmina 60 mg cinco veces al día. Acude por debilidad progresiva, disfagia y disnea. Está con pupilas de 2 mm, sialorrea, cólico abdominal, FC 52 lpm y fasciculaciones en los muslos.',
      q: '¿Qué está ocurriendo y cuál es la conducta?', o: ['Crisis miasténica; aumentar la piridostigmina', 'Crisis colinérgica; suspender la piridostigmina, dar atropina y asegurar la ventilación', 'Síndrome de Guillain-Barré; inmunoglobulina', 'Botulismo; antitoxina'], r: 1,
      exp: 'La debilidad es la misma en ambas crisis, así que hay que mirar los signos autonómicos: miosis, sialorrea, cólico, bradicardia y fasciculaciones indican exceso colinérgico por sobredosificación. La conducta es suspender el anticolinesterásico, administrar atropina para los síntomas muscarínicos y vigilar la ventilación, porque la debilidad diafragmática puede requerir intubación.',
      perla: 'Históricamente se usaba edrofonio para diferenciarlas: mejora la crisis miasténica y empeora la colinérgica.', ref: 'GPC miastenia gravis CENETEC' },
    { id: 'pm-c3', caso: 'Hombre de 72 años operado de hernia inguinal con anestesia general. Al final de la cirugía el anestesiólogo revierte el bloqueo con neostigmina. A los dos minutos el paciente presenta FC 38 lpm, abundantes secreciones y sibilancias.',
      q: '¿Qué error se cometió?', o: ['Se usó una dosis insuficiente de neostigmina', 'No se administró atropina o glicopirrolato junto con la neostigmina', 'Se debía haber usado pralidoxima', 'La neostigmina estaba contraindicada por la edad'], r: 1,
      exp: 'La neostigmina aumenta la acetilcolina en la placa neuromuscular, que es el efecto buscado, pero también en todas las sinapsis muscarínicas: bradicardia, broncoespasmo, broncorrea, sialorrea y cólico. Por eso siempre se coadministra un antimuscarínico. Con sugammadex esto no sería necesario.',
      perla: 'El glicopirrolato se prefiere al revertir porque no cruza la barrera hematoencefálica y no causa confusión en el anciano.', ref: 'Katzung, cap. 7 y 27' },
    { id: 'pm-c4', caso: 'Mujer de 68 años con síndrome de Sjögren refiere boca seca intensa que dificulta masticar y hablar, con caries recurrentes. No tiene asma ni cardiopatía.',
      q: '¿Qué tratamiento farmacológico está indicado?', o: ['Atropina sublingual', 'Pilocarpina o cevimelina orales', 'Oxibutinina', 'Escopolamina transdérmica'], r: 1,
      exp: 'La pilocarpina y la cevimelina son agonistas muscarínicos que estimulan las glándulas salivales residuales. Sus efectos adversos derivan del mismo receptor: sudoración, lagrimeo, náusea, rubor y, en susceptibles, broncoespasmo. Están contraindicadas en asma no controlada, glaucoma de ángulo cerrado sin tratar y bradiarritmias.',
      perla: 'Los antimuscarínicos (oxibutinina, escopolamina, antihistamínicos) hacen exactamente lo contrario y empeoran la xerostomía: hay que revisar la lista de medicamentos del paciente.', ref: 'Katzung, cap. 7' },
    { id: 'pm-c5', caso: 'Mujer de 54 años acude por dolor ocular intenso, visión borrosa con halos, náusea y vómito. Tiene el ojo rojo, córnea turbia, pupila semidilatada y fija, y presión intraocular de 48 mmHg. Horas antes había recibido un colirio midriático para fondo de ojo.',
      q: '¿Qué fármaco colinérgico forma parte del tratamiento y con qué objetivo?', o: ['Atropina, para relajar el iris', 'Pilocarpina, para producir miosis y abrir el ángulo', 'Betanecol, para bajar la presión intraocular', 'Fisostigmina intravenosa'], r: 1,
      exp: 'Es una crisis de glaucoma de ángulo cerrado desencadenada por midriasis farmacológica. La pilocarpina contrae el esfínter del iris: el iris se retira del ángulo y se restablece el flujo del humor acuoso. Se combina con acetazolamida, β-bloqueador tópico, agonista α2 y manitol; el tratamiento definitivo es la iridotomía con láser.',
      perla: 'La pilocarpina funciona mejor cuando la presión ya bajó algo, porque con presión muy alta el músculo del iris queda isquémico y no responde.', ref: 'Katzung, cap. 7 y 10; GPC glaucoma' },
    { id: 'pm-c6', caso: 'Hombre de 80 años con enfermedad de Alzheimer inicia donepezilo. Dos meses después su esposa consulta porque además tiene urgencia urinaria e incontinencia, y en otra consulta le indicaron oxibutinina. Desde entonces está más confuso y con boca muy seca.',
      q: '¿Cuál es el problema farmacológico?', o: ['Dosis insuficiente de donepezilo', 'El antimuscarínico antagoniza el efecto central del donepezilo y empeora la cognición', 'Interacción farmacocinética por CYP3A4', 'Efecto de rebote del donepezilo'], r: 1,
      exp: 'Es un antagonismo farmacodinámico directo: el donepezilo aumenta la acetilcolina para mejorar la cognición y la oxibutinina bloquea los receptores muscarínicos, incluidos los centrales. Además suma carga anticolinérgica en un anciano: confusión, boca seca, estreñimiento y riesgo de caídas. Si se necesita tratar la vejiga hiperactiva, la opción razonable es mirabegrón (agonista β3) o medidas conductuales.',
      perla: 'La "carga anticolinérgica" acumulada es una causa frecuente y reversible de deterioro cognitivo en el anciano: siempre revisar la lista completa de fármacos.', ref: 'Katzung, cap. 7 y 8; criterios de Beers' }
  ]
};
