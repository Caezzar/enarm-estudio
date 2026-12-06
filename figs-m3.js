/* Figuras del módulo 3: Sistema nervioso central y dolor. */
{
  const chip = (t, c) => `<i style="--k:${c || 'var(--mute)'}">${t}</i>`;
  const tiles = t => `<div class="fx-grid">${t.map(([ic, n, c, sub, txt]) => `<div class="fx-tile" style="--k:${c}"><svg viewBox="0 0 48 48" aria-hidden="true" style="color:${c}">${window.ICON[ic] || window.ICON.pastilla}</svg><b>${n}</b><small>${sub}</small><span>${txt}</span></div>`).join('')}</div>`;
  const col = (n, sub, c, fx, nota) => `<div class="fx-col" style="--k:${c}"><h4>${n}<small>${sub}</small></h4><ul>${fx.map(x => `<li>${x}</li>`).join('')}</ul>${nota ? `<p class="fx-note">${nota}</p>` : ''}</div>`;

  Object.assign(window.FIGS, {

    /* --- Anticonvulsivantes --- */
    mecanismosEpilepsia() {
      return `<div class="fx-tri">
        ${col('Bloquean el canal de sodio', 'frenan la descarga repetitiva', '#7048e8',
          ['<b>Fenitoína</b>: cinética no lineal, hiperplasia gingival', '<b>Carbamazepina</b>: hiponatremia, inductor enzimático', '<b>Oxcarbazepina</b>: mejor tolerada', '<b>Lamotrigina</b>: exantema, titulación lenta', '<b>Lacosamida</b>: también parenteral'],
          'Son los de las crisis focales. Pueden empeorar las ausencias y las mioclonías.')}
        ${col('Potencian el GABA', 'suben la inhibición', '#0c8599',
          ['<b>Benzodiacepinas</b>: rescate y estado epiléptico', '<b>Fenobarbital</b>: neonatos y refractarios', '<b>Vigabatrina</b>: espasmos infantiles, daña el campo visual', '<b>Tiagabina</b> y <b>gabapentina</b> o <b>pregabalina</b>'],
          'Rápidos y sedantes: útiles en la urgencia, difíciles a largo plazo.')}
        ${col('Bloquean el calcio tipo T', 'el marcapasos talámico', '#2f9e44',
          ['<b>Etosuximida</b>: solo ausencias', '<b>Valproato</b>: también actúa aquí'],
          'La punta-onda a 3 Hz de las ausencias nace en ese circuito talamocortical.')}
        ${col('Amplio espectro', 'sirven para casi todo', '#e8590c',
          ['<b>Valproato</b>: el más amplio, pero el más teratógeno', '<b>Levetiracetam</b>: pocas interacciones, irritabilidad', '<b>Topiramato</b>: pérdida de peso, litiasis, parestesias', '<b>Zonisamida</b> y <b>clobazam</b>'],
          'Son la elección cuando hay crisis generalizadas o el tipo no está claro.')}
        <div class="fx-col wide" style="--k:#e03131"><h4>Lo que el examen repite<small>elección por síndrome</small></h4>
          <div class="fx-chips big">${[['Ausencias → etosuximida', '#2f9e44'], ['Focales → carbamazepina o levetiracetam', '#7048e8'], ['Generalizadas → valproato', '#e8590c'], ['Mujer en edad fértil → levetiracetam o lamotrigina', '#c2255c'], ['Estado epiléptico → lorazepam', '#0c8599']].map(([t, c]) => chip(t, c)).join('')}</div>
          <p class="fx-note">La carbamazepina y la fenitoína empeoran las ausencias y las mioclonías: ante una epilepsia generalizada mal clasificada, el error típico es darlas.</p></div>
      </div>`;
    },

    /* --- Anestésicos locales --- */
    anestesicosLocales() {
      const r = [
        ['Lidocaína', 'Amida', '1 a 2 h', 'Infiltración, bloqueos, arritmias ventriculares', '#1098ad'],
        ['Bupivacaína', 'Amida', '4 a 8 h', 'Epidural y bloqueos largos; la más cardiotóxica', '#e03131'],
        ['Ropivacaína', 'Amida', '4 a 6 h', 'Alternativa menos cardiotóxica', '#2f9e44'],
        ['Mepivacaína', 'Amida', '2 a 3 h', 'Odontología y bloqueos', '#0c8599'],
        ['Procaína', 'Éster', '30 a 60 min', 'Poco usada; más alergia', '#adb5bd'],
        ['Benzocaína', 'Éster', 'Tópico', 'Mucosas; metahemoglobinemia', '#f76707']
      ];
      return `<div class="fx-vp cuatro"><div class="fx-vph"><span>Fármaco</span><span>Tipo</span><span>Duración</span><span>Para qué y qué cuidar</span></div>
        ${r.map(([n, t, d, uso, c]) => `<div class="fx-vpr" style="--k:${c}"><span><b>${n}</b></span><span data-l="Tipo">${t}</span><span data-l="Duración">${d}</span><span class="uso">${uso}</span></div>`).join('')}
        <p class="fx-note">Las <b>amidas</b> (dos íes en el nombre: lidocaína, bupivacaína) se metabolizan en el hígado y casi no dan alergia; los <b>ésteres</b> (una sola i) los hidroliza la colinesterasa plasmática y producen PABA, el responsable de las reacciones alérgicas.</p>
        <div class="fx-chain" style="--k:#e03131">
          <div class="st"><em>Primero</em><b>Síntomas neurológicos</b><span>Sabor metálico, parestesias peribucales, acúfenos, mareo, inquietud.</span></div>
          <div class="st"><em>Después</em><b>Convulsiones y depresión</b><span>Crisis tónico-clónicas y luego depresión del sistema nervioso central.</span></div>
          <div class="st ef"><em>Al final</em><b>Colapso cardiovascular</b><span>Arritmias refractarias, sobre todo con bupivacaína. Antídoto: <b>emulsión lipídica al 20 %</b>.</span></div>
        </div></div>`;
    },

    /* --- Anestesia inhalada y relajantes --- */
    halogenados() {
      return `<div class="fx-tri">
        ${col('Inhalados halogenados', 'CAM: potencia; solubilidad: velocidad', '#1098ad',
          ['<b>Sevoflurano</b>: inducción en niños, no irrita', '<b>Desflurano</b>: el más rápido, irritante', '<b>Isoflurano</b>: económico, barato y estable', '<b>Óxido nitroso</b>: analgésico, poca potencia'],
          'A menor CAM, más potente. A menor solubilidad en sangre, más rápido el despertar.')}
        ${col('Relajantes no despolarizantes', 'competitivos, reversibles', '#7048e8',
          ['<b>Rocuronio</b>: inicio rápido, se revierte con sugammadex', '<b>Vecuronio</b> y <b>cisatracurio</b>', '<b>Cisatracurio</b>: eliminación de Hofmann, ideal en falla renal y hepática'],
          'Se revierten con neostigmina más atropina, o con sugammadex (rocuronio y vecuronio).')}
        ${col('Succinilcolina', 'despolarizante', '#e03131',
          ['Inicio en 30 a 60 segundos: secuencia rápida', '<b>Hiperpotasemia</b>: quemados, trauma, denervación', '<b>Hipertermia maligna</b>', 'Mialgias, bradicardia en niños'],
          'No se revierte con anticolinesterásicos: hay que esperar a la colinesterasa plasmática.')}
        <div class="fx-col wide" style="--k:#e03131"><h4>Hipertermia maligna<small>la urgencia del quirófano</small></h4>
          <ul><li>Desencadenantes: <b>halogenados y succinilcolina</b> en un paciente susceptible (receptor de rianodina).</li>
          <li>Primer signo: <b>hipercapnia inexplicable</b> y espasmo de masetero; luego rigidez, hipertermia, acidosis y rabdomiólisis.</li>
          <li>Tratamiento: suspender el agente, <b>dantroleno</b>, enfriar, hiperventilar con oxígeno al 100 % y tratar hiperpotasemia y acidosis.</li></ul>
          <p class="fx-note">No confundir con el síndrome neuroléptico maligno (días, antipsicótico) ni con el serotoninérgico (horas, clonus).</p></div>
      </div>`;
    },

    /* --- Antidepresivos --- */
    antidepresivos() {
      return tiles([
        ['cerebro', 'ISRS', '#4c6ef5', 'Primera línea', '<b>Fluoxetina, sertralina, paroxetina, escitalopram.</b> Náusea, disfunción sexual, hiponatremia y sangrado. Tardan 2 a 4 semanas.'],
        ['neurona', 'IRSN', '#0c8599', 'Serotonina y noradrenalina', '<b>Venlafaxina</b> (hipertensión) y <b>duloxetina</b> (dolor neuropático y fibromialgia).'],
        ['celula', 'Bupropión', '#2f9e44', 'Dopamina y noradrenalina', 'No da disfunción sexual y ayuda a dejar de fumar. Baja el umbral convulsivo: no en epilepsia, bulimia ni anorexia.'],
        ['reloj', 'Mirtazapina', '#f76707', 'Antagonista α2, H1 y 5-HT3', 'Da sueño y apetito: ideal en el anciano o el paciente oncológico con insomnio y bajo peso.'],
        ['corazon', 'Tricíclicos', '#e8590c', 'Las tres C', '<b>Convulsiones, Coma, Cardiotoxicidad.</b> QRS mayor de 100 ms → bicarbonato. Útiles en dolor neuropático y migraña.'],
        ['alerta', 'IMAO', '#e03131', 'Los últimos de la fila', 'Crisis hipertensiva con tiramina y síndrome serotoninérgico con ISRS. Lavado de 2 semanas, 5 con fluoxetina.']
      ]);
    },

    /* --- Benzodiacepinas y el receptor GABA-A --- */
    benzodiacepinas() {
      return `<div class="fx-tri">
        ${col('Benzodiacepinas', 'aumentan la FRECUENCIA de apertura', '#7950f2',
          ['<b>Corta</b>: midazolam, triazolam', '<b>Intermedia</b>: lorazepam, alprazolam, clonazepam', '<b>Larga</b>: diazepam, clordiazepóxido', 'Cinco efectos: ansiólisis, sueño, relajación, anticonvulsión y amnesia'],
          'Necesitan GABA para actuar: de ahí su techo de seguridad. Antídoto: flumazenil.')}
        ${col('Barbitúricos', 'aumentan la DURACIÓN de apertura', '#e03131',
          ['<b>Fenobarbital</b>: crisis neonatales y refractarias', '<b>Tiopental</b>: inducción anestésica', 'A dosis altas abren el canal sin GABA: sin techo', 'Inductores potentes del CYP450; contraindicados en porfiria'],
          'Índice terapéutico bajo: por eso las benzodiacepinas los desplazaron.')}
        ${col('Fármacos Z y los demás', 'sin el paquete completo', '#0c8599',
          ['<b>Zolpidem, zopiclona, zaleplón</b>: selectivos α1, solo hipnóticos', '<b>Buspirona</b>: 5-HT1A, tarda 2 semanas, sin dependencia', '<b>Propranolol</b>: ansiedad de desempeño', '<b>Melatonina y ramelteón</b>: ritmo circadiano'],
          'El zolpidem produce conductas complejas del sueño; la zopiclona, sabor metálico.')}
        <div class="fx-col wide" style="--k:#f08c00"><h4>Dónde sí son el tratamiento<small>y dónde hay que evitarlas</small></h4>
          <div class="fx-chips big">${[['Estado epiléptico', '#2f9e44'], ['Abstinencia alcohólica', '#0c8599'], ['Crisis de pánico aguda', '#7950f2'], ['Sedación para procedimientos', '#1098ad'], ['Evitar: anciano (Beers)', '#e03131'], ['Evitar: con opioides', '#c2255c']].map(([t, c]) => chip(t, c)).join('')}</div>
          <p class="fx-note">Siempre con dosis mínima, menos de 4 semanas y fecha de retiro desde el día en que se recetan.</p></div>
      </div>`;
    },

    /* --- Antipsicóticos --- */
    antipsicoticos() {
      const vias = [
        ['cerebro', 'Mesolímbica', '#2f9e44', 'Bloquearla cura', 'Es la vía de los <b>síntomas positivos</b>: alucinaciones y delirios. Aquí está el efecto terapéutico.'],
        ['celula', 'Mesocortical', '#f59f00', 'Bloquearla empeora', 'Ya está hipoactiva: el bloqueo agrava los <b>síntomas negativos y cognitivos</b>.'],
        ['neurona', 'Nigroestriatal', '#e03131', 'Bloquearla da extrapiramidalismo', 'Distonía, acatisia, parkinsonismo y disquinesia tardía.'],
        ['glandula', 'Tuberoinfundibular', '#9c36b5', 'Bloquearla sube la prolactina', 'Galactorrea, amenorrea, ginecomastia y disfunción sexual.']
      ];
      const r = [
        ['Haloperidol', 'Típico', 'Muy alto', 'Agitación aguda, manía, tics', '#e8590c'],
        ['Clorpromazina', 'Típico', 'Bajo', 'Sedante; hipotensión y anticolinérgicos', '#f76707'],
        ['Risperidona', 'Atípico', 'Alto', 'La que más prolactina; existe en depósito', '#7048e8'],
        ['Olanzapina', 'Atípico', 'Bajo', 'Muy eficaz; la que más peso y diabetes', '#9c36b5'],
        ['Quetiapina', 'Atípico', 'Muy bajo', 'Bipolar y psicosis del Parkinson', '#0c8599'],
        ['Aripiprazol', 'Atípico', 'Bajo', 'Agonista parcial D2; acatisia', '#1098ad'],
        ['Ziprasidona', 'Atípico', 'Bajo', 'Neutra en peso; prolonga el QT', '#2f9e44'],
        ['Clozapina', 'Atípico', 'Mínimo', 'Resistente y riesgo suicida; agranulocitosis', '#e03131']
      ];
      return `<div>${tiles(vias)}
        <div class="fx-vp cuatro" style="margin-top:14px"><div class="fx-vph"><span>Fármaco</span><span>Clase</span><span>Extrapiramidal</span><span>Para qué y qué cuidar</span></div>
        ${r.map(([n, cl, ex, uso, c]) => `<div class="fx-vpr" style="--k:${c}"><span><b>${n}</b></span><span data-l="Clase">${cl}</span><span data-l="Extrapiramidal">${ex}</span><span class="uso">${uso}</span></div>`).join('')}
        <p class="fx-note">Regla práctica: cuanto más extrapiramidalismo, menos síndrome metabólico, y al revés. La clozapina escapa a las dos cosas, pero cuesta agranulocitosis.</p></div></div>`;
    },

    /* --- Parkinson --- */
    parkinson() {
      return `<div class="fx-chain" style="--k:#2b8a3e">
          <div class="st"><em>Paso 1</em><b>Levodopa cruza la barrera</b><span>La dopamina no cruza; su precursor sí. Con <b>carbidopa o benserazida</b> no se degrada en la sangre.</span></div>
          <div class="st"><em>Paso 2</em><b>Se convierte en dopamina</b><span>La DOPA-descarboxilasa neuronal la transforma en el estriado: mejora bradicinesia y rigidez.</span></div>
          <div class="st"><em>Paso 3</em><b>Se degrada por MAO-B y COMT</b><span>Frenarlas con <b>rasagilina</b> o <b>entacapona</b> alarga el efecto: es la respuesta al wearing-off.</span></div>
          <div class="st ef"><em>A los 5 años</em><b>Fluctuaciones y disquinesias</b><span>Wearing-off, on-off y movimientos de pico de dosis. La <b>amantadina</b> es lo mejor para las disquinesias.</span></div>
        </div>
        <div class="fx-tri" style="margin-top:14px">
        ${col('Agonistas dopaminérgicos', 'retrasan las disquinesias', '#0c8599',
          ['<b>Pramipexol, ropinirol, rotigotina</b>', '<b>Apomorfina</b>: rescate subcutáneo', 'Somnolencia súbita y alucinaciones', '<b>Trastorno del control de impulsos</b>: ludopatía, compras, hipersexualidad'],
          'De elección para iniciar en el paciente joven; se evitan en el anciano con deterioro cognitivo.')}
        ${col('Otros fármacos', 'para síntomas concretos', '#f08c00',
          ['<b>Amantadina</b>: disquinesias; livedo reticularis', '<b>Biperideno y trihexifenidilo</b>: temblor en jóvenes', 'Nunca anticolinérgicos en el anciano', 'Nunca levodopa en el parkinsonismo por antipsicóticos'],
          'En la psicosis del Parkinson: quetiapina, clozapina o pimavanserina.')}
        ${col('Demencias', 'el arsenal es corto', '#e8590c',
          ['<b>Donepezilo, rivastigmina, galantamina</b>: leve a moderada', '<b>Memantina</b> (NMDA): moderada a grave', 'Efectos colinérgicos: náusea, diarrea, <b>bradicardia</b>', 'Revisar y quitar la carga anticolinérgica'],
          'Los antipsicóticos aumentan la mortalidad en demencia: solo si hay riesgo real.')}
      </div>`;
    },

    /* --- COX y AINE --- */
    coxAine() {
      return `<div class="fx-tri">
        ${col('COX-1', 'constitutiva: la que protege', '#1098ad',
          ['<b>Estómago</b>: moco y bicarbonato', '<b>Riñón</b>: dilata la arteriola aferente', '<b>Plaqueta</b>: tromboxano A2, agrega', 'Bloquearla: úlcera, sangrado y falla renal'],
          'La aspirina la inhibe de forma irreversible: 7 a 10 días de efecto antiagregante.')}
        ${col('COX-2', 'inducible: la de la inflamación', '#e8590c',
          ['Se induce en el tejido inflamado', 'También en riñón y endotelio (<b>prostaciclina</b>)', 'Bloquearla: antiinflamación', 'Solo COX-2: <b>riesgo trombótico</b>'],
          'Celecoxib cuida el estómago, pero el riesgo cardiovascular y renal sigue ahí.')}
        ${col('Paracetamol', 'ni antiinflamatorio ni gástrico', '#2f9e44',
          ['Inhibición central de la COX', 'Elección en embarazo, úlcera, asma y niños', 'Máximo 4 g al día; 3 g si hay hepatopatía', 'Sobredosis: NAPQI → <b>N-acetilcisteína</b>'],
          'La intoxicación es asintomática las primeras 24 horas: no hay que esperar a los síntomas.')}
        <div class="fx-col wide" style="--k:#e03131"><h4>Los tres riesgos de todo AINE<small>mira estómago, riñón y corazón antes de recetar</small></h4>
          <div class="fx-chips big">${[['Gástrico: úlcera y sangrado', '#f76707'], ['Renal: AINE + IECA + diurético', '#0c8599'], ['Cardiovascular: peor el diclofenaco', '#e03131'], ['Mejor perfil cardiovascular: naproxeno', '#2f9e44'], ['Ketorolaco: máximo 5 días', '#c2255c'], ['Nunca en el tercer trimestre', '#9c36b5']].map(([t, c]) => chip(t, c)).join('')}</div>
          <p class="fx-note">En gota, lo agudo se antiinflama (AINE, colchicina o esteroide) y lo crónico se baja con alopurinol, siempre con profilaxis los primeros 3 a 6 meses.</p></div>
      </div>`;
    },

    /* --- Opioides --- */
    opioides() {
      const r = [
        ['Morfina', '1', 'Oral, IV, SC', 'Referencia; evitar en falla renal', '#c2255c'],
        ['Fentanilo', '100', 'IV, parche', 'Seguro en falla renal; parche solo en dolor estable', '#e03131'],
        ['Hidromorfona', '5 a 7', 'Oral, IV', 'Poco volumen; opción en falla renal', '#9c36b5'],
        ['Oxicodona', '1.5 a 2', 'Oral', 'Buena alternativa oral; abuso frecuente', '#7048e8'],
        ['Metadona', 'Variable', 'Oral', 'Vida media larga, acumula; prolonga el QT', '#0c8599'],
        ['Buprenorfina', 'Parcial', 'Sublingual, parche', 'Techo respiratorio; precipita abstinencia', '#1098ad'],
        ['Tramadol', '0.1', 'Oral, IV', 'Convulsiones y síndrome serotoninérgico', '#f76707'],
        ['Meperidina', '0.1', 'IV, IM', 'Normeperidina convulsivante; letal con IMAO', '#adb5bd']
      ];
      return `<div class="fx-vp cuatro"><div class="fx-vph"><span>Opioide</span><span>Potencia</span><span>Vías</span><span>Cuándo y qué cuidar</span></div>
        ${r.map(([n, p, v, uso, c]) => `<div class="fx-vpr" style="--k:${c}"><span><b>${n}</b></span><span data-l="Potencia">${p}</span><span data-l="Vías">${v}</span><span class="uso">${uso}</span></div>`).join('')}
        <p class="fx-note">Potencia relativa a la morfina, orientativa: al rotar siempre se calcula la dosis equianalgésica y se reduce 25 a 50 %.</p>
        <div class="fx-chain" style="--k:#e03131">
          <div class="st"><em>Intoxicación</em><b>Depresión respiratoria, miosis y coma</b><span>Lo que mata es la hipoxia: ventilar primero, naloxona titulada después.</span></div>
          <div class="st"><em>Cuidado</em><b>La naloxona dura menos que el opioide</b><span>30 a 90 minutos: vigilancia prolongada o infusión, sobre todo con metadona.</span></div>
          <div class="st ef"><em>Abstinencia</em><b>Midriasis, diarrea, piloerección</b><span>Muy desagradable pero no mortal en el adulto; en el recién nacido sí es grave.</span></div>
        </div></div>`;
    },

    /* --- Histamina --- */
    histamina() {
      return `<div>${tiles([
        ['celula', 'H1', '#1c7ed6', 'El de la alergia', 'Prurito, estornudos, rinorrea, urticaria, broncoconstricción y vasodilatación. Lo bloquean los antihistamínicos.'],
        ['estomago', 'H2', '#2f9e44', 'El del ácido', 'Secreción gástrica de la célula parietal. Lo bloquean ranitidina, famotidina y cimetidina.'],
        ['cerebro', 'H3', '#7048e8', 'Autorreceptor central', 'Regula la liberación de histamina y otros neurotransmisores; vigilia y apetito.'],
        ['receptor', 'H4', '#f76707', 'Inmunitario', 'En eosinófilos, mastocitos y linfocitos: quimiotaxis e inflamación.']
      ])}
      <div class="fx-tri" style="margin-top:14px">
        ${col('Primera generación', 'cruza y seca', '#e8590c',
          ['<b>Difenhidramina, clorfenamina, hidroxicina, prometazina</b>', 'Sedantes y anticolinérgicos', 'Sirven para cinetosis, náusea, insomnio y distonía aguda', 'Criterios de Beers: fuera en el anciano'],
          'En sobredosis: síndrome anticolinérgico (rojo, seco, caliente, ciego y loco).')}
        ${col('Segunda generación', 'solo alergia', '#1c7ed6',
          ['<b>Loratadina, cetirizina, fexofenadina, bilastina</b>', 'Cetirizina: la más sedante del grupo', 'Fexofenadina: la menos sedante', 'Terfenadina y astemizol: retiradas por el QT'],
          'En urticaria crónica se pueden subir hasta cuatro veces la dosis estándar.')}
        ${col('Lo que de verdad resuelve', 'no lo olvides', '#e03131',
          ['<b>Rinitis</b>: esteroide nasal, lo más eficaz', '<b>Congestión</b>: no responde al antihistamínico', '<b>Anafilaxia</b>: <b>adrenalina intramuscular</b>', '<b>Asma</b>: esteroide inhalado'],
          'En anafilaxia, antihistamínico y esteroide son adyuvantes: nunca el tratamiento inicial.')}
      </div></div>`;
    }

  });
}
