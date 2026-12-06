/* Tema: Antihistamínicos.
   Fuentes: Katzung, 16.ª ed., cap. 16; Goodman & Gilman, 14.ª ed., cap. 39; GPC rinitis alérgica y urticaria CENETEC. */
window.TEMAS = window.TEMAS || {};
window.TEMAS.antihistaminicos = {
  id: 'antihistaminicos', modulo: 'm3', nombre: 'Antihistamínicos', color: '#1c7ed6',
  intro: 'La histamina tiene cuatro receptores, pero en el examen importan dos: H1, de la alergia, y H2, del ácido gástrico. Los anti-H1 de primera generación cruzan al cerebro y son anticolinérgicos (de ahí que se usen para el mareo, el insomnio y la distonía, y que estén prohibidos en el anciano); los de segunda generación no. Y nunca olvides que en la anafilaxia el tratamiento es adrenalina, no un antihistamínico.',
  mapa: { centro: 'Antihistamínicos', sub: 'H1 para la alergia, H2 para el ácido', ramas: [
    { t: 'Primera generación', s: 'cruzan la barrera', c: '#e8590c', hijos: ['**Difenhidramina, clorfenamina, hidroxicina, prometazina**', 'Sedantes y **anticolinérgicos**', 'Usos extra: cinetosis, insomnio, distonía aguda, náusea', 'Criterios de Beers: evitar en el anciano'] },
    { t: 'Segunda generación', s: 'no sedantes', c: '#1c7ed6', hijos: ['**Loratadina, cetirizina, fexofenadina, desloratadina, bilastina**', 'Primera línea en rinitis alérgica y urticaria', 'Cetirizina: la más sedante de este grupo', 'Terfenadina y astemizol: retiradas por el QT'] },
    { t: 'Anti-H2', s: 'otro receptor, otro órgano', c: '#2f9e44', hijos: ['**Ranitidina, famotidina, cimetidina**', 'Reducen la secreción ácida', '**Cimetidina**: inhibidor del CYP450, ginecomastia', 'Menos potentes que los inhibidores de bomba'] },
    { t: 'Alergia', s: 'cómo se trata de verdad', c: '#f08c00', hijos: ['**Rinitis**: esteroide nasal (lo más eficaz) + anti-H1', '**Urticaria**: anti-H1 de segunda, hasta 4 veces la dosis', '**Anafilaxia**: **adrenalina intramuscular**, siempre', 'Antileucotrienos y omalizumab como adyuvantes'] },
    { t: 'Intoxicación', s: 'síndrome anticolinérgico', c: '#e03131', hijos: ['Rojo, seco, caliente, ciego, loco', 'Midriasis, retención urinaria, delirium', 'Tratamiento: soporte y benzodiacepinas', 'Fisostigmina solo en casos seleccionados'] }
  ] },
  fuentes: [
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 16',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 39',
    'GPC Diagnóstico y tratamiento de la rinitis alérgica y de la urticaria, CENETEC'
  ],
  secciones: [
    { id: 'h1', titulo: 'Anti-H1: dos generaciones, dos perfiles',
      esencial: 'Los anti-H1 son antagonistas inversos del receptor H1: alivian prurito, estornudos, rinorrea, urticaria y conjuntivitis, pero no la congestión nasal, que responde al esteroide nasal. La diferencia entre generaciones es si cruzan la barrera hematoencefálica y si bloquean receptores muscarínicos.',
      bloques: [
        { fig: 'histamina', pie: 'Los receptores de histamina, qué hace cada uno y qué fármaco lo bloquea.' },
        { ficha: { t: 'Anti-H1 de primera generación', sub: 'Difenhidramina, clorfenamina, hidroxicina, prometazina, dimenhidrinato', ic: 'pastilla', c: '#e8590c', org: ['cerebro'], filas: [
          ['Mecanismo', 'Antagonistas H1 que **cruzan la barrera hematoencefálica** y además bloquean receptores muscarínicos, α1 y serotoninérgicos'],
          ['Usos aprovechando sus efectos', '**Cinetosis y vértigo** (dimenhidrinato, difenhidramina), **náusea y vómito** (prometazina), **insomnio** ocasional, **distonía aguda** por antipsicóticos, ansiedad con insomnio (hidroxicina), prurito y urticaria'],
          ['Efectos adversos', '**Sedación y deterioro del desempeño**, efectos **anticolinérgicos** (boca seca, visión borrosa, retención urinaria, estreñimiento, confusión), aumento de apetito; en niños puede haber excitación paradójica'],
          ['Contraindicaciones relativas', 'Anciano (**criterios de Beers**), glaucoma de ángulo cerrado, hipertrofia prostática, demencia, conductores y operadores de maquinaria'],
          ['Ojo', 'La prometazina intravenosa puede causar necrosis tisular grave y está contraindicada en menores de 2 años por depresión respiratoria']
        ] } },
        { tabla: { cab: ['Segunda generación', 'Particularidad'], filas: [
          ['Loratadina', 'Poco sedante, una toma al día; muy usada y económica'],
          ['Desloratadina', 'Metabolito activo de la loratadina, no requiere activación hepática'],
          ['Cetirizina', 'La más eficaz en urticaria, pero **la más sedante** de su grupo'],
          ['Levocetirizina', 'Enantiómero activo de la cetirizina'],
          ['Fexofenadina', 'La menos sedante; los jugos de fruta reducen su absorción'],
          ['Bilastina y rupatadina', 'Modernas; la rupatadina además antagoniza el PAF'],
          ['Terfenadina y astemizol', '**Retiradas del mercado** por prolongación del QT y torsades de pointes']
        ] } },
        { ojo: 'Los antihistamínicos **no quitan la congestión nasal**: para eso sirven el esteroide nasal (el fármaco más eficaz en rinitis alérgica) y, por tiempo corto, un descongestionante. Los descongestionantes nasales tópicos como la oximetazolina producen **rinitis medicamentosa de rebote** si se usan más de 3 a 5 días.' },
        { mnemo: 'Primera generación = **"cruza y seca"**: cruza al cerebro (sedación) y seca las mucosas (anticolinérgico). Por eso sirve para el mareo, el insomnio y la distonía, y por eso está prohibida en el anciano. Segunda generación = solo alergia.' }
      ] },
    { id: 'clinica', titulo: 'Rinitis, urticaria y anafilaxia',
      esencial: 'En rinitis alérgica el esteroide nasal es lo más eficaz y el anti-H1 de segunda generación es el complemento. En urticaria crónica se usa un anti-H1 de segunda generación y, si no basta, se sube hasta cuatro veces la dosis antes de añadir otra cosa. En anafilaxia el tratamiento es adrenalina intramuscular: el antihistamínico solo quita el prurito.',
      bloques: [
        { flujo: [
          { e: 'Rinitis alérgica', t: 'Esteroide nasal primero', d: 'Es el fármaco más eficaz, también para la congestión. Se suma un anti-H1 de segunda generación y medidas de evitación; el antileucotrieno es alternativa, útil si coexiste asma.', c: '#1c7ed6' },
          { e: 'Urticaria', t: 'Anti-H1 de segunda generación', d: 'Si persiste, subir hasta cuatro veces la dosis estándar. Luego se añade otro anti-H1, un antileucotrieno o se valora omalizumab o ciclosporina. Los esteroides solo en ciclos cortos.', c: '#0c8599' },
          { e: 'Anafilaxia', t: 'Adrenalina intramuscular ya', d: '0.01 mg/kg (máximo 0.5 mg) en la cara anterolateral del muslo, repetible cada 5 a 15 minutos. Además posición en decúbito, oxígeno, líquidos y vía aérea.', c: '#e03131' },
          { e: 'Después de la adrenalina', t: 'Lo demás es adyuvante', d: 'Anti-H1 para el prurito, anti-H2, esteroide para prevenir la fase tardía y broncodilatador si hay broncoespasmo. Vigilancia por reacción bifásica y receta de autoinyector al alta.', c: '#f08c00' }
        ] },
        { ojo: 'Pregunta trampa muy repetida: en la anafilaxia **nunca es correcto responder antihistamínico o esteroide como tratamiento inicial**. La adrenalina intramuscular es lo único que revierte la hipotensión, el edema laríngeo y el broncoespasmo, y no tiene contraindicación absoluta en este escenario.' },
        { tabla: { cab: ['Situación', 'Lo que más sirve'], filas: [
          ['Rinitis alérgica persistente', 'Esteroide nasal diario; anti-H1 de segunda generación como complemento; inmunoterapia si hay mala respuesta'],
          ['Conjuntivitis alérgica', 'Anti-H1 tópico o estabilizador de mastocitos (olopatadina, ketotifeno)'],
          ['Urticaria aguda', 'Anti-H1 de segunda generación; ciclo corto de esteroide si es extensa'],
          ['Urticaria crónica espontánea', 'Anti-H1 de segunda generación hasta cuádruple dosis; después omalizumab'],
          ['Dermatitis atópica', 'Emolientes y esteroide o inhibidor de calcineurina tópicos; el anti-H1 sedante solo ayuda al sueño'],
          ['Cinetosis', 'Escopolamina transdérmica o dimenhidrinato antes del viaje'],
          ['Vértigo periférico agudo', 'Dimenhidrinato o meclizina pocos días, y rehabilitación vestibular'],
          ['Náusea y vómito del embarazo', 'Doxilamina con piridoxina: combinación de elección'],
          ['Mastocitosis y prurito colestásico', 'Anti-H1 y anti-H2; en colestasis, colestiramina o rifampicina']
        ] } },
        { ul: [
          'La **doxilamina con piridoxina** es el tratamiento farmacológico de primera línea de la náusea y el vómito del embarazo, con buen perfil de seguridad.',
          'La **hidroxicina** es útil cuando se busca efecto ansiolítico e hipnótico sin usar benzodiacepinas, pero prolonga el QT.',
          'En el **asma** los antihistamínicos no son tratamiento: la base es el esteroide inhalado.',
          'La **inmunoterapia con alérgeno** es el único tratamiento que modifica la historia natural de la rinitis alérgica.'
        ] }
      ] },
    { id: 'h2-toxico', titulo: 'Anti-H2 y la intoxicación anticolinérgica',
      esencial: 'Los anti-H2 bloquean el receptor H2 de la célula parietal y reducen la secreción ácida; son menos potentes que los inhibidores de bomba y su gran dato de examen es la cimetidina, que inhibe el CYP450 y produce ginecomastia. La sobredosis de antihistamínicos de primera generación da un síndrome anticolinérgico florido.',
      bloques: [
        { tabla: { cab: ['Anti-H2', 'Dato clave'], filas: [
          ['Famotidina', 'El más usado; pocas interacciones. Útil en pirosis y como adyuvante en anafilaxia'],
          ['Ranitidina', 'Clásica; muchas presentaciones fueron retiradas por contaminación con nitrosaminas'],
          ['Cimetidina', '**Inhibidor del CYP450** (warfarina, fenitoína, teofilina), **ginecomastia** y galactorrea por efecto antiandrogénico, confusión en el anciano']
        ] } },
        { p: '**Anti-H2 frente a inhibidores de bomba.** Los anti-H2 actúan rápido pero desarrollan taquifilaxia y controlan peor el pH; los inhibidores de bomba (omeprazol, pantoprazol) son más potentes y son los indicados en enfermedad por reflujo, úlcera y profilaxis con AINE. Los anti-H2 siguen siendo útiles para la pirosis ocasional, a demanda nocturna y en el embarazo.' },
        { ficha: { t: 'Síndrome anticolinérgico', sub: 'Sobredosis de antihistamínicos de primera generación', ic: 'alerta', c: '#e03131', org: ['cerebro', 'corazon'], filas: [
          ['Cómo se ve', '**Rojo** (vasodilatación cutánea), **seco** (piel y mucosas), **caliente** (hipertermia), **ciego** (midriasis y visión borrosa) y **loco** (delirium, alucinaciones); taquicardia, retención urinaria e íleo'],
          ['Qué lo distingue del simpaticomimético', 'En el anticolinérgico la **piel está seca**; en la intoxicación por simpaticomiméticos hay diaforesis'],
          ['Complicaciones', 'Convulsiones, rabdomiólisis, arritmias y prolongación del QT o del QRS con dosis altas (difenhidramina bloquea canales de sodio)'],
          ['Tratamiento', 'Soporte, enfriamiento, hidratación y **benzodiacepinas** para la agitación; bicarbonato si el QRS se ensancha'],
          ['Fisostigmina', 'Solo en casos seleccionados de delirium anticolinérgico puro, con electrocardiograma normal y sin sospecha de tricíclicos: riesgo de convulsiones y bradiarritmia']
        ] } },
        { ojo: 'La **difenhidramina en sobredosis** no se comporta solo como anticolinérgico: bloquea canales de sodio y puede ensanchar el QRS como un tricíclico, lo que obliga a tratar con bicarbonato de sodio. Es una presentación de venta libre, muy accesible, y una causa frecuente de intoxicación intencional en adolescentes.' },
        { mnemo: 'Los antihistamínicos de primera generación son **anticolinérgicos de venta libre**: por eso figuran en los criterios de Beers, aumentan el riesgo de caídas y delirium en el anciano y suman carga anticolinérgica en pacientes con demencia.' }
      ] }
  ],

  tarjetas: [
    { id: 'ah-t1', s: 'h1', f: '¿Qué síntomas de la alergia mejoran los anti-H1 y cuál no?', b: 'Mejoran prurito, estornudos, rinorrea, urticaria y conjuntivitis. No mejoran la congestión nasal, que responde al esteroide nasal.' },
    { id: 'ah-t2', s: 'h1', f: '¿Qué diferencia a los anti-H1 de primera y segunda generación?', b: 'Los de primera cruzan la barrera hematoencefálica (sedación) y bloquean receptores muscarínicos (efectos anticolinérgicos); los de segunda no lo hacen de forma significativa.' },
    { id: 'ah-t3', s: 'h1', f: 'Usos "extra" de los antihistamínicos de primera generación', b: ['Cinetosis y vértigo (dimenhidrinato, meclizina)', 'Náusea y vómito (prometazina)', 'Insomnio ocasional', 'Distonía aguda por antipsicóticos (difenhidramina)', 'Ansiedad con insomnio (hidroxicina)'] },
    { id: 'ah-t4', s: 'h1', f: '¿Por qué los antihistamínicos de primera generación están en los criterios de Beers?', b: 'Por su carga anticolinérgica: confusión, delirium, retención urinaria, estreñimiento, visión borrosa y caídas en el anciano.' },
    { id: 'ah-t5', s: 'h1', f: '¿Cuál es el anti-H1 de segunda generación más sedante y cuál el menos?', b: 'Más sedante: cetirizina. Menos sedante: fexofenadina. La loratadina es intermedia-baja.' },
    { id: 'ah-t6', s: 'h1', f: '¿Por qué se retiraron terfenadina y astemizol?', b: 'Por prolongación del QT y torsades de pointes, sobre todo al combinarse con inhibidores del CYP3A4 como macrólidos y azoles.' },
    { id: 'ah-t7', s: 'h1', f: '¿Qué precauciones tiene la prometazina?', b: 'Necrosis tisular grave si se extravasa por vía intravenosa y contraindicación en menores de 2 años por depresión respiratoria.' },
    { id: 'ah-t8', s: 'h1', f: '¿Qué es la rinitis medicamentosa?', b: 'Congestión nasal de rebote por uso de descongestionantes tópicos como oximetazolina más de 3 a 5 días. Se trata suspendiéndolos y usando esteroide nasal.' },
    { id: 'ah-t9', s: 'h1', f: '¿Qué efecto paradójico pueden tener los antihistamínicos de primera generación en niños?', b: 'Excitación, irritabilidad e insomnio en lugar de sedación; en dosis altas, convulsiones.' },
    { id: 'ah-t10', s: 'clinica', f: '¿Cuál es el fármaco más eficaz en la rinitis alérgica?', b: 'El esteroide nasal: es el único que mejora de forma consistente también la congestión. El anti-H1 de segunda generación es complemento.' },
    { id: 'ah-t11', s: 'clinica', f: '¿Cuál es el tratamiento de la urticaria crónica espontánea?', b: 'Anti-H1 de segunda generación, subiendo hasta cuatro veces la dosis estándar si no responde; después omalizumab o ciclosporina. Los esteroides solo en ciclos cortos.' },
    { id: 'ah-t12', s: 'clinica', f: '¿Cuál es el tratamiento de la anafilaxia?', b: 'Adrenalina intramuscular 0.01 mg/kg (máximo 0.5 mg) en la cara anterolateral del muslo, repetible cada 5 a 15 minutos, con decúbito, oxígeno y líquidos.' },
    { id: 'ah-t13', s: 'clinica', f: '¿Qué papel tienen los antihistamínicos en la anafilaxia?', b: 'Solo adyuvante: alivian el prurito y la urticaria. No revierten la hipotensión, el edema laríngeo ni el broncoespasmo y nunca sustituyen a la adrenalina.' },
    { id: 'ah-t14', s: 'clinica', f: '¿Qué es la reacción bifásica en anafilaxia?', b: 'Recurrencia de los síntomas horas después de la resolución inicial, sin nueva exposición. Obliga a vigilancia y justifica el esteroide y la receta de autoinyector al alta.' },
    { id: 'ah-t15', s: 'clinica', f: '¿Cuál es el tratamiento de primera línea de la náusea y el vómito del embarazo?', b: 'Doxilamina con piridoxina (vitamina B6), con buen perfil de seguridad. Alternativas: metoclopramida, ondansetrón según el caso.' },
    { id: 'ah-t16', s: 'clinica', f: '¿Qué se usa en la cinetosis?', b: 'Escopolamina transdérmica o dimenhidrinato, administrados antes del viaje: son más eficaces en profilaxis que una vez instalado el cuadro.' },
    { id: 'ah-t17', s: 'clinica', f: '¿Cuál es el único tratamiento que modifica la historia natural de la rinitis alérgica?', b: 'La inmunoterapia con alérgeno, subcutánea o sublingual, en pacientes seleccionados con mala respuesta al tratamiento farmacológico.' },
    { id: 'ah-t18', s: 'clinica', f: '¿Sirven los antihistamínicos en el asma?', b: 'No son tratamiento del asma. La base es el esteroide inhalado; los antileucotrienos pueden ayudar cuando coexiste rinitis alérgica.' },
    { id: 'ah-t19', s: 'clinica', f: '¿Qué se usa en la conjuntivitis alérgica?', b: 'Anti-H1 tópicos o estabilizadores de mastocitos como olopatadina y ketotifeno, además de lágrimas artificiales y evitación.' },
    { id: 'ah-t20', s: 'clinica', f: '¿Qué utilidad tiene un antihistamínico sedante en la dermatitis atópica?', b: 'Solo ayudar a dormir cuando el prurito nocturno impide el sueño. El tratamiento son emolientes y esteroide o inhibidor de calcineurina tópicos.' },
    { id: 'ah-t21', s: 'h2-toxico', f: '¿Cuál es el mecanismo de los anti-H2?', b: 'Bloquean el receptor H2 de la célula parietal gástrica y reducen la secreción de ácido estimulada por histamina.' },
    { id: 'ah-t22', s: 'h2-toxico', f: '¿Cuáles son los problemas específicos de la cimetidina?', b: 'Inhibe el CYP450 (warfarina, fenitoína, teofilina), produce ginecomastia y galactorrea por efecto antiandrogénico y causa confusión en ancianos.' },
    { id: 'ah-t23', s: 'h2-toxico', f: '¿Cuándo se prefiere un inhibidor de bomba sobre un anti-H2?', b: 'En enfermedad por reflujo, úlcera péptica, erradicación de Helicobacter pylori y profilaxis con AINE: son más potentes y sin taquifilaxia.' },
    { id: 'ah-t24', s: 'h2-toxico', f: '¿Cuáles son los datos del síndrome anticolinérgico?', b: ['Rojo: vasodilatación cutánea', 'Seco: piel y mucosas secas', 'Caliente: hipertermia', 'Ciego: midriasis y visión borrosa', 'Loco: delirium y alucinaciones', 'Taquicardia, retención urinaria e íleo'] },
    { id: 'ah-t25', s: 'h2-toxico', f: '¿Cómo se distingue la intoxicación anticolinérgica de la simpaticomimética?', b: 'Por la piel: en la anticolinérgica está seca y caliente; en la simpaticomimética hay diaforesis. Ambas cursan con midriasis y taquicardia.' },
    { id: 'ah-t26', s: 'h2-toxico', f: '¿Cuál es el tratamiento de la intoxicación por antihistamínicos de primera generación?', b: 'Soporte, enfriamiento, hidratación y benzodiacepinas para la agitación; bicarbonato de sodio si el QRS se ensancha. La fisostigmina es excepcional.' },
    { id: 'ah-t27', s: 'h2-toxico', f: '¿Por qué la difenhidramina puede ensanchar el QRS en sobredosis?', b: 'Porque además de anticolinérgica bloquea canales de sodio, igual que un tricíclico. Ese dato obliga a dar bicarbonato de sodio.' },
    { id: 'ah-t28', s: 'h2-toxico', f: '¿Cuándo se considera la fisostigmina?', b: 'Solo en delirium anticolinérgico puro con electrocardiograma normal y sin sospecha de tricíclicos, por riesgo de convulsiones, bradicardia y asistolia.' },
    { id: 'ah-t29', s: 'h2-toxico', f: '¿Cuántos receptores de histamina hay y para qué sirven?', b: 'Cuatro: H1 (alergia, prurito, broncoconstricción, vasodilatación), H2 (secreción ácida), H3 (autorreceptor central) y H4 (células inmunitarias).' },
    { id: 'ah-t30', s: 'h2-toxico', f: '¿Qué fármacos liberan histamina sin ser alérgicos?', b: ['Morfina y otros opioides', 'Vancomicina en infusión rápida (síndrome del hombre rojo)', 'Medios de contraste', 'Relajantes musculares como atracurio'] }
  ],

  quiz: [
    { id: 'ah-q1', q: 'El síntoma de la rinitis alérgica que NO mejora con antihistamínicos es:', o: ['Estornudos', 'Rinorrea', 'Congestión nasal', 'Prurito nasal'], r: 2, exp: 'La congestión responde al esteroide nasal, que es el fármaco más eficaz en la rinitis alérgica.' },
    { id: 'ah-q2', q: 'Paciente de 80 años con insomnio que toma difenhidramina presenta confusión, retención urinaria y una caída. El problema es:', o: ['Dosis insuficiente', 'Carga anticolinérgica del antihistamínico de primera generación', 'Infección urinaria exclusivamente', 'Demencia de inicio súbito'], r: 1, exp: 'Está en los criterios de Beers: hay que suspenderlo y usar medidas no farmacológicas o melatonina.' },
    { id: 'ah-q3', q: 'El tratamiento inicial de la anafilaxia es:', o: ['Difenhidramina intravenosa', 'Hidrocortisona intravenosa', 'Adrenalina intramuscular', 'Salbutamol nebulizado'], r: 2, exp: 'Solo la adrenalina revierte hipotensión, edema laríngeo y broncoespasmo; lo demás es adyuvante.' },
    { id: 'ah-q4', q: 'En urticaria crónica que no responde a la dosis estándar de cetirizina, el siguiente paso es:', o: ['Cambiar a difenhidramina', 'Subir el anti-H1 hasta cuatro veces la dosis', 'Iniciar prednisona crónica', 'Iniciar omalizumab de inmediato'], r: 1, exp: 'Es la recomendación de las guías antes de escalar; el esteroide crónico se evita y el omalizumab viene después.' },
    { id: 'ah-q5', q: 'El anti-H2 que inhibe el CYP450 y produce ginecomastia es:', o: ['Famotidina', 'Ranitidina', 'Cimetidina', 'Nizatidina'], r: 2, exp: 'También causa galactorrea y confusión en el anciano; por eso se prefiere famotidina.' },
    { id: 'ah-q6', q: 'Adolescente que ingirió múltiples tabletas de difenhidramina: piel seca y caliente, midriasis, taquicardia, delirium y globo vesical. El diagnóstico es:', o: ['Intoxicación simpaticomimética', 'Síndrome anticolinérgico', 'Síndrome serotoninérgico', 'Intoxicación por opioides'], r: 1, exp: 'La piel seca lo distingue del cuadro simpaticomimético, donde hay diaforesis.' },
    { id: 'ah-q7', q: 'En esa misma intoxicación, un QRS de 120 ms obliga a administrar:', o: ['Fisostigmina', 'Bicarbonato de sodio', 'Flumazenil', 'Naloxona'], r: 1, exp: 'La difenhidramina bloquea canales de sodio como un tricíclico: el bicarbonato estrecha el QRS.' },
    { id: 'ah-q8', q: 'Los antihistamínicos retirados del mercado por prolongar el QT fueron:', o: ['Loratadina y cetirizina', 'Terfenadina y astemizol', 'Fexofenadina y bilastina', 'Clorfenamina e hidroxicina'], r: 1, exp: 'Sobre todo al combinarse con inhibidores del CYP3A4 como macrólidos y azoles.' },
    { id: 'ah-q9', q: 'El tratamiento de primera línea de la náusea y el vómito del embarazo es:', o: ['Ondansetrón', 'Doxilamina con piridoxina', 'Dexametasona', 'Metoclopramida intravenosa'], r: 1, exp: 'Es la combinación con mejor perfil de seguridad y la recomendada de entrada.' },
    { id: 'ah-q10', q: 'Paciente que debe conducir y necesita antihistamínico. El más adecuado es:', o: ['Clorfenamina', 'Hidroxicina', 'Fexofenadina', 'Prometazina'], r: 2, exp: 'Es el menos sedante; los de primera generación deterioran el desempeño incluso sin sensación de somnolencia.' },
    { id: 'ah-q11', q: 'El uso de oximetazolina nasal por 10 días produce:', o: ['Rinitis medicamentosa de rebote', 'Perforación septal', 'Anosmia permanente', 'Sinusitis bacteriana obligada'], r: 0, exp: 'Se limita a 3 a 5 días; el manejo es suspenderla y usar esteroide nasal.' },
    { id: 'ah-q12', q: 'El antihistamínico útil en la distonía aguda por haloperidol es:', o: ['Loratadina', 'Difenhidramina', 'Fexofenadina', 'Famotidina'], r: 1, exp: 'Por su efecto anticolinérgico central, igual que el biperideno.' },
    { id: 'ah-q13', q: 'El receptor H2 media principalmente:', o: ['Prurito y vasodilatación', 'Secreción de ácido gástrico', 'Broncoconstricción', 'Liberación de histamina presináptica'], r: 1, exp: 'H1 media la alergia, H3 es autorreceptor central y H4 participa en células inmunitarias.' },
    { id: 'ah-q14', q: 'El síndrome del hombre rojo por vancomicina se debe a:', o: ['Reacción alérgica mediada por IgE', 'Liberación directa de histamina por infusión rápida', 'Efecto anticolinérgico', 'Vasculitis'], r: 1, exp: 'No es alergia: se previene con infusión lenta y antihistamínico, y no obliga a suspender el fármaco.' },
    { id: 'ah-q15', q: 'La hidroxicina se usa en ansiedad porque:', o: ['Es agonista GABA-A', 'Es antihistamínico sedante sin potencial de dependencia', 'Es antagonista 5-HT1A', 'Es un barbitúrico'], r: 1, exp: 'Es alternativa cuando se quieren evitar benzodiacepinas, aunque prolonga el QT y seca mucosas.' }
  ],

  casosBanco: [],
  casos: [
    { id: 'ah-c1', caso: 'Hombre de 24 años, 15 minutos después de comer camarones, presenta urticaria generalizada, edema de labios, disfonía, sibilancias y TA 80/50 mmHg.',
      q: '¿Cuál es la conducta inmediata?', o: ['Difenhidramina intravenosa y observación', 'Adrenalina intramuscular en el muslo, decúbito, oxígeno y líquidos', 'Hidrocortisona intravenosa', 'Salbutamol nebulizado como medida inicial'], r: 1,
      exp: 'Es una anafilaxia: la adrenalina intramuscular 0.01 mg/kg (máximo 0.5 mg) en la cara anterolateral del muslo es el único tratamiento que revierte la hipotensión por su efecto α1, el broncoespasmo por β2 y el edema de la vía aérea, y se repite cada 5 a 15 minutos si hace falta. Se coloca al paciente en decúbito con piernas elevadas (sentarlo o pararlo puede ser fatal), se da oxígeno y carga de volumen. El antihistamínico y el esteroide son adyuvantes y nunca sustituyen a la adrenalina.',
      perla: 'Al alta: vigilancia por reacción bifásica, receta de dos autoinyectores, plan escrito y envío a alergología.', ref: 'Katzung, cap. 16' },
    { id: 'ah-c2', caso: 'Mujer de 34 años con urticaria diaria desde hace 8 meses sin desencadenante identificable. Toma loratadina 10 mg al día con mejoría parcial y el prurito le impide dormir.',
      q: '¿Cuál es el siguiente paso?', o: ['Prednisona diaria a largo plazo', 'Aumentar el anti-H1 de segunda generación hasta cuatro veces la dosis', 'Cambiar a difenhidramina cada 6 horas', 'Solicitar panel completo de alergias e inmunoglobulinas antes de tratar'], r: 1,
      exp: 'En la urticaria crónica espontánea las guías recomiendan, ante respuesta insuficiente, aumentar el anti-H1 de segunda generación hasta cuatro veces la dosis estándar antes de escalar, por su excelente perfil de seguridad. Si persiste, se añade omalizumab y, en casos refractarios, ciclosporina. El esteroide sistémico se reserva para ciclos cortos en exacerbaciones y los estudios extensos rara vez cambian la conducta si no hay datos de enfermedad sistémica.',
      perla: 'Hay que preguntar por AINE, que exacerban la urticaria en una proporción importante de pacientes.', ref: 'GPC urticaria CENETEC' },
    { id: 'ah-c3', caso: 'Mujer de 82 años con demencia leve es llevada por confusión aguda, alucinaciones, retención urinaria y estreñimiento. La familia refiere que lleva una semana tomando un "antigripal" de venta libre para dormir.',
      q: '¿Cuál es la causa más probable?', o: ['Progresión de la demencia', 'Delirium anticolinérgico por antihistamínico de primera generación', 'Evento vascular cerebral', 'Infección urinaria como única causa'], r: 1,
      exp: 'Los antigripales y los auxiliares del sueño de venta libre contienen difenhidramina o doxilamina, potentes anticolinérgicos que cruzan la barrera hematoencefálica. En el anciano, y más aún con demencia previa, precipitan delirium, retención urinaria, estreñimiento y caídas, por lo que figuran en los criterios de Beers. La conducta es suspenderlos, buscar y tratar otros factores (infección, dolor, deshidratación, otros fármacos anticolinérgicos) y usar medidas no farmacológicas para el sueño.',
      perla: 'Siempre hay que preguntar por medicamentos de venta libre y suplementos: el paciente no los considera "medicinas".', ref: 'Criterios de Beers; Katzung, cap. 16' },
    { id: 'ah-c4', caso: 'Adolescente de 16 años ingresa tras ingerir 40 tabletas de difenhidramina. Está agitado y alucinando, con piel seca y caliente, temperatura de 38.8 °C, FC 140 lpm, midriasis, globo vesical y QRS de 125 ms.',
      q: '¿Cuál es el manejo?', o: ['Fisostigmina de inmediato', 'Benzodiacepinas, enfriamiento, hidratación, sondeo vesical y bicarbonato de sodio por el QRS ancho', 'Haloperidol para la agitación', 'Flumazenil'], r: 1,
      exp: 'Es un síndrome anticolinérgico grave. La agitación se trata con benzodiacepinas (nunca con antipsicóticos, que empeoran la hipertermia y la carga anticolinérgica) y se añaden enfriamiento activo, hidratación y vaciamiento vesical. En sobredosis altas la difenhidramina bloquea canales de sodio y ensancha el QRS igual que un tricíclico, lo que indica bicarbonato de sodio. La fisostigmina solo se considera en delirium anticolinérgico puro con electrocardiograma normal: con QRS ancho está contraindicada.',
      perla: 'Hay que vigilar rabdomiólisis y convulsiones, y valorar riesgo suicida antes del alta.', ref: 'Goodman & Gilman, cap. 39' },
    { id: 'ah-c5', caso: 'Hombre de 28 años con rinitis alérgica perenne por ácaros. Toma loratadina a diario con mejoría del prurito y los estornudos, pero sigue con congestión nasal importante y usa oximetazolina desde hace tres semanas, cada vez con menos efecto.',
      q: '¿Cuál es la conducta?', o: ['Subir la dosis de oximetazolina', 'Suspender la oximetazolina, iniciar esteroide nasal y mantener el anti-H1, con medidas de evitación', 'Cambiar a clorfenamina', 'Iniciar antibiótico por sinusitis'], r: 1,
      exp: 'El paciente tiene rinitis medicamentosa por uso prolongado de un descongestionante tópico, que produce congestión de rebote y taquifilaxia; debe suspenderse, aceptando unos días de empeoramiento. El esteroide nasal es el fármaco más eficaz en la rinitis alérgica y el único que controla bien la congestión, y se complementa con el antihistamínico de segunda generación y medidas de control ambiental para ácaros. Si la respuesta sigue siendo insuficiente, se valora inmunoterapia.',
      perla: 'El esteroide nasal requiere uso diario y técnica correcta: tarda días en alcanzar su efecto máximo.', ref: 'GPC rinitis alérgica CENETEC' },
    { id: 'ah-c6', caso: 'Mujer de 9 semanas de gestación con náusea y vómito matutinos que interfieren con su alimentación, sin datos de deshidratación ni alteraciones electrolíticas.',
      q: '¿Cuál es el tratamiento farmacológico de primera línea?', o: ['Ondansetrón', 'Doxilamina con piridoxina', 'Prometazina intravenosa', 'Dexametasona'], r: 1,
      exp: 'Tras las medidas dietéticas (comidas pequeñas y frecuentes, jengibre, evitar olores desencadenantes), el tratamiento farmacológico de primera línea de la náusea y el vómito del embarazo es la combinación de doxilamina, un antihistamínico de primera generación, con piridoxina, por su eficacia y su amplio perfil de seguridad. Metoclopramida, prometazina u ondansetrón se reservan para casos con respuesta insuficiente, y la hiperemesis gravídica con deshidratación requiere hidratación intravenosa, tiamina y hospitalización.',
      perla: 'La somnolencia es el efecto adverso esperado: conviene dar la dosis mayor por la noche.', ref: 'Katzung, cap. 16' }
  ]
};
