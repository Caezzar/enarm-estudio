/* Tema: Conceptos básicos, vías de administración y formas farmacéuticas.
   Fuentes: Ley General de Salud (arts. 221 y 226); Reglamento de Insumos para la Salud; NOM-177-SSA1-2013;
   Farmacopea de los Estados Unidos Mexicanos; Goodman & Gilman, 14.ª ed., cap. 2; Katzung, 16.ª ed., cap. 1 y 3. */
window.TEMAS = window.TEMAS || {};
window.TEMAS['conceptos-vias'] = {
  id: 'conceptos-vias', modulo: 'm1', nombre: 'Conceptos, vías y formas farmacéuticas', color: '#3b5bdb',
  intro: 'El vocabulario base de toda la farmacología: qué es un medicamento, qué es una dosis, por qué vía se da y en qué presentación. Sin esto, el resto del curso no se entiende.',
  mapa: { centro: 'Del fármaco al paciente', sub: '"Todo es veneno; solo la dosis hace que algo no lo sea" (Paracelso)', ramas: [
    { t: 'Conceptos', s: 'qué es qué', c: '#3b5bdb', hijos: ['**Fármaco**: la molécula activa', '**Medicamento**: fármaco + excipientes en forma farmacéutica', '**Veneno o tóxico**: produce daño', '**Dosis**: cantidad por toma'] },
    { t: 'Nombres', s: 'cómo se llama', c: '#7048e8', hijos: ['**Químico**: la estructura', '**Genérico (DCI)**: el que se estudia y se receta', '**Comercial**: la marca'] },
    { t: 'Vías', s: 'por dónde entra', c: '#0c8599', hijos: ['**Enterales**: oral, sublingual, rectal', '**Parenterales**: IV, IM, SC, intradérmica', '**Otras**: inhalada, tópica, transdérmica'] },
    { t: 'Formas', s: 'cómo se presenta', c: '#e67700', hijos: ['**Sólidas**: tabletas, cápsulas', '**Líquidas**: jarabes, suspensiones', '**Semisólidas**: cremas, supositorios', '**Gaseosas**: aerosoles'] },
    { t: 'En México', s: 'regulación', c: '#2f9e44', hijos: ['Receta con **nombre genérico**', 'Venta en **6 fracciones** (LGS art. 226)', 'Antibióticos: receta retenida', 'Genérico **intercambiable** = bioequivalente'] }
  ] },
  fuentes: [
    'Ley General de Salud, arts. 221 y 226',
    'Reglamento de Insumos para la Salud',
    'NOM-177-SSA1-2013, pruebas de intercambiabilidad',
    'Farmacopea de los Estados Unidos Mexicanos (FEUM)',
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed.',
    'Katzung, Farmacología básica y clínica, 16.ª ed.'
  ],
  secciones: [
    { id: 'conceptos', titulo: 'Medicamento, fármaco, veneno y dosis',
      esencial: 'Fármaco es la sustancia activa; medicamento es el fármaco ya formulado para darse a un paciente. Cualquier sustancia puede ser veneno: lo que decide es la dosis.',
      bloques: [
        { tabla: { cab: ['Término', 'Qué significa', 'Ejemplo'], filas: [
          ['Fármaco (principio activo)', 'Sustancia que modifica una función del organismo al unirse a un blanco', 'Amoxicilina como molécula'],
          ['Medicamento', 'Fármaco + excipientes en una forma farmacéutica, con efecto terapéutico, preventivo o rehabilitatorio (LGS art. 221)', 'Amoxicilina cápsulas de 500 mg'],
          ['Excipiente', 'Sustancia sin acción terapéutica que da forma, estabilidad o sabor', 'Lactosa, almidón, colorantes'],
          ['Veneno o tóxico', 'Sustancia que produce daño o muerte a cierta dosis', 'Paracetamol a más de 150 mg/kg'],
          ['Droga (sentido farmacológico)', 'Materia prima de origen natural; en lenguaje común, sustancia de abuso', 'Hoja de digital; cocaína'],
          ['Profármaco', 'Inactivo hasta que el cuerpo lo transforma', 'Enalapril → enalaprilato; codeína → morfina']
        ] } },
        { p: 'La **dosis** es la cantidad de fármaco que se da en una toma; la **posología** dice cuánto, cada cuánto y por cuánto tiempo. Se expresa en mg, mg/kg (pediatría), mg/m² (quimioterapia) o unidades internacionales (insulina, heparina).' },
        { tabla: { cab: ['Tipo de dosis', 'Definición'], filas: [
          ['Mínima eficaz', 'La menor que produce el efecto buscado'],
          ['Terapéutica', 'La que se usa para tratar: entre la mínima eficaz y la máxima tolerada'],
          ['Máxima', 'La mayor que se puede dar sin toxicidad'],
          ['Tóxica', 'La que produce efectos dañinos'],
          ['Letal 50 (DL50)', 'La que mata al 50% de los animales de experimentación'],
          ['De carga', 'Dosis inicial alta para alcanzar rápido el nivel deseado'],
          ['De mantenimiento', 'La que repone lo que se elimina y sostiene el nivel']
        ] } },
        { tabla: { cab: ['Nombre', 'Quién lo pone', 'Ejemplo'], filas: [
          ['Químico', 'Describe la estructura (IUPAC)', 'N-(4-hidroxifenil)acetamida'],
          ['Genérico o Denominación Común Internacional', 'La OMS; es único en el mundo', 'Paracetamol'],
          ['Comercial o distintivo', 'El laboratorio; hay muchos', 'Tempra, Tylenol']
        ] } },
        { ojo: 'En México la receta debe llevar la **denominación genérica**; la marca es opcional (Reglamento de Insumos para la Salud). En el ENARM los fármacos siempre aparecen por su nombre genérico.' }
      ] },
    { id: 'venta', titulo: 'Cómo se venden los medicamentos en México',
      esencial: 'La Ley General de Salud (art. 226) divide los medicamentos en 6 fracciones: de la I (estupefacientes, receta especial) a la VI (venta libre en cualquier tienda).',
      bloques: [
        { tabla: { cab: ['Fracción', 'Requisito', 'Ejemplos'], filas: [
          ['I', 'Receta especial con código de barras (recetario autorizado por COFEPRIS); se retiene', 'Estupefacientes: morfina, fentanilo, metadona'],
          ['II', 'Receta médica que se retiene y se registra en libro de control', 'Psicotrópicos del grupo II, como barbitúricos de acción corta'],
          ['III', 'Receta que se puede surtir hasta 3 veces, sellándola cada vez', 'Psicotrópicos del grupo III, como la mayoría de las benzodiacepinas (alprazolam, clonazepam)'],
          ['IV', 'Receta médica; puede resurtirse cuantas veces indique el médico', 'Antihipertensivos, hipoglucemiantes'],
          ['V', 'Sin receta, solo en farmacias', 'Algunos analgésicos y antiácidos'],
          ['VI', 'Sin receta, en cualquier establecimiento', 'Productos de venta libre (OTC)']
        ] } },
        { ojo: 'Desde 2010 los **antibióticos** solo se venden con receta, y la farmacia la sella y la retiene. Es una medida contra la resistencia bacteriana.' },
        { p: 'La **COFEPRIS** (Comisión Federal para la Protección contra Riesgos Sanitarios) otorga los registros sanitarios, autoriza los recetarios de estupefacientes y coordina la farmacovigilancia.' }
      ] },
    { id: 'vias', titulo: 'Vías de administración',
      esencial: 'Enterales (por el tubo digestivo: oral, sublingual, rectal) y parenterales (evitan el tubo digestivo: IV, IM, SC). La IV es la única con biodisponibilidad del 100% y efecto inmediato.',
      bloques: [
        { fig: 'vias', pie: 'Qué tan rápido actúa un fármaco según la vía (valores aproximados para un fármaco típico) y su biodisponibilidad.' },
        { tabla: { cab: ['Vía', 'Ventajas', 'Desventajas', 'Ejemplos'], filas: [
          ['Oral', 'Cómoda, barata, segura, autoadministrable', 'Absorción variable, primer paso hepático, requiere paciente consciente y que no vomite', 'La mayoría de los tratamientos crónicos'],
          ['Sublingual', 'Rápida; evita el primer paso hepático', 'Solo fármacos muy potentes y liposolubles', 'Nitroglicerina, buprenorfina'],
          ['Rectal', 'Útil con vómito, convulsiones o niños; evita en parte el primer paso', 'Absorción errática, incómoda', 'Diazepam rectal, paracetamol en supositorio'],
          ['Intravenosa', 'Inmediata, 100% biodisponible, dosis exacta, permite grandes volúmenes', 'Irreversible, riesgo de flebitis, infección, embolia; requiere personal', 'Urgencias, antibióticos graves, quimioterapia'],
          ['Intramuscular', 'Rápida en soluciones acuosas; depósito en suspensiones oleosas', 'Dolorosa, hematoma en anticoagulados, volumen limitado', 'Penicilina benzatínica, vacunas, ceftriaxona'],
          ['Subcutánea', 'Lenta y sostenida; autoadministrable', 'Volumen pequeño, irritación local', 'Insulina, enoxaparina, adrenalina en anafilaxia leve'],
          ['Intradérmica', 'Reacciones locales para diagnóstico', 'Volumen mínimo (0.1 mL)', 'PPD, BCG, pruebas de alergia'],
          ['Inhalada', 'Acción directa en el pulmón con pocos efectos sistémicos; muy rápida', 'Requiere técnica correcta', 'Salbutamol, budesonida, anestésicos'],
          ['Tópica y transdérmica', 'Efecto local (tópica) o liberación sostenida por días (parche)', 'Irritación; lenta', 'Fentanilo, nicotina, nitroglicerina en parche'],
          ['Intratecal y epidural', 'Llega al SNC saltando la barrera hematoencefálica', 'Invasiva', 'Anestesia raquídea, quimioterapia intratecal'],
          ['Intraósea', 'Acceso rápido en paro o choque cuando no hay vena', 'Temporal', 'Reanimación pediátrica y de adultos']
        ] } },
        { ul: [
          'Volumen máximo IM: unos 2 mL en deltoides y hasta 5 mL en glúteo o vasto lateral. En lactantes se usa el **vasto lateral**.',
          'La vía IM es de elección para la **adrenalina en anafilaxia** (cara anterolateral del muslo).',
          'La penicilina benzatínica es una suspensión que se libera lento: una sola inyección cubre 2 a 4 semanas (sífilis, faringitis, fiebre reumática).'
        ] },
        { mnemo: 'Las vías que evitan el primer paso hepático: **sublingual, IV, IM, SC, inhalada, transdérmica**. La rectal lo evita solo en parte, porque la mitad inferior del recto drena a la cava y la superior a la porta.' }
      ] },
    { id: 'formas', titulo: 'Formas farmacéuticas',
      esencial: 'Es la presentación física del medicamento. Define cómo se libera el fármaco: las de liberación prolongada y las de capa entérica no se parten ni se trituran.',
      bloques: [
        { tabla: { cab: ['Estado', 'Forma', 'Características'], filas: [
          ['Sólido', 'Tableta (comprimido)', 'Polvo compactado; algunas ranuradas para partirse'],
          ['Sólido', 'Gragea', 'Tableta con capa de azúcar: tapa el sabor'],
          ['Sólido', 'Tableta con capa entérica', 'Se disuelve en el intestino: protege del ácido gástrico o protege al estómago (AAS, omeprazol)'],
          ['Sólido', 'Liberación prolongada (LP, XR, retard)', 'Libera poco a poco: una o dos tomas al día (nifedipino LP, metformina XR)'],
          ['Sólido', 'Cápsula', 'Cubierta de gelatina con polvo o líquido'],
          ['Sólido', 'Polvo para suspensión', 'Se reconstituye con agua (antibióticos pediátricos)'],
          ['Líquido', 'Solución', 'Fármaco disuelto; absorción más rápida que la tableta'],
          ['Líquido', 'Suspensión', 'Partículas sin disolver: hay que agitar antes de usar'],
          ['Líquido', 'Jarabe', 'Solución con mucha azúcar; cuidado en diabetes'],
          ['Líquido', 'Elíxir', 'Solución hidroalcohólica'],
          ['Líquido', 'Emulsión', 'Dos líquidos no miscibles (propofol)'],
          ['Semisólido', 'Pomada, crema, gel, pasta', 'Uso cutáneo: pomada más grasa y oclusiva; gel sin grasa'],
          ['Semisólido', 'Supositorio y óvulo', 'Rectal y vaginal; se funden a temperatura corporal'],
          ['Gaseoso', 'Aerosol, inhalador de dosis medida, polvo seco', 'Vía inhalada; el inhalador de dosis medida se usa con espaciador'],
          ['Otros', 'Parche transdérmico, implante, inyectable', 'Liberación sostenida o parenteral']
        ] } },
        { ojo: 'No partas ni tritures tabletas de **liberación prolongada** (liberas toda la dosis de golpe) ni de **capa entérica** (el ácido las destruye o irritan el estómago). Por sonda nasogástrica se prefieren soluciones.' }
      ] },
    { id: 'eleccion', titulo: 'Cómo elegir la vía y la presentación',
      esencial: 'Se elige según la urgencia, el estado del paciente, las propiedades del fármaco y el efecto buscado (local o sistémico). La regla: la vía más sencilla que logre el efecto.',
      bloques: [
        { flujo: [
          { e: 'Pregunta 1', t: '¿Es una urgencia?', d: 'Sí: IV (o IM o intraósea si no hay vena).' },
          { e: 'Pregunta 2', t: '¿Puede tragar y absorber?', d: 'Inconsciente, con vómito o íleo: parenteral o rectal.' },
          { e: 'Pregunta 3', t: '¿El fármaco sobrevive al estómago e hígado?', d: 'Insulina y heparina se destruyen: SC o IV. Nitroglicerina: sublingual.' },
          { e: 'Pregunta 4', t: '¿Efecto local o sistémico?', d: 'Local: inhalada, tópica, oftálmica. Sistémico: oral si se puede.' }
        ] },
        { ul: [
          '**Adherencia**: menos tomas al día (liberación prolongada, combinaciones fijas) mejoran el apego.',
          '**Edad**: en niños, suspensiones dosificadas por kg; en adultos mayores, evitar tabletas grandes si hay disfagia.',
          '**Costo y disponibilidad**: el cuadro básico del sector salud define qué hay en el primer nivel.',
          '**Vía inhalada** en asma: actúa donde se necesita con dosis mucho menores que la oral.'
        ] }
      ] },
    { id: 'genericos', titulo: 'Innovador, genérico y biocomparable',
      esencial: 'El genérico tiene el mismo fármaco, dosis, forma y vía que el innovador y demostró ser bioequivalente (NOM-177-SSA1-2013). En biotecnológicos se habla de biocomparables.',
      bloques: [
        { tabla: { cab: ['Tipo', 'Qué es', 'Requisito'], filas: [
          ['Innovador (de referencia)', 'El primero en el mercado, con patente', 'Estudios clínicos completos'],
          ['Genérico', 'Misma sustancia, concentración, forma farmacéutica y vía', 'Pruebas de intercambiabilidad (bioequivalencia o perfil de disolución)'],
          ['Biotecnológico biocomparable', 'Copia de una proteína o anticuerpo (insulina, eritropoyetina, adalimumab)', 'Estudios de comparabilidad; no es idéntico'],
          ['Similar o "de patente vencida" sin pruebas', 'Copias que no demostraron intercambiabilidad', 'No deben sustituir al de referencia']
        ] } },
        { p: '**Bioequivalencia**: dos productos dan la misma cantidad de fármaco a la sangre a la misma velocidad. Se compara el área bajo la curva (ABC) y la concentración máxima (Cmáx): el intervalo de confianza del cociente debe caer entre 80 y 125%.' }
      ] }
  ],

  tarjetas: [
    { id: 'vi-t1', s: 'conceptos', f: 'Diferencia entre fármaco y medicamento', b: 'Fármaco: la sustancia activa. Medicamento: el fármaco con excipientes en una forma farmacéutica lista para el paciente.' },
    { id: 'vi-t2', s: 'conceptos', f: 'Definición legal de medicamento en México', b: 'Sustancia natural o sintética con efecto terapéutico, preventivo o rehabilitatorio, presentada en forma farmacéutica (LGS art. 221).' },
    { id: 'vi-t3', s: 'conceptos', f: '¿Qué dijo Paracelso sobre los venenos?', b: 'Todo es veneno; solo la dosis hace que algo no lo sea.' },
    { id: 'vi-t4', s: 'conceptos', f: '¿Qué es un profármaco? Da 3 ejemplos', b: ['Fármaco inactivo que el cuerpo activa', 'Enalapril → enalaprilato', 'Codeína → morfina', 'Clopidogrel → metabolito activo'] },
    { id: 'vi-t5', s: 'conceptos', f: 'Los 3 nombres de un fármaco', b: ['Químico: su estructura', 'Genérico o DCI: único en el mundo', 'Comercial: la marca del laboratorio'] },
    { id: 'vi-t6', s: 'conceptos', f: 'Diferencia entre dosis y posología', b: 'Dosis: cantidad por toma. Posología: cuánto, cada cuánto y por cuánto tiempo.' },
    { id: 'vi-t7', s: 'conceptos', f: '¿Qué es la DL50?', b: 'La dosis que mata al 50% de los animales de experimentación.' },
    { id: 'vi-t8', s: 'conceptos', f: 'Dosis de carga contra dosis de mantenimiento', b: 'Carga: dosis inicial alta para llegar rápido al nivel. Mantenimiento: repone lo que se elimina para sostener el nivel.' },
    { id: 'vi-t9', s: 'venta', f: '¿Cuántas fracciones de venta de medicamentos hay en la LGS y qué artículo es?', b: '6 fracciones, artículo 226 de la Ley General de Salud.' },
    { id: 'vi-t10', s: 'venta', f: 'Fracción I de venta de medicamentos', b: 'Estupefacientes (morfina, fentanilo): receta especial con código de barras, se retiene.' },
    { id: 'vi-t11', s: 'venta', f: '¿Cómo se venden los antibióticos en México desde 2010?', b: 'Solo con receta, que la farmacia sella y retiene.' },
    { id: 'vi-t12', s: 'venta', f: 'Fracciones V y VI', b: ['V: sin receta, solo en farmacia', 'VI: sin receta, en cualquier establecimiento'] },
    { id: 'vi-t13', s: 'vias', f: 'Única vía con biodisponibilidad del 100%', b: 'Intravenosa.' },
    { id: 'vi-t14', s: 'vias', f: 'Vías que evitan el primer paso hepático', b: ['Sublingual', 'Intravenosa, intramuscular, subcutánea', 'Inhalada', 'Transdérmica', 'Rectal: solo en parte'] },
    { id: 'vi-t15', s: 'vias', f: '¿Por qué la vía rectal evita solo en parte el primer paso?', b: 'El recto inferior drena a la vena cava; el superior, a la porta.' },
    { id: 'vi-t16', s: 'vias', f: 'Músculo para inyección IM en lactantes', b: 'Vasto lateral del muslo.' },
    { id: 'vi-t17', s: 'vias', f: 'Vía y sitio de la adrenalina en anafilaxia', b: 'Intramuscular en la cara anterolateral del muslo.' },
    { id: 'vi-t18', s: 'vias', f: 'Ejemplos de vía intradérmica', b: 'PPD (tuberculina), BCG y pruebas de alergia. Volumen de 0.1 mL.' },
    { id: 'vi-t19', s: 'vias', f: 'Vía de rescate si no hay acceso venoso en un paro', b: 'Intraósea.' },
    { id: 'vi-t20', s: 'vias', f: '¿Por qué la penicilina benzatínica dura semanas?', b: 'Es una suspensión IM de depósito que libera el fármaco lentamente (2 a 4 semanas).' },
    { id: 'vi-t21', s: 'formas', f: '¿Para qué sirve la capa entérica? Ejemplos', b: 'Se disuelve en el intestino: protege al fármaco del ácido o al estómago del fármaco. Omeprazol, ácido acetilsalicílico.' },
    { id: 'vi-t22', s: 'formas', f: 'Tabletas que no se deben partir ni triturar', b: 'Las de liberación prolongada y las de capa entérica.' },
    { id: 'vi-t23', s: 'formas', f: 'Diferencia entre solución y suspensión', b: 'Solución: fármaco disuelto. Suspensión: partículas sin disolver; hay que agitar.' },
    { id: 'vi-t24', s: 'formas', f: '¿Qué es una gragea?', b: 'Tableta recubierta de azúcar para tapar el sabor.' },
    { id: 'vi-t25', s: 'eleccion', f: '¿Por qué la insulina y la heparina no se dan por vía oral?', b: 'Son proteínas o polisacáridos grandes que se destruyen y no se absorben en el tubo digestivo.' },
    { id: 'vi-t26', s: 'eleccion', f: 'Ventaja de la vía inhalada en asma', b: 'Actúa directo en el bronquio con dosis mucho menores y menos efectos sistémicos.' },
    { id: 'vi-t27', s: 'genericos', f: '¿Qué debe demostrar un genérico en México?', b: 'Intercambiabilidad (bioequivalencia o perfil de disolución) según la NOM-177-SSA1-2013.' },
    { id: 'vi-t28', s: 'genericos', f: 'Criterio de bioequivalencia', b: 'El intervalo de confianza del cociente de ABC y Cmáx entre genérico e innovador debe estar entre 80 y 125%.' },
    { id: 'vi-t29', s: 'genericos', f: '¿Cómo se llama la copia de un biotecnológico?', b: 'Biocomparable.' }
  ],

  quiz: [
    { id: 'vi-q1', q: '¿Cuál de estas vías tiene biodisponibilidad del 100% por definición?', o: ['Intramuscular', 'Intravenosa', 'Sublingual', 'Subcutánea'], r: 1, exp: 'Por vía IV todo el fármaco llega a la circulación. Las demás pierden algo en la absorción o en el primer paso.' },
    { id: 'vi-q2', q: 'La nitroglicerina se da por vía sublingual porque:', o: ['Es muy hidrosoluble', 'Tiene un primer paso hepático casi total', 'Se destruye con la saliva', 'Es irritante gástrica'], r: 1, exp: 'Por vía oral el hígado la inactiva casi por completo. La vía sublingual llega a la cava sin pasar por el hígado y actúa en 1 a 3 minutos.' },
    { id: 'vi-q3', q: '¿Qué fracción de venta corresponde a la morfina?', o: ['I', 'II', 'IV', 'VI'], r: 0, exp: 'Los estupefacientes son fracción I: receta especial con código de barras, que se retiene.' },
    { id: 'vi-q4', q: 'Un paciente con sonda nasogástrica toma nifedipino de liberación prolongada. ¿Qué es lo correcto?', o: ['Triturarlo y darlo por la sonda', 'Cambiar a una presentación que pueda darse por sonda o a otro fármaco', 'Disolverlo en agua caliente', 'Darlo sublingual'], r: 1, exp: 'Triturar una tableta de liberación prolongada libera toda la dosis de golpe (hipotensión grave). Hay que cambiar de presentación.' },
    { id: 'vi-q5', q: '¿Qué músculo se prefiere para una inyección IM en un lactante?', o: ['Deltoides', 'Glúteo mayor', 'Vasto lateral', 'Tríceps'], r: 2, exp: 'En lactantes el vasto lateral es el músculo más desarrollado y lejos de nervios grandes.' },
    { id: 'vi-q6', q: '¿Cuál es la vía de la prueba de tuberculina (PPD)?', o: ['Subcutánea', 'Intradérmica', 'Intramuscular', 'Tópica'], r: 1, exp: 'El PPD y la BCG son intradérmicos: 0.1 mL que forman una pápula.' },
    { id: 'vi-q7', q: 'Un genérico se considera intercambiable cuando:', o: ['Cuesta menos que el innovador', 'Tiene el mismo color y forma', 'Demostró bioequivalencia con el de referencia', 'Lo fabrica un laboratorio mexicano'], r: 2, exp: 'La NOM-177-SSA1-2013 exige pruebas de intercambiabilidad: misma cantidad y velocidad de llegada a la sangre (ABC y Cmáx entre 80 y 125%).' },
    { id: 'vi-q8', q: '¿Qué presentación hay que agitar antes de usar?', o: ['Solución', 'Jarabe', 'Suspensión', 'Elíxir'], r: 2, exp: 'En la suspensión las partículas no están disueltas y se van al fondo; sin agitar, la dosis es irregular.' },
    { id: 'vi-q9', q: 'Desde 2010, los antibióticos en México:', o: ['Son de venta libre', 'Requieren receta que la farmacia retiene', 'Solo se venden en hospitales', 'Requieren receta especial con código de barras'], r: 1, exp: 'El acuerdo de 2010 obliga a presentar receta; la farmacia la sella y la retiene. Busca frenar la resistencia bacteriana.' },
    { id: 'vi-q10', q: '¿Cuál de estos es un profármaco?', o: ['Lisinopril', 'Captopril', 'Enalapril', 'Morfina'], r: 2, exp: 'El enalapril se convierte en enalaprilato en el hígado. Captopril y lisinopril se dan en forma activa.' }
  ],

  casosBanco: ['fc2'],
  casos: [
    { id: 'vi-c1', caso: 'Mujer de 34 años llega a urgencias con urticaria generalizada, sibilancias y PA de 80/50 mmHg 10 minutos después de comer camarón.',
      q: '¿Cuál es la vía de administración correcta de la adrenalina como primera medida?', o: ['Subcutánea en el brazo', 'Intramuscular en la cara anterolateral del muslo', 'Intravenosa en bolo de 1 mg', 'Inhalada'], r: 1,
      exp: 'En la anafilaxia la adrenalina se da IM (0.01 mg/kg, máximo 0.5 mg en adulto) en el vasto lateral: se absorbe más rápido y de forma más predecible que la subcutánea. El bolo IV de 1 mg es la dosis del paro cardiaco y puede causar arritmias si hay pulso.',
      perla: 'Se puede repetir cada 5 a 15 minutos si no hay respuesta.', ref: 'GPC Diagnóstico y tratamiento de la anafilaxia (CENETEC)' },
    { id: 'vi-c2', caso: 'Niño de 3 años con crisis convulsiva generalizada de 6 minutos en su casa. No hay acceso venoso; los paramédicos llevan diazepam.',
      q: '¿Qué vía es la más adecuada para darlo de inmediato?', o: ['Oral', 'Rectal', 'Intramuscular', 'Sublingual'], r: 1,
      exp: 'Sin vena, el diazepam rectal se absorbe rápido y es fácil de aplicar. La vía oral está contraindicada en un paciente que convulsiona. El diazepam IM se absorbe de forma errática (otra opción es midazolam IM o intranasal).',
      perla: 'Si la crisis dura más de 5 minutos se trata como estado epiléptico.', ref: 'Goodman & Gilman, cap. 2' },
    { id: 'vi-c3', caso: 'Paciente de 70 años con disfagia por EVC, alimentado por sonda nasogástrica. Toma ácido acetilsalicílico con capa entérica y metformina de liberación prolongada.',
      q: '¿Qué indicación es correcta?', o: ['Triturar ambos y pasarlos por la sonda', 'Cambiar a presentaciones de liberación inmediata o líquidas aptas para sonda', 'Suspender ambos fármacos', 'Darlos por vía rectal'], r: 1,
      exp: 'Las tabletas con capa entérica y de liberación prolongada pierden su diseño al triturarse: la entérica irrita y se inactiva, y la prolongada libera todo de golpe. Se cambian por formas que sí pueden darse por sonda.',
      perla: 'Antes de triturar cualquier tableta, revisa si dice LP, XR, retard o entérica.', ref: 'Farmacopea de los Estados Unidos Mexicanos' },
    { id: 'vi-c4', caso: 'Hombre de 25 años con sífilis primaria. No es alérgico a la penicilina y vive lejos de la unidad de salud.',
      q: '¿Qué presentación permite tratarlo con una sola aplicación?', o: ['Amoxicilina oral por 14 días', 'Penicilina G benzatínica IM', 'Penicilina G sódica cristalina IV', 'Doxiciclina oral'], r: 1,
      exp: 'La penicilina benzatínica es una suspensión de depósito IM: libera el fármaco durante semanas. 2.4 millones de UI en dosis única curan la sífilis primaria.',
      perla: 'La penicilina sódica cristalina IV dura minutos a horas: se usa en neurosífilis cada 4 horas.', ref: 'GPC Sífilis (CENETEC)' },
    { id: 'vi-c5', caso: 'Un paciente lleva su receta a la farmacia. El médico escribió solo "Tafil 0.5 mg cada 8 horas".',
      q: '¿Qué falta en la receta según la regulación mexicana?', o: ['Nada, la marca basta', 'La denominación genérica (alprazolam) y, por ser psicotrópico, cumplir los requisitos de su fracción', 'El precio del medicamento', 'El código de barras del laboratorio'], r: 1,
      exp: 'La receta debe llevar la denominación genérica y, si se quiere, la marca. El alprazolam es psicotrópico, así que además requiere receta que la farmacia retiene según su fracción de venta.',
      perla: 'En el ENARM siempre se usan nombres genéricos.', ref: 'Reglamento de Insumos para la Salud; LGS art. 226' }
  ]
};
