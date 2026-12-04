/* Tema: Interacciones medicamentosas y factores que modifican la respuesta.
   Fuentes: Goodman & Gilman, 14.ª ed., cap. 6 y 7; Katzung, 16.ª ed., cap. 4, 5 y apéndice de interacciones;
   ficha técnica de los fármacos citados (FDA, COFEPRIS). */
window.TEMAS = window.TEMAS || {};
window.TEMAS.interacciones = {
  id: 'interacciones', modulo: 'm1', nombre: 'Interacciones y factores que modifican la respuesta', color: '#3b5bdb',
  intro: 'Por qué el mismo fármaco funciona distinto en dos pacientes, o deja de funcionar cuando se agrega otro. Aquí están el CYP450, los inductores e inhibidores que más se preguntan y la farmacogenética que ya aparece en el ENARM.',
  mapa: { centro: 'Interacciones y variabilidad', sub: 'Por qué la misma dosis no da el mismo efecto', ramas: [
    { t: 'Farmacéuticas', s: 'fuera del cuerpo', c: '#868e96', hijos: ['Incompatibilidad física o química', 'Fenitoína precipita en glucosado', 'Ceftriaxona + calcio en neonatos'] },
    { t: 'Farmacocinéticas', s: 'cambian la concentración', c: '#3b5bdb', hijos: ['**Absorción**: quelación, pH', '**Metabolismo**: inductores e inhibidores del CYP450', '**Excreción**: litio con tiazidas'] },
    { t: 'Farmacodinámicas', s: 'cambian el efecto', c: '#e03131', hijos: ['**Síndrome serotoninérgico**', '**QT largo**', '**Hiperpotasemia**', '**Sangrado** y depresión respiratoria'] },
    { t: 'Farmacogenética', s: 'el ADN del paciente', c: '#7048e8', hijos: ['Acetiladores lentos', 'CYP2D6 y codeína', 'Déficit de G6PD', 'HLA y reacciones graves'] },
    { t: 'El paciente', s: 'otros factores', c: '#2f9e44', hijos: ['Edad, peso, embarazo', 'Hígado, riñón, corazón', 'Herbolaria y alimentos', 'Apego y efecto placebo'] }
  ] },
  fuentes: [
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 6 y 7',
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 4 y 5, apéndice de interacciones',
    'Fichas técnicas de los fármacos citados'
  ],
  secciones: [
    { id: 'tipos', titulo: 'Tipos de interacciones',
      esencial: 'Farmacéuticas (fuera del cuerpo), farmacocinéticas (un fármaco cambia la concentración del otro) y farmacodinámicas (cambian el efecto sin cambiar la concentración). Las de mayor riesgo involucran fármacos de índice estrecho.',
      bloques: [
        { tabla: { cab: ['Tipo', 'Qué pasa', 'Ejemplos'], filas: [
          ['Farmacéutica', 'Se inactivan o precipitan en la jeringa, el suero o la sonda', 'Fenitoína precipita en soluciones glucosadas (diluir en salina); ceftriaxona + calcio IV en neonatos (precipitados en pulmón y riñón)'],
          ['Farmacocinética: absorción', 'Quelación, cambio de pH o de motilidad', 'Tetraciclinas y quinolonas con calcio, hierro o antiácidos; IBP con ketoconazol; levotiroxina con calcio o hierro'],
          ['Farmacocinética: distribución', 'Desplazamiento de la albúmina (rara vez importante)', 'Sulfas con bilirrubina en neonatos'],
          ['Farmacocinética: metabolismo', 'Inducción o inhibición enzimática (la más importante)', 'Rifampicina con anticonceptivos; claritromicina con simvastatina'],
          ['Farmacocinética: excreción', 'Competencia por la secreción tubular o cambio en el manejo del sodio', 'Probenecid con penicilina; litio con tiazidas, IECA o AINE; metotrexato con AINE o penicilinas'],
          ['Farmacodinámica', 'Efectos que se suman o se oponen', 'Opioide + benzodiacepina; IECA + espironolactona; AINE contra antihipertensivo']
        ] } },
        { ojo: 'Los fármacos que más interacciones graves tienen son los de **índice estrecho**: warfarina, digoxina, litio, fenitoína, teofilina, ciclosporina y tacrolimus. Ante un paciente con cualquiera de ellos, revisa toda su lista.' }
      ] },
    { id: 'cyp', titulo: 'El sistema citocromo P450',
      esencial: 'El CYP450 es la familia de enzimas de fase I del hígado y el intestino. El CYP3A4 metaboliza cerca de la mitad de los fármacos. Inductor = más enzima = el otro fármaco baja. Inhibidor = menos enzima = el otro fármaco sube.',
      bloques: [
        { fig: 'cyp', pie: 'Inductores (izquierda) e inhibidores (derecha) más preguntados y la fracción aproximada de fármacos que metaboliza cada isoenzima.' },
        { flujo: [
          { e: 'Inductor', t: 'Más síntesis de enzima', d: 'Tarda 1 a 2 semanas en aparecer y en desaparecer.', c: '#2f9e44' },
          { e: 'Consecuencia', t: 'El sustrato baja', d: 'Falla terapéutica: embarazo, trombosis, rechazo de trasplante.', c: '#2f9e44' },
          { e: 'Inhibidor', t: 'Bloqueo de la enzima', d: 'Actúa en horas o pocos días.', c: '#e03131' },
          { e: 'Consecuencia', t: 'El sustrato sube', d: 'Toxicidad: sangrado, rabdomiólisis, arritmias.', c: '#e03131' }
        ] },
        { tabla: { cab: ['Isoenzima', 'Sustratos importantes'], filas: [
          ['CYP3A4', 'Estatinas (simvastatina, lovastatina, atorvastatina), ciclosporina, tacrolimus, anticonceptivos, calcioantagonistas, midazolam, sildenafil, colchicina, rivaroxabán y apixabán, inhibidores de proteasa'],
          ['CYP2D6', 'Codeína y tramadol (los activa), metoprolol, tricíclicos, tamoxifeno (lo activa), haloperidol'],
          ['CYP2C9', 'Warfarina (S), fenitoína, AINE, sulfonilureas, losartán'],
          ['CYP2C19', 'Clopidogrel (lo activa), omeprazol, diazepam, citalopram'],
          ['CYP1A2', 'Teofilina, clozapina, olanzapina, cafeína, tizanidina'],
          ['CYP2E1', 'Paracetamol (forma NAPQI), etanol']
        ] } }
      ] },
    { id: 'inductores', titulo: 'Inductores enzimáticos',
      esencial: 'Rifampicina, carbamazepina, fenitoína, fenobarbital, hierba de San Juan, griseofulvina, alcohol crónico y tabaco (CYP1A2). Bajan los niveles de otros fármacos y causan falla terapéutica.',
      bloques: [
        { mnemo: 'El truco en inglés **"CRAP GPS"**: **C**arbamazepina, **R**ifampicina, **A**lcohol crónico, **P**henytoin (fenitoína), **G**riseofulvina, **P**henobarbital, **S**t. John\'s wort (hierba de San Juan). La rifampicina es el inductor más potente.' },
        { tabla: { cab: ['Inductor', 'Fármaco afectado', 'Consecuencia'], filas: [
          ['Rifampicina', 'Anticonceptivos hormonales', 'Embarazo no deseado: usar método de barrera o DIU'],
          ['Rifampicina', 'Warfarina', 'INR bajo, trombosis'],
          ['Rifampicina', 'Inhibidores de proteasa, algunos antirretrovirales', 'Falla virológica'],
          ['Rifampicina, carbamazepina', 'Ciclosporina, tacrolimus', 'Rechazo del trasplante'],
          ['Carbamazepina', 'Ella misma (autoinducción)', 'A las semanas baja su propio nivel: hay que subir la dosis'],
          ['Fenitoína, carbamazepina', 'Anticonceptivos, corticoides, levotiroxina', 'Menor efecto'],
          ['Tabaco (CYP1A2)', 'Clozapina, olanzapina, teofilina', 'Al dejar de fumar los niveles suben y puede haber toxicidad'],
          ['Hierba de San Juan', 'Anticonceptivos, ciclosporina, digoxina, warfarina', 'Falla terapéutica']
        ] } },
        { ojo: 'Al **suspender** un inductor, el efecto tarda 1 a 2 semanas en desaparecer. Si subiste la dosis de warfarina por la rifampicina, al terminar la rifampicina el INR se dispara.' }
      ] },
    { id: 'inhibidores', titulo: 'Inhibidores enzimáticos',
      esencial: 'Macrólidos (claritromicina, eritromicina), azoles, ritonavir, amiodarona, verapamilo, diltiazem, cimetidina, isoniazida, jugo de toronja, fluoxetina y paroxetina (2D6), ciprofloxacino (1A2). Suben los niveles del otro fármaco y causan toxicidad.',
      bloques: [
        { tabla: { cab: ['Inhibidor', 'Fármaco afectado', 'Consecuencia'], filas: [
          ['Claritromicina, eritromicina', 'Simvastatina, lovastatina, atorvastatina', 'Miopatía y rabdomiólisis'],
          ['Claritromicina', 'Colchicina', 'Toxicidad grave por colchicina (diarrea, mielosupresión, muerte)'],
          ['Fluconazol, metronidazol, TMP-SMX, amiodarona', 'Warfarina', 'INR alto y sangrado'],
          ['Azoles, ritonavir', 'Ciclosporina, tacrolimus, midazolam', 'Nefrotoxicidad, sedación prolongada'],
          ['Ciprofloxacino, fluvoxamina', 'Teofilina, clozapina, tizanidina', 'Convulsiones, arritmias; sedación'],
          ['Omeprazol, esomeprazol (2C19)', 'Clopidogrel', 'Menos activación: menor efecto antiplaquetario (preferir pantoprazol)'],
          ['Fluoxetina, paroxetina (2D6)', 'Tamoxifeno, metoprolol, tricíclicos', 'Tamoxifeno menos eficaz; bradicardia; toxicidad tricíclica'],
          ['Jugo de toronja (3A4 intestinal)', 'Simvastatina, felodipino, ciclosporina', 'Niveles altos'],
          ['Amiodarona, verapamilo, claritromicina (glicoproteína P)', 'Digoxina', 'Toxicidad digitálica: bajar la dosis de digoxina']
        ] } },
        { p: 'No todo es CYP: el **valproato** inhibe la glucuronidación y duplica el nivel de **lamotrigina** (riesgo de Stevens-Johnson: se usa la mitad de la dosis). El **alopurinol** inhibe la xantina oxidasa y aumenta la **azatioprina** y la 6-mercaptopurina (mielosupresión: bajar 75% la dosis).' },
        { mnemo: 'Los macrólidos que inhiben: **claritromicina y eritromicina**. La **azitromicina** casi no inhibe el CYP3A4; es la opción segura con estatinas o anticoagulantes.' }
      ] },
    { id: 'farmacodinamicas', titulo: 'Interacciones farmacodinámicas',
      esencial: 'Dos fármacos con efectos que se suman sin cambiar sus niveles. Las cinco más peligrosas: síndrome serotoninérgico, QT largo, hiperpotasemia, sangrado y depresión respiratoria.',
      bloques: [
        { tabla: { cab: ['Efecto sumado', 'Combinaciones', 'Qué ves'], filas: [
          ['Síndrome serotoninérgico', 'ISRS o IRSN con IMAO, linezolid, tramadol, meperidina, fentanilo, dextrometorfano, triptanos, metoclopramida, ondansetrón', 'Hipertermia, clonus inducible, hiperreflexia, agitación, diarrea, midriasis'],
          ['QT largo y torsade de pointes', 'Macrólidos, quinolonas, haloperidol, ondansetrón, metadona, citalopram, azoles, amiodarona, sotalol, hidroxicloroquina', 'Síncope, muerte súbita; empeora con hipopotasemia e hipomagnesemia'],
          ['Hiperpotasemia', 'IECA o ARA II con espironolactona, TMP-SMX, AINE, heparina o suplementos de potasio', 'Debilidad, ondas T picudas, arritmias'],
          ['Sangrado', 'Warfarina o ACOD con AINE, AAS, clopidogrel o ISRS', 'Hemorragia digestiva'],
          ['Depresión respiratoria', 'Opioides con benzodiacepinas, alcohol, gabapentinoides o barbitúricos', 'Somnolencia, hipoventilación, muerte'],
          ['Hipotensión grave', 'Nitratos con sildenafil o tadalafil', 'Síncope, infarto: separar 24 a 48 h'],
          ['Crisis hipertensiva', 'IMAO con tiramina (quesos añejos, embutidos, vino) o simpaticomiméticos', 'Cefalea occipital, hipertensión grave'],
          ['Efecto antabús (disulfiram)', 'Alcohol con metronidazol, disulfiram, algunas cefalosporinas, clorpropamida', 'Rubor, náusea, taquicardia, hipotensión']
        ] } },
        { ojo: 'Los **AINE** reducen el efecto de casi todos los antihipertensivos y diuréticos (retienen sodio) y, junto con IECA o ARA II y un diurético, forman la **"triple whammy"**: lesión renal aguda.' }
      ] },
    { id: 'farmacogenetica', titulo: 'Farmacogenética',
      esencial: 'Las diferencias en los genes de enzimas, transportadores y HLA explican por qué algunos pacientes se intoxican con dosis normales o no responden. Lo más preguntado: acetiladores lentos, CYP2D6 y codeína, CYP2C19 y clopidogrel, G6PD, TPMT y HLA.',
      bloques: [
        { tabla: { cab: ['Variante', 'Fármaco', 'Qué pasa'], filas: [
          ['Acetilador lento (NAT2)', 'Isoniazida, hidralazina, procainamida, sulfas, dapsona', 'Neuropatía y hepatotoxicidad por isoniazida; lupus inducido'],
          ['CYP2D6 metabolizador ultrarrápido', 'Codeína, tramadol', 'Exceso de morfina: depresión respiratoria y muerte (niños, recién nacidos de madres que lactan)'],
          ['CYP2D6 metabolizador lento', 'Codeína, tamoxifeno', 'Sin analgesia; tamoxifeno menos eficaz'],
          ['CYP2C19 metabolizador lento', 'Clopidogrel', 'No se activa: trombosis del stent'],
          ['CYP2C9 y VKORC1', 'Warfarina', 'Necesitan dosis muy bajas; sangrado'],
          ['Déficit de G6PD', 'Primaquina, dapsona, sulfas, nitrofurantoína, rasburicasa (y habas)', 'Hemólisis aguda con cuerpos de Heinz'],
          ['TPMT o NUDT15 baja', 'Azatioprina, 6-mercaptopurina', 'Mielosupresión grave'],
          ['DPD deficiente (DPYD)', '5-fluorouracilo, capecitabina', 'Toxicidad grave: mucositis, neutropenia'],
          ['UGT1A1*28 (Gilbert)', 'Irinotecán', 'Neutropenia y diarrea'],
          ['Butirilcolinesterasa atípica', 'Succinilcolina', 'Apnea prolongada por horas'],
          ['Mutación del receptor de rianodina (RYR1)', 'Anestésicos halogenados y succinilcolina', 'Hipertermia maligna: dantroleno'],
          ['HLA-B*5701', 'Abacavir', 'Hipersensibilidad grave: probar antes de iniciar'],
          ['HLA-B*1502', 'Carbamazepina (y fenitoína)', 'Stevens-Johnson en población asiática'],
          ['HLA-B*5801', 'Alopurinol', 'Stevens-Johnson y DRESS']
        ] } },
        { ojo: 'La codeína y el tramadol están **contraindicados en menores de 12 años** y no se recomiendan en la lactancia ni después de amigdalectomía en menores de 18: un metabolizador ultrarrápido puede tener una sobredosis de morfina con dosis normales.' }
      ] },
    { id: 'factores', titulo: 'Factores del paciente que modifican la respuesta',
      esencial: 'Edad, peso, sexo, embarazo, enfermedades (riñón, hígado, corazón, tiroides), genética, alimentos y herbolaria, apego y expectativas. Antes de culpar al fármaco, revisa al paciente.',
      bloques: [
        { tabla: { cab: ['Factor', 'Cómo modifica la respuesta'], filas: [
          ['Edad', 'Neonatos y adultos mayores: menos metabolismo y depuración; más sensibilidad en el SNC (benzodiacepinas, anticolinérgicos)'],
          ['Peso y composición corporal', 'Obesidad: más Vd de liposolubles. Desnutrición: menos albúmina'],
          ['Sexo', 'Las mujeres tienen más grasa y QT más largo: más riesgo de torsade de pointes'],
          ['Embarazo', 'Más volumen y TFG; cambian los niveles; riesgo fetal'],
          ['Insuficiencia renal o hepática', 'Acumulación de fármacos y metabolitos'],
          ['Insuficiencia cardiaca', 'Menos flujo hepático y renal; edema intestinal que reduce la absorción oral'],
          ['Hipotiroidismo e hipertiroidismo', 'Hipotiroidismo: más sensibilidad a sedantes y digoxina. Hipertiroidismo: más metabolismo; más sensibilidad a la warfarina'],
          ['Alimentos', 'Toronja (inhibe 3A4), lácteos (quelan), vitamina K en verduras (bajan el INR), tiramina con IMAO'],
          ['Herbolaria', 'Hierba de San Juan (inductor), ginkgo y ajo (sangrado), orozuz o regaliz (hipopotasemia e hipertensión)'],
          ['Apego', 'La causa más común de "falla" del tratamiento crónico'],
          ['Placebo y nocebo', 'La expectativa del paciente cambia el efecto percibido y los efectos adversos reportados'],
          ['Cronofarmacología', 'La hora importa: estatinas de vida media corta en la noche; corticoides en la mañana para imitar el ritmo del cortisol']
        ] } },
        { ojo: 'En México el uso de tés, remedios y suplementos es frecuente y muchos pacientes no lo reportan. Pregunta siempre por ellos, sobre todo con warfarina, inmunosupresores, anticonceptivos y antirretrovirales.' }
      ] },
    { id: 'clasicas', titulo: 'Repaso: las interacciones clásicas del ENARM',
      esencial: 'Si el caso menciona a un paciente estable que de pronto se intoxica o deja de responder, busca el fármaco nuevo. Esta tabla junta las parejas que más se preguntan.',
      bloques: [
        { tabla: { cab: ['Si el caso dice…', 'Piensa en…'], filas: [
          ['Embarazo en usuaria de anticonceptivos que inició tratamiento para tuberculosis', 'Rifampicina, inductor'],
          ['Rabdomiólisis en paciente con estatina que recibió antibiótico', 'Claritromicina o eritromicina, inhibidor del 3A4'],
          ['INR alto en paciente con warfarina', 'Metronidazol, fluconazol, TMP-SMX, amiodarona o un AINE'],
          ['INR bajo en paciente con warfarina', 'Rifampicina, carbamazepina, más verduras verdes'],
          ['Temblor y confusión en paciente con litio', 'Tiazida, IECA, ARA II o AINE'],
          ['Hiperpotasemia con IECA', 'Espironolactona, TMP-SMX o AINE'],
          ['Hipertermia y clonus con antidepresivo', 'Síndrome serotoninérgico: tramadol, linezolid, IMAO'],
          ['Convulsiones en paciente con teofilina', 'Ciprofloxacino o eritromicina'],
          ['Stevens-Johnson con lamotrigina', 'Valproato agregado sin bajar la dosis'],
          ['Pancitopenia con azatioprina', 'Alopurinol o TPMT baja'],
          ['Pancitopenia con metotrexato', 'TMP-SMX o AINE'],
          ['Toxicidad digitálica', 'Amiodarona, verapamilo, claritromicina, hipopotasemia por diurético'],
          ['Síncope tras sildenafil', 'Nitratos'],
          ['Paro respiratorio en usuario de metadona', 'Benzodiacepinas o alcohol']
        ] } }
      ] }
  ],

  tarjetas: [
    { id: 'ix-t1', s: 'tipos', f: 'Los 3 grandes tipos de interacciones', b: ['Farmacéuticas: fuera del cuerpo', 'Farmacocinéticas: cambian la concentración', 'Farmacodinámicas: cambian el efecto'] },
    { id: 'ix-t2', s: 'tipos', f: '¿En qué solución precipita la fenitoína?', b: 'En soluciones glucosadas. Se diluye en solución salina.' },
    { id: 'ix-t3', s: 'tipos', f: '¿Qué pasa al combinar ceftriaxona y calcio IV en neonatos?', b: 'Forman precipitados en pulmón y riñón. Está contraindicado.' },
    { id: 'ix-t4', s: 'tipos', f: '¿Con qué no se deben tomar las quinolonas y tetraciclinas?', b: 'Lácteos, antiácidos, calcio, hierro, magnesio o zinc: los quelan.' },
    { id: 'ix-t5', s: 'cyp', f: '¿Qué isoenzima del CYP450 metaboliza más fármacos?', b: 'CYP3A4: cerca de la mitad de los fármacos.' },
    { id: 'ix-t6', s: 'cyp', f: 'Inductor contra inhibidor: efecto sobre el otro fármaco', b: 'Inductor: el otro baja (falla terapéutica). Inhibidor: el otro sube (toxicidad).' },
    { id: 'ix-t7', s: 'cyp', f: 'Velocidad de la inducción y de la inhibición', b: 'Inducción: 1 a 2 semanas (requiere sintetizar enzima). Inhibición: horas a días.' },
    { id: 'ix-t8', s: 'cyp', f: 'Sustratos del CYP2D6', b: 'Codeína, tramadol, metoprolol, tricíclicos, tamoxifeno, haloperidol.' },
    { id: 'ix-t9', s: 'cyp', f: 'Sustratos del CYP1A2', b: 'Teofilina, clozapina, olanzapina, cafeína, tizanidina.' },
    { id: 'ix-t10', s: 'inductores', f: 'Inductores enzimáticos clásicos', b: ['Rifampicina (el más potente)', 'Carbamazepina', 'Fenitoína', 'Fenobarbital', 'Hierba de San Juan', 'Griseofulvina', 'Alcohol crónico', 'Tabaco (CYP1A2)'] },
    { id: 'ix-t11', s: 'inductores', f: 'Rifampicina con anticonceptivos: consecuencia y conducta', b: 'Baja el anticonceptivo y puede haber embarazo. Usar método de barrera o DIU.' },
    { id: 'ix-t12', s: 'inductores', f: '¿Qué pasa con la clozapina si el paciente deja de fumar?', b: 'Sube su nivel (el tabaco inducía el CYP1A2) y puede haber toxicidad.' },
    { id: 'ix-t13', s: 'inductores', f: '¿Qué es la autoinducción de la carbamazepina?', b: 'Induce su propio metabolismo: a las semanas baja su nivel y hay que subir la dosis.' },
    { id: 'ix-t14', s: 'inhibidores', f: 'Inhibidores enzimáticos clásicos', b: ['Claritromicina, eritromicina', 'Azoles', 'Ritonavir', 'Amiodarona, verapamilo, diltiazem', 'Cimetidina, isoniazida', 'Jugo de toronja', 'Fluoxetina, paroxetina (2D6)', 'Ciprofloxacino (1A2)'] },
    { id: 'ix-t15', s: 'inhibidores', f: 'Antibióticos que suben el INR con warfarina', b: 'Metronidazol, TMP-SMX, fluconazol, macrólidos, quinolonas.' },
    { id: 'ix-t16', s: 'inhibidores', f: 'Claritromicina + simvastatina', b: 'Inhibe el CYP3A4: rabdomiólisis. Usar azitromicina o suspender la estatina mientras dura el antibiótico.' },
    { id: 'ix-t17', s: 'inhibidores', f: '¿Por qué se prefiere pantoprazol con clopidogrel?', b: 'Omeprazol y esomeprazol inhiben el CYP2C19, que activa al clopidogrel.' },
    { id: 'ix-t18', s: 'inhibidores', f: 'Valproato + lamotrigina', b: 'El valproato inhibe la glucuronidación: la lamotrigina se duplica. Se da a la mitad de la dosis por riesgo de Stevens-Johnson.' },
    { id: 'ix-t19', s: 'inhibidores', f: 'Alopurinol + azatioprina', b: 'Inhibe la xantina oxidasa: sube la 6-mercaptopurina y causa mielosupresión. Bajar la azatioprina 75%.' },
    { id: 'ix-t20', s: 'inhibidores', f: 'Macrólido que casi no inhibe el CYP3A4', b: 'Azitromicina.' },
    { id: 'ix-t21', s: 'inhibidores', f: 'Fármacos que suben la digoxina', b: 'Amiodarona, verapamilo, claritromicina, quinidina (inhiben la glicoproteína P).' },
    { id: 'ix-t22', s: 'farmacodinamicas', f: 'Fármacos que causan síndrome serotoninérgico combinados con un ISRS', b: ['IMAO', 'Linezolid', 'Tramadol, meperidina, fentanilo', 'Dextrometorfano', 'Triptanos', 'Metoclopramida, ondansetrón'] },
    { id: 'ix-t23', s: 'farmacodinamicas', f: 'Datos clínicos del síndrome serotoninérgico', b: 'Hipertermia, clonus inducible y ocular, hiperreflexia, agitación, diarrea, midriasis, diaforesis.' },
    { id: 'ix-t24', s: 'farmacodinamicas', f: 'Fármacos que alargan el QT', b: ['Macrólidos y quinolonas', 'Haloperidol y otros antipsicóticos', 'Ondansetrón', 'Metadona', 'Citalopram', 'Azoles', 'Amiodarona, sotalol', 'Hidroxicloroquina'] },
    { id: 'ix-t25', s: 'farmacodinamicas', f: '¿Qué es la "triple whammy"?', b: 'IECA o ARA II + diurético + AINE: lesión renal aguda.' },
    { id: 'ix-t26', s: 'farmacodinamicas', f: 'Nitratos + sildenafil', b: 'Hipotensión grave. Separar al menos 24 h (48 h con tadalafil).' },
    { id: 'ix-t27', s: 'farmacodinamicas', f: 'IMAO + tiramina', b: 'Crisis hipertensiva (quesos añejos, embutidos, vino tinto).' },
    { id: 'ix-t28', s: 'farmacodinamicas', f: 'Fármacos con efecto antabús con alcohol', b: 'Disulfiram, metronidazol, algunas cefalosporinas (cefotetán, cefoperazona), clorpropamida.' },
    { id: 'ix-t29', s: 'farmacogenetica', f: 'Fármacos afectados en déficit de G6PD', b: ['Primaquina', 'Dapsona', 'Sulfonamidas', 'Nitrofurantoína', 'Rasburicasa', 'Habas (alimento)'] },
    { id: 'ix-t30', s: 'farmacogenetica', f: 'Codeína en metabolizadores ultrarrápidos de CYP2D6', b: 'Producen mucha morfina: depresión respiratoria y muerte. Contraindicada en menores de 12 años.' },
    { id: 'ix-t31', s: 'farmacogenetica', f: 'Clopidogrel en metabolizadores lentos de CYP2C19', b: 'No se activa: menor efecto antiplaquetario y trombosis del stent.' },
    { id: 'ix-t32', s: 'farmacogenetica', f: 'Enzima que se mide antes de azatioprina', b: 'TPMT (y NUDT15): si es baja, hay mielosupresión grave.' },
    { id: 'ix-t33', s: 'farmacogenetica', f: 'Apnea prolongada con succinilcolina: causa', b: 'Butirilcolinesterasa (pseudocolinesterasa) atípica o deficiente.' },
    { id: 'ix-t34', s: 'farmacogenetica', f: 'Hipertermia maligna: causa, desencadenantes y antídoto', b: 'Mutación del receptor de rianodina (RYR1). Halogenados y succinilcolina. Dantroleno.' },
    { id: 'ix-t35', s: 'farmacogenetica', f: 'HLA y fármaco asociado', b: ['HLA-B*5701: abacavir', 'HLA-B*1502: carbamazepina', 'HLA-B*5801: alopurinol'] },
    { id: 'ix-t36', s: 'factores', f: 'Herbolaria con interacciones importantes', b: ['Hierba de San Juan: inductor', 'Ginkgo y ajo: sangrado', 'Orozuz o regaliz: hipopotasemia e hipertensión'] },
    { id: 'ix-t37', s: 'factores', f: 'Causa más frecuente de falla del tratamiento crónico', b: 'Falta de apego.' },
    { id: 'ix-t38', s: 'factores', f: '¿Qué alimento baja el INR con warfarina?', b: 'Verduras de hoja verde ricas en vitamina K. La dieta debe ser constante, no prohibida.' }
  ],

  quiz: [
    { id: 'ix-q1', q: '¿Cuál de estos es inductor del CYP450?', o: ['Claritromicina', 'Fluconazol', 'Rifampicina', 'Cimetidina'], r: 2, exp: 'La rifampicina es el inductor más potente. Los otros tres son inhibidores.' },
    { id: 'ix-q2', q: 'Un paciente con simvastatina necesita un macrólido. ¿Cuál es el más seguro?', o: ['Claritromicina', 'Eritromicina', 'Azitromicina', 'Cualquiera'], r: 2, exp: 'La azitromicina casi no inhibe el CYP3A4. Claritromicina y eritromicina suben la simvastatina y causan rabdomiólisis.' },
    { id: 'ix-q3', q: 'El efecto de un inductor enzimático aparece:', o: ['En minutos', 'En horas', 'En 1 a 2 semanas', 'Solo después de un mes'], r: 2, exp: 'Requiere sintetizar más enzima. La inhibición, en cambio, ocurre en horas.' },
    { id: 'ix-q4', q: '¿Cuál de estos NO causa síndrome serotoninérgico combinado con sertralina?', o: ['Linezolid', 'Tramadol', 'Paracetamol', 'Selegilina'], r: 2, exp: 'El paracetamol no tiene acción serotoninérgica. Linezolid y selegilina son IMAO; el tramadol inhibe la recaptura de serotonina.' },
    { id: 'ix-q5', q: 'La interacción entre valproato y lamotrigina se debe a:', o: ['Inducción del CYP3A4', 'Inhibición de la glucuronidación', 'Desplazamiento de la albúmina', 'Competencia renal'], r: 1, exp: 'El valproato inhibe la UGT que conjuga la lamotrigina; sus niveles se duplican.' },
    { id: 'ix-q6', q: '¿Qué inhibidor de bomba de protones se prefiere con clopidogrel?', o: ['Omeprazol', 'Esomeprazol', 'Pantoprazol', 'Ninguno se puede usar'], r: 2, exp: 'Pantoprazol casi no inhibe el CYP2C19, la enzima que activa al clopidogrel.' },
    { id: 'ix-q7', q: 'Un fumador estable con clozapina deja de fumar. ¿Qué esperas?', o: ['Bajan los niveles de clozapina', 'Suben los niveles de clozapina', 'No cambia nada', 'Aparece agranulocitosis inmediata'], r: 1, exp: 'Los hidrocarburos del humo inducen el CYP1A2. Al dejar de fumar la inducción desaparece y la clozapina sube (sedación, convulsiones).' },
    { id: 'ix-q8', q: 'La prueba de HLA-B*5701 se hace antes de iniciar:', o: ['Carbamazepina', 'Abacavir', 'Alopurinol', 'Lamotrigina'], r: 1, exp: 'Los portadores de HLA-B*5701 tienen hipersensibilidad grave al abacavir.' },
    { id: 'ix-q9', q: 'La combinación IECA + diurético + AINE puede causar:', o: ['Hipopotasemia grave', 'Lesión renal aguda', 'Síndrome serotoninérgico', 'Hipoglucemia'], r: 1, exp: 'El IECA dilata la arteriola eferente, el AINE contrae la aferente y el diurético reduce el volumen: cae la filtración ("triple whammy").' },
    { id: 'ix-q10', q: 'En un paciente con déficit de G6PD debe evitarse:', o: ['Amoxicilina', 'Primaquina', 'Paracetamol a dosis normales', 'Ceftriaxona'], r: 1, exp: 'Primaquina, dapsona, sulfas, nitrofurantoína y rasburicasa causan estrés oxidativo y hemólisis.' },
    { id: 'ix-q11', q: '¿Qué antibiótico aumenta la teofilina hasta causar convulsiones?', o: ['Amoxicilina', 'Ciprofloxacino', 'Cefalexina', 'Doxiciclina'], r: 1, exp: 'El ciprofloxacino inhibe el CYP1A2, la principal vía de la teofilina (índice estrecho).' },
    { id: 'ix-q12', q: 'El efecto antabús con alcohol lo produce clásicamente:', o: ['Metronidazol', 'Amoxicilina', 'Azitromicina', 'Nitrofurantoína'], r: 0, exp: 'Se describe con metronidazol, disulfiram, algunas cefalosporinas y clorpropamida: rubor, náusea, taquicardia.' }
  ],

  casosBanco: ['fc3', 'fc4', 'fc9'],
  casos: [
    { id: 'ix-c1', caso: 'Hombre de 68 años con fibrilación auricular, en warfarina con INR estable de 2.5. Le indican metronidazol por colitis por C. difficile. A la semana tiene melena e INR de 7.',
      q: '¿Qué explica el cuadro?', o: ['El metronidazol induce el CYP2C9', 'El metronidazol inhibe el CYP2C9 y sube la warfarina', 'La diarrea aumentó la absorción de warfarina', 'Déficit de vitamina C'], r: 1,
      exp: 'La S-warfarina, la más potente, se metaboliza por CYP2C9. El metronidazol lo inhibe: la warfarina sube y el INR se dispara. Además, los antibióticos reducen la vitamina K producida por la flora intestinal.',
      perla: 'Con warfarina y un antibiótico nuevo, mide el INR a los 3 a 5 días.', ref: 'Katzung, cap. 34 y apéndice de interacciones' },
    { id: 'ix-c2', caso: 'Mujer de 35 años con depresión en sertralina 100 mg. Por dolor lumbar le indican tramadol. Al día siguiente tiene agitación, temperatura de 39.2 °C, diaforesis, diarrea, hiperreflexia y clonus en extremidades inferiores.',
      q: '¿Cuál es el diagnóstico más probable?', o: ['Síndrome neuroléptico maligno', 'Síndrome serotoninérgico', 'Hipertermia maligna', 'Intoxicación anticolinérgica'], r: 1,
      exp: 'Inicio en horas tras agregar un fármaco serotoninérgico, con hiperreflexia y clonus (criterios de Hunter). El neuroléptico maligno es lento (días) y da rigidez en tubo de plomo con bradirreflexia. Manejo: suspender ambos, benzodiacepinas, enfriamiento y ciproheptadina si es moderado.',
      perla: 'El clonus inducible u ocular es el dato que más distingue al síndrome serotoninérgico.', ref: 'Goodman & Gilman, cap. 15' },
    { id: 'ix-c3', caso: 'Paciente de 45 años con trasplante renal en tacrolimus. Lo tratan por una candidiasis esofágica con fluconazol. A la semana su creatinina sube de 1.2 a 2.4 mg/dL y tiene temblor.',
      q: '¿Cuál es el mecanismo?', o: ['Rechazo agudo por inducción enzimática', 'Inhibición del CYP3A4 con aumento del tacrolimus', 'Nefrotoxicidad directa del fluconazol', 'Deshidratación'], r: 1,
      exp: 'El tacrolimus se metaboliza por CYP3A4, que el fluconazol inhibe. El nivel sube y causa nefrotoxicidad y temblor. Con azoles hay que bajar la dosis y medir niveles.',
      perla: 'La rifampicina hace lo contrario: baja el tacrolimus y puede causar rechazo.', ref: 'Katzung, cap. 55' },
    { id: 'ix-c4', caso: 'Niño de 5 años operado de amigdalectomía. Le recetaron codeína para el dolor. En la segunda noche lo encuentran somnoliento, con miosis puntiforme y respiración de 6 por minuto.',
      q: '¿Qué explica el cuadro con una dosis correcta?', o: ['Alergia a la codeína', 'Metabolizador ultrarrápido de CYP2D6 que produce exceso de morfina', 'Acetilador lento', 'Déficit de G6PD'], r: 1,
      exp: 'La codeína es un profármaco que el CYP2D6 convierte en morfina. Los ultrarrápidos (por duplicación del gen) producen mucha morfina. Por eso la codeína está contraindicada en menores de 12 años y tras amigdalectomía en menores de 18. Antídoto: naloxona.',
      perla: 'El mismo riesgo existe en recién nacidos de madres ultrarrápidas que toman codeína y amamantan.', ref: 'Goodman & Gilman, cap. 7' },
    { id: 'ix-c5', caso: 'Mujer de 28 años con epilepsia en valproato. El neurólogo agrega lamotrigina a la dosis habitual. A las 3 semanas presenta fiebre, lesiones en diana y erosiones en la boca.',
      q: '¿Qué error causó el cuadro?', o: ['La lamotrigina no debe combinarse nunca', 'No se redujo la dosis de lamotrigina: el valproato duplica sus niveles', 'El valproato es inductor', 'Faltó medir HLA-B*5701'], r: 1,
      exp: 'El valproato inhibe la glucuronidación de la lamotrigina y duplica su vida media. Con valproato, la lamotrigina se inicia a la mitad de la dosis y se sube más lento; si no, aumenta el riesgo de Stevens-Johnson.',
      perla: 'Lo contrario ocurre con estrógenos y carbamazepina, que bajan la lamotrigina.', ref: 'Katzung, cap. 24' },
    { id: 'ix-c6', caso: 'Hombre de 70 años con insuficiencia cardiaca en digoxina 0.25 mg/día y furosemida. Se agrega amiodarona por fibrilación auricular. Diez días después tiene náusea, visión amarillenta y bradicardia de 42 lpm. Potasio de 3.1 mEq/L.',
      q: '¿Qué factores explican la toxicidad?', o: ['Solo la hipopotasemia', 'Amiodarona que inhibe la glicoproteína P y sube la digoxina, más hipopotasemia por furosemida', 'Inducción enzimática por amiodarona', 'Hipercalcemia'], r: 1,
      exp: 'La amiodarona inhibe la glicoproteína P y la eliminación renal de la digoxina: el nivel casi se duplica (al iniciarla, bajar la digoxina a la mitad). La hipopotasemia aumenta la unión de la digoxina a la bomba Na/K y potencia su toxicidad.',
      perla: 'Antídoto en toxicidad grave: anticuerpos antidigoxina (fragmentos Fab).', ref: 'Katzung, cap. 13 y apéndice de interacciones' }
  ]
};
