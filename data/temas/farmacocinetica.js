/* Tema: Farmacocinética.
   Fuentes: Goodman & Gilman, 14.ª ed., cap. 2; Katzung, 16.ª ed., cap. 3 y 4; Rang y Dale, cap. 9 y 10. */
window.TEMAS = window.TEMAS || {};
window.TEMAS.farmacocinetica = {
  id: 'farmacocinetica', modulo: 'm1', nombre: 'Farmacocinética', color: '#3b5bdb',
  intro: 'Lo que el cuerpo le hace al fármaco: cómo entra, a dónde va, cómo se transforma y cómo sale. Con esto entenderás por qué unos fármacos se dan cada 8 horas y otros una vez al día, y cuándo hay que ajustar la dosis.',
  mapa: { centro: 'Farmacocinética: ADME', sub: 'Lo que el cuerpo le hace al fármaco', ramas: [
    { t: 'Absorción', s: 'del sitio a la sangre', c: '#3b5bdb', hijos: ['**Biodisponibilidad (F)**: fracción que llega', '**Primer paso** hepático', 'Solo pasa la forma **no ionizada**'] },
    { t: 'Distribución', s: 'de la sangre a los tejidos', c: '#0c8599', hijos: ['**Volumen de distribución (Vd)**', '**Unión a albúmina**: solo el libre actúa', 'Barreras: hematoencefálica y placenta'] },
    { t: 'Metabolismo', s: 'sobre todo en el hígado', c: '#e67700', hijos: ['**Fase I**: CYP450 (oxidación)', '**Fase II**: conjugación', 'Profármacos se activan aquí'] },
    { t: 'Excreción', s: 'sobre todo por riñón', c: '#e03131', hijos: ['Filtración, secreción, reabsorción', '**Depuración (Cl)**', 'Ajustar dosis en ERC'] },
    { t: 'Números clave', s: 'para el examen', c: '#7048e8', hijos: ['**t½** = 0.693 × Vd ÷ Cl', 'Estado estable en **4–5 t½**', '**Carga** = Vd × Cp ÷ F', '**Orden cero**: fenitoína, etanol, AAS'] }
  ] },
  fuentes: [
    'Goodman & Gilman, Las bases farmacológicas de la terapéutica, 14.ª ed., cap. 2',
    'Katzung, Farmacología básica y clínica, 16.ª ed., cap. 3 y 4',
    'Rang y Dale, Farmacología, 9.ª ed.'
  ],
  secciones: [
    { id: 'adme', titulo: 'El viaje del fármaco: ADME',
      esencial: 'Farmacocinética = lo que el cuerpo le hace al fármaco, en cuatro etapas: Absorción, Distribución, Metabolismo y Excreción (ADME). Farmacodinamia = lo que el fármaco le hace al cuerpo.',
      bloques: [
        { fig: 'adme', pie: 'El fármaco entra (A), viaja en el plasma libre o unido a proteínas, se reparte a los tejidos (D), se transforma en el hígado (M) y sale por riñón o bilis (E). Por vía oral pasa antes por el hígado: efecto de primer paso.' },
        { p: 'Para que un fármaco funcione tiene que llegar a su sitio de acción en una concentración suficiente y durante el tiempo necesario. Eso depende de las cuatro etapas. Cuando algo altera una de ellas (un hígado enfermo, un riñón que no filtra, otro fármaco que compite) cambia la concentración y con ella el efecto.' },
        { fig: 'curva', pie: 'Curva de concentración contra tiempo después de una dosis oral. Entre la concentración mínima eficaz y la mínima tóxica está la ventana terapéutica.' },
        { tabla: { cab: ['Parámetro', 'Qué te dice'], filas: [
          ['Cmáx', 'La concentración más alta que se alcanza'],
          ['Tmáx', 'Cuándo se alcanza: mide la velocidad de absorción'],
          ['Área bajo la curva (ABC)', 'La exposición total al fármaco: mide la cantidad absorbida'],
          ['Inicio de acción', 'Cuando la curva cruza la concentración mínima eficaz'],
          ['Duración de acción', 'El tiempo que la curva se queda por encima de la mínima eficaz'],
          ['Ventana terapéutica', 'El margen entre la concentración mínima eficaz y la mínima tóxica']
        ] } }
      ] },
    { id: 'absorcion', titulo: 'Absorción y biodisponibilidad',
      esencial: 'Biodisponibilidad (F) es la fracción de la dosis que llega sin cambios a la circulación. IV = 100%. Por vía oral se pierde por mala absorción y por el primer paso hepático.',
      bloques: [
        { p: 'Casi todos los fármacos cruzan las membranas por **difusión pasiva**: van de donde hay más a donde hay menos, y solo pasa la forma **liposoluble y no ionizada**. Otros usan transportadores (levodopa, hierro) o son expulsados por la **glicoproteína P**, una bomba del intestino, el riñón y la barrera hematoencefálica.' },
        { tabla: { cab: ['Tipo de fármaco', 'Se absorbe mejor en', 'Para eliminarlo más rápido (atrapamiento iónico)'], filas: [
          ['Ácido débil (AAS, fenobarbital, metotrexato)', 'Medio ácido (estómago), donde no se ioniza', 'Alcalinizar la orina con bicarbonato'],
          ['Base débil (anfetaminas, antidepresivos tricíclicos)', 'Medio alcalino (intestino)', 'Acidificar la orina (ya casi no se usa)']
        ] } },
        { mnemo: '"Lo igual se absorbe, lo opuesto se atrapa": un ácido en medio ácido no se ioniza y cruza; un ácido en orina alcalina se ioniza y se queda atrapado en la orina. Por eso el **bicarbonato** se usa en la intoxicación por salicilatos y fenobarbital.' },
        { p: '**Efecto de primer paso:** lo que se absorbe en el intestino va por la vena porta al hígado antes de llegar a la circulación general. Si el hígado lo metaboliza mucho, la biodisponibilidad oral es baja y la dosis oral es mucho mayor que la IV.' },
        { tabla: { cab: ['Fármacos con primer paso alto', 'Consecuencia'], filas: [
          ['Nitroglicerina', 'Se da sublingual, en parche o IV'],
          ['Propranolol', 'La dosis oral es mucho mayor que la IV'],
          ['Morfina', 'Dosis oral unas 3 veces la parenteral'],
          ['Lidocaína', 'No sirve por vía oral como antiarrítmico'],
          ['Verapamilo', 'Biodisponibilidad oral de 20 a 35%']
        ] } },
        { ul: [
          'Factores que modifican la absorción oral: comida, pH gástrico (los IBP bajan la absorción de ketoconazol e itraconazol), motilidad, quelación (tetraciclinas y quinolonas con calcio, hierro, magnesio o aluminio) e insuficiencia cardiaca con edema intestinal.',
          'Biodisponibilidad absoluta: ABC oral ÷ ABC IV × 100.'
        ] }
      ] },
    { id: 'distribucion', titulo: 'Distribución: volumen de distribución y unión a proteínas',
      esencial: 'El volumen de distribución (Vd = dosis ÷ concentración plasmática) dice si el fármaco se queda en la sangre (Vd bajo) o se esconde en los tejidos (Vd alto). Solo la fracción libre, no unida a proteínas, actúa y se elimina.',
      bloques: [
        { tabla: { cab: ['Vd en un adulto de 70 kg', 'Dónde está el fármaco', 'Ejemplos'], filas: [
          ['Bajo: 3 a 5 L', 'En el plasma: moléculas grandes o muy unidas a albúmina', 'Heparina, warfarina'],
          ['Medio: unos 14 L', 'En el líquido extracelular: hidrosolubles', 'Aminoglucósidos'],
          ['Unos 40 L', 'En toda el agua corporal', 'Etanol'],
          ['Alto: cientos o miles de litros', 'Acumulado en tejidos (grasa, músculo, hueso)', 'Digoxina (unos 500 L), amiodarona, cloroquina, antidepresivos tricíclicos']
        ] } },
        { ojo: 'La **hemodiálisis** solo sirve para fármacos con Vd bajo, poco unidos a proteínas e hidrosolubles: litio, metanol, etilenglicol, salicilatos, teofilina. No sirve para digoxina ni tricíclicos (Vd enorme).' },
        { p: '**Unión a proteínas:** los fármacos ácidos se unen a la **albúmina** (warfarina, fenitoína, AINE, sulfonamidas, valproato); los básicos a la **α1-glicoproteína ácida** (lidocaína, propranolol). Solo la fracción libre actúa, se metaboliza y se filtra.' },
        { ul: [
          '**Hipoalbuminemia** (cirrosis, síndrome nefrótico, desnutrición): sube la fracción libre. Con fenitoína, un nivel total "normal" puede ser tóxico; se corrige por albúmina.',
          '**Desplazamiento:** dos fármacos compiten por la albúmina. Importa en neonatos: las **sulfonamidas** y la **ceftriaxona** desplazan la bilirrubina y causan **kernícterus**.',
          '**Barrera hematoencefálica:** pasan los liposolubles. Con meninges inflamadas pasan más antibióticos (penicilina, ceftriaxona).',
          '**Placenta:** pasan casi todos los liposolubles de menos de 500 Da. No pasan bien la heparina ni la insulina (moléculas grandes).',
          '**Redistribución:** el tiopental y el propofol despiertan rápido porque pasan del cerebro al músculo y la grasa, no porque se eliminen.'
        ] }
      ] },
    { id: 'metabolismo', titulo: 'Metabolismo: fase I y fase II',
      esencial: 'El hígado vuelve hidrosolubles a los fármacos para poder eliminarlos. Fase I (CYP450: oxidación, reducción, hidrólisis) y fase II (conjugación: glucuronidación, acetilación, sulfatación).',
      bloques: [
        { fig: 'fases', pie: 'Del fármaco liposoluble al metabolito hidrosoluble que se elimina.' },
        { tabla: { cab: ['', 'Fase I', 'Fase II'], filas: [
          ['Reacciones', 'Oxidación (CYP450), reducción, hidrólisis', 'Glucuronidación, acetilación, sulfatación, metilación, conjugación con glutatión'],
          ['Resultado', 'Expone o agrega un grupo polar; puede activar o volver tóxico', 'Producto grande, polar e inactivo casi siempre'],
          ['En el adulto mayor', 'Disminuye', 'Se conserva'],
          ['En el recién nacido', 'Inmadura', 'Glucuronidación inmadura (síndrome gris por cloranfenicol)']
        ] } },
        { mnemo: 'Benzodiacepinas en adultos mayores y en cirrosis: las **LOT** (**L**orazepam, **O**xazepam, **T**emazepam) solo usan fase II y no dejan metabolitos activos. Diazepam y clordiazepóxido se acumulan.' },
        { tabla: { cab: ['Profármaco', 'Se convierte en'], filas: [
          ['Enalapril y casi todos los IECA', 'Enalaprilato (forma activa)'],
          ['Codeína y tramadol', 'Morfina y O-desmetiltramadol, por CYP2D6'],
          ['Clopidogrel', 'Metabolito activo, por CYP2C19'],
          ['Levodopa', 'Dopamina'],
          ['Prednisona', 'Prednisolona'],
          ['Azatioprina', '6-mercaptopurina'],
          ['Valaciclovir', 'Aciclovir'],
          ['Ciclofosfamida', 'Mostaza fosforamida y acroleína (cistitis hemorrágica)']
        ] } },
        { ojo: 'Metabolito tóxico clásico: el paracetamol se oxida por CYP2E1 a **NAPQI**, que normalmente se neutraliza con glutatión. En sobredosis (o con alcoholismo y ayuno) se agota el glutatión y hay necrosis hepática. Antídoto: **N-acetilcisteína**, que repone glutatión.' },
        { p: 'La **acetilación** (enzima NAT2) varía por genética. Los **acetiladores lentos** acumulan isoniazida (neuropatía periférica, hepatotoxicidad), hidralazina y procainamida (lupus inducido) y sulfonamidas.' }
      ] },
    { id: 'excrecion', titulo: 'Excreción y depuración',
      esencial: 'El riñón elimina por filtración (solo fármaco libre), secreción tubular activa y reabsorción. La depuración (Cl) es el volumen de plasma que se limpia de fármaco por unidad de tiempo.',
      bloques: [
        { flujo: [
          { e: 'Glomérulo', t: 'Filtración', d: 'Solo el fármaco libre y pequeño. Depende de la TFG.', c: '#3b5bdb' },
          { e: 'Túbulo proximal', t: 'Secreción activa', d: 'Transportadores de ácidos y bases. El probenecid bloquea la de la penicilina.', c: '#0c8599' },
          { e: 'Túbulo distal', t: 'Reabsorción', d: 'Los liposolubles y no ionizados regresan a la sangre. Depende del pH urinario.', c: '#e67700' }
        ] },
        { p: '**Depuración:** Cl = velocidad de eliminación ÷ concentración plasmática. Se suma la de todos los órganos (renal + hepática + otras). Si baja la depuración, el fármaco se acumula.' },
        { p: 'Función renal: se estima con la TFG (CKD-EPI) o con la depuración de creatinina de **Cockcroft-Gault**: (140 − edad) × peso ÷ (72 × creatinina), × 0.85 en mujeres. Con ella se ajustan las dosis.' },
        { tabla: { cab: ['Fármacos que se ajustan en ERC', 'Qué cuidar'], filas: [
          ['Aminoglucósidos y vancomicina', 'Nefro y ototoxicidad; ajustar por niveles'],
          ['Metformina', 'Acidosis láctica: no iniciar con TFG menor de 45 y suspender con menos de 30'],
          ['Litio', 'Índice estrecho; eliminación 100% renal'],
          ['Digoxina', 'Toxicidad con hipopotasemia'],
          ['Enoxaparina', 'Reducir dosis con depuración menor de 30 mL/min'],
          ['Gabapentina y pregabalina', 'Sedación y mareo'],
          ['Penicilinas y cefalosporinas (casi todas)', 'Neurotoxicidad y convulsiones a dosis altas']
        ] } },
        { ul: [
          'No requieren ajuste renal (se eliminan por bilis o hígado): **ceftriaxona, doxiciclina, clindamicina, linezolid, metronidazol**, la mayoría de las estatinas y el fosinopril.',
          '**Circulación enterohepática:** el fármaco se conjuga, sale por la bilis, las bacterias intestinales lo desconjugan y se reabsorbe. Alarga el efecto (anticonceptivos, digitoxina). Los antibióticos que matan la flora pueden cortarla.',
          'Otras vías: pulmón (anestésicos inhalados, etanol), leche materna, sudor y saliva.'
        ] }
      ] },
    { id: 'vidamedia', titulo: 'Vida media, estado estable y órdenes de cinética',
      esencial: 'Vida media (t½) = tiempo para que la concentración baje a la mitad: t½ = 0.693 × Vd ÷ Cl. Con dosis repetidas, el estado estable se alcanza en 4 a 5 vidas medias, sin importar la dosis. Lo mismo tarda en eliminarse casi todo al suspender.',
      bloques: [
        { fig: 'acumulacion', pie: 'Con una dosis cada vida media, el nivel sube y se estabiliza. A las 4 a 5 vidas medias ya está al 94–97% del estado estable.' },
        { tabla: { cab: ['Vidas medias', '% del estado estable alcanzado', '% eliminado al suspender'], filas: [
          ['1', '50%', '50%'], ['2', '75%', '75%'], ['3', '87.5%', '87.5%'], ['4', '93.75%', '93.75%'], ['5', '96.9%', '96.9%']
        ] } },
        { ul: [
          'Subir la dosis sube el **nivel** del estado estable, pero **no** cambia el tiempo para alcanzarlo. Para llegar antes se usa una **dosis de carga**.',
          'La vida media **sube** si aumenta el Vd (obesidad con liposolubles, edema) o si baja la depuración (insuficiencia renal o hepática).',
          'Con t½ larga se da una vez al día (amlodipino 30–50 h, amiodarona semanas); con t½ corta se necesitan infusiones o varias tomas.'
        ] },
        { fig: 'ordenes', pie: 'En orden 1 se elimina siempre la misma fracción (la mitad cada t½). En orden 0 la enzima está saturada y se elimina la misma cantidad por hora.' },
        { tabla: { cab: ['', 'Orden 1 (lineal)', 'Orden 0 (saturable)'], filas: [
          ['Qué se elimina', 'Una fracción constante por unidad de tiempo', 'Una cantidad constante por unidad de tiempo'],
          ['Vida media', 'Constante', 'Variable: crece con la concentración'],
          ['Al subir la dosis', 'El nivel sube en proporción', 'El nivel se dispara de forma desproporcionada'],
          ['Ejemplos', 'La gran mayoría de los fármacos', 'Fenitoína, etanol, ácido acetilsalicílico a dosis altas']
        ] } },
        { mnemo: 'Orden cero = **"PEA"**: **P**henytoin (fenitoína), **E**tanol y **A**spirina a dosis altas. Su enzima se satura y un pequeño aumento de dosis puede intoxicar.' }
      ] },
    { id: 'dosis', titulo: 'Dosis de carga, mantenimiento y monitoreo de niveles',
      esencial: 'Dosis de carga = Vd × concentración deseada ÷ F. Dosis de mantenimiento = Cl × concentración deseada × intervalo ÷ F. Los fármacos de índice terapéutico estrecho se vigilan con niveles séricos.',
      bloques: [
        { tabla: { cab: ['Fórmula', 'Depende de', 'Uso'], filas: [
          ['Carga = Vd × Cp ÷ F', 'Volumen de distribución', 'Llegar rápido a la concentración deseada'],
          ['Mantenimiento = Cl × Cp × τ ÷ F', 'Depuración', 'Reponer lo que se elimina en cada intervalo (τ)'],
          ['Infusión: Css = velocidad de infusión ÷ Cl', 'Depuración', 'Calcular la concentración final de una infusión continua']
        ] } },
        { ojo: 'En insuficiencia renal se ajusta la dosis de **mantenimiento** (depende de la depuración); la de **carga** casi nunca cambia, porque depende del Vd.' },
        { p: 'Fármacos que suelen necesitar dosis de carga: amiodarona, digoxina, fenitoína, vancomicina, lidocaína, aminofilina y antibióticos en sepsis.' },
        { tabla: { cab: ['Fármaco de índice estrecho', 'Rango terapéutico habitual', 'Toxicidad típica'], filas: [
          ['Litio', '0.6–1.2 mEq/L', 'Temblor grueso, ataxia, confusión; diabetes insípida nefrogénica'],
          ['Digoxina', '0.5–0.9 ng/mL en IC (hasta 2 en el rango clásico)', 'Náusea, visión amarilla, arritmias, bloqueo AV'],
          ['Fenitoína', '10–20 µg/mL', 'Nistagmo, ataxia, confusión'],
          ['Ácido valproico', '50–100 µg/mL', 'Hepatotoxicidad, hiperamonemia, temblor'],
          ['Carbamazepina', '4–12 µg/mL', 'Diplopía, ataxia, hiponatremia'],
          ['Teofilina', '5–15 µg/mL', 'Taquicardia, vómito, convulsiones'],
          ['Vancomicina', 'ABC/CMI de 400 a 600 (antes, valle de 15–20 µg/mL)', 'Nefrotoxicidad'],
          ['Aminoglucósidos', 'Valle bajo (gentamicina menor de 1–2 µg/mL)', 'Nefrotoxicidad y ototoxicidad']
        ] } },
        { p: 'Los niveles se toman en **estado estable** (tras 4 a 5 vidas medias) y casi siempre en **valle**, justo antes de la siguiente dosis. La digoxina se mide al menos 6 horas después de la toma, cuando ya se distribuyó.' }
      ] },
    { id: 'poblaciones', titulo: 'Cómo cambia la farmacocinética en cada paciente',
      esencial: 'Recién nacidos, adultos mayores, embarazadas, cirróticos y pacientes con ERC tienen una farmacocinética distinta: cambia el agua corporal, la albúmina, el metabolismo y la depuración.',
      bloques: [
        { tabla: { cab: ['Población', 'Qué cambia', 'Consecuencia práctica'], filas: [
          ['Recién nacido', 'Más agua corporal, menos albúmina, glucuronidación y TFG inmaduras, barrera hematoencefálica permeable', 'Síndrome gris (cloranfenicol), kernícterus (sulfas, ceftriaxona); dosis por kg con intervalos más largos'],
          ['Adulto mayor', 'Menos agua y más grasa, menos albúmina, fase I y TFG disminuidas', 'Liposolubles (diazepam) duran más; hidrosolubles (digoxina, litio) suben; ajustar por depuración; empezar bajo y subir lento'],
          ['Embarazo', 'Más volumen plasmático y TFG (hasta 50%), menos albúmina', 'Algunos niveles bajan (lamotrigina, litio): vigilar'],
          ['Cirrosis', 'Menos metabolismo y albúmina, ascitis (Vd mayor), derivación portosistémica', 'Más biodisponibilidad de fármacos con primer paso; preferir LOT'],
          ['Enfermedad renal crónica', 'Menos depuración renal, uremia que altera la unión a proteínas', 'Ajustar dosis de mantenimiento por depuración'],
          ['Obesidad', 'Más tejido graso', 'Liposolubles: dosis de carga por peso real; hidrosolubles: por peso ideal o ajustado']
        ] } },
        { ojo: 'Regla geriátrica: **"empieza bajo y sube lento"**. La creatinina puede verse normal en un adulto mayor con poca masa muscular aunque su función renal esté baja: calcula la depuración.' }
      ] }
  ],

  tarjetas: [
    { id: 'pk-t1', s: 'adme', f: 'Diferencia entre farmacocinética y farmacodinamia', b: 'Farmacocinética: lo que el cuerpo le hace al fármaco (ADME). Farmacodinamia: lo que el fármaco le hace al cuerpo.' },
    { id: 'pk-t2', s: 'adme', f: '¿Qué significa ADME?', b: ['Absorción', 'Distribución', 'Metabolismo', 'Excreción'] },
    { id: 'pk-t3', s: 'adme', f: '¿Qué mide el área bajo la curva (ABC)?', b: 'La exposición total al fármaco: cuánto llegó a la circulación.' },
    { id: 'pk-t4', s: 'adme', f: '¿Qué es la ventana terapéutica?', b: 'El margen entre la concentración mínima eficaz y la concentración mínima tóxica.' },
    { id: 'pk-t5', s: 'absorcion', f: 'Definición de biodisponibilidad', b: 'Fracción de la dosis que llega sin cambios a la circulación sistémica. IV = 100%. F = ABC oral ÷ ABC IV.' },
    { id: 'pk-t6', s: 'absorcion', f: '¿Qué forma del fármaco cruza las membranas por difusión pasiva?', b: 'La liposoluble y no ionizada.' },
    { id: 'pk-t7', s: 'absorcion', f: '¿Cómo se acelera la eliminación de un ácido débil como el AAS o el fenobarbital?', b: 'Alcalinizando la orina con bicarbonato: el fármaco se ioniza y queda atrapado en la orina.' },
    { id: 'pk-t8', s: 'absorcion', f: '¿Qué es el efecto de primer paso?', b: 'Metabolismo hepático (e intestinal) de un fármaco oral antes de llegar a la circulación general; baja su biodisponibilidad.' },
    { id: 'pk-t9', s: 'absorcion', f: '5 fármacos con primer paso hepático alto', b: ['Nitroglicerina', 'Propranolol', 'Morfina', 'Lidocaína', 'Verapamilo'] },
    { id: 'pk-t10', s: 'absorcion', f: '¿Qué hace la glicoproteína P?', b: 'Bomba que expulsa fármacos del intestino, el riñón y el cerebro hacia afuera. Limita su absorción y su paso al SNC.' },
    { id: 'pk-t11', s: 'absorcion', f: '¿Con qué se quelan tetraciclinas y quinolonas?', b: 'Calcio, hierro, magnesio, aluminio y zinc (lácteos, antiácidos, suplementos).' },
    { id: 'pk-t12', s: 'distribucion', f: 'Fórmula del volumen de distribución', b: 'Vd = dosis ÷ concentración plasmática.' },
    { id: 'pk-t13', s: 'distribucion', f: 'Ejemplos de Vd bajo y Vd muy alto', b: ['Bajo (plasma): heparina, warfarina', 'Muy alto (tejidos): digoxina, amiodarona, cloroquina, tricíclicos'] },
    { id: 'pk-t14', s: 'distribucion', f: '¿Qué fármacos se pueden quitar con hemodiálisis?', b: 'Vd bajo, poco unidos a proteínas e hidrosolubles: litio, metanol, etilenglicol, salicilatos, teofilina.' },
    { id: 'pk-t15', s: 'distribucion', f: '¿A qué proteína se unen los fármacos ácidos y a cuál los básicos?', b: 'Ácidos: albúmina. Básicos: α1-glicoproteína ácida.' },
    { id: 'pk-t16', s: 'distribucion', f: '¿Qué pasa con la fenitoína en hipoalbuminemia?', b: 'Sube la fracción libre: puede haber toxicidad con un nivel total "normal". Se corrige el nivel por albúmina.' },
    { id: 'pk-t17', s: 'distribucion', f: 'Fármacos que causan kernícterus en el neonato', b: 'Sulfonamidas y ceftriaxona: desplazan la bilirrubina de la albúmina.' },
    { id: 'pk-t18', s: 'distribucion', f: '¿Por qué el propofol y el tiopental despiertan rápido?', b: 'Redistribución: pasan del cerebro al músculo y la grasa.' },
    { id: 'pk-t19', s: 'metabolismo', f: 'Reacciones de fase I y de fase II', b: ['Fase I: oxidación (CYP450), reducción, hidrólisis', 'Fase II: glucuronidación, acetilación, sulfatación, metilación, glutatión'] },
    { id: 'pk-t20', s: 'metabolismo', f: 'Benzodiacepinas de elección en adultos mayores y cirrosis', b: 'LOT: lorazepam, oxazepam, temazepam (solo fase II, sin metabolitos activos).' },
    { id: 'pk-t21', s: 'metabolismo', f: '¿Por qué el cloranfenicol causa síndrome del niño gris?', b: 'El recién nacido tiene glucuronidación inmadura y el fármaco se acumula.' },
    { id: 'pk-t22', s: 'metabolismo', f: 'Metabolito tóxico del paracetamol y su antídoto', b: 'NAPQI (por CYP2E1). Antídoto: N-acetilcisteína, que repone glutatión.' },
    { id: 'pk-t23', s: 'metabolismo', f: 'Fármacos afectados en acetiladores lentos', b: ['Isoniazida: neuropatía, hepatotoxicidad', 'Hidralazina y procainamida: lupus inducido', 'Sulfonamidas'] },
    { id: 'pk-t24', s: 'metabolismo', f: 'Profármacos: codeína, clopidogrel, azatioprina, prednisona', b: ['Codeína → morfina (CYP2D6)', 'Clopidogrel → metabolito activo (CYP2C19)', 'Azatioprina → 6-mercaptopurina', 'Prednisona → prednisolona'] },
    { id: 'pk-t25', s: 'excrecion', f: 'Tres procesos de la excreción renal', b: ['Filtración glomerular (solo fármaco libre)', 'Secreción tubular activa', 'Reabsorción tubular (liposolubles)'] },
    { id: 'pk-t26', s: 'excrecion', f: 'Fórmula de Cockcroft-Gault', b: '(140 − edad) × peso ÷ (72 × creatinina sérica); multiplicar por 0.85 en mujeres.' },
    { id: 'pk-t27', s: 'excrecion', f: 'Metformina y función renal', b: 'No iniciar con TFG menor de 45; suspender con TFG menor de 30 (acidosis láctica).' },
    { id: 'pk-t28', s: 'excrecion', f: 'Antibióticos que no necesitan ajuste renal', b: ['Ceftriaxona', 'Doxiciclina', 'Clindamicina', 'Linezolid', 'Metronidazol'] },
    { id: 'pk-t29', s: 'excrecion', f: '¿Para qué se usa el probenecid con la penicilina?', b: 'Bloquea su secreción tubular y prolonga sus niveles.' },
    { id: 'pk-t30', s: 'vidamedia', f: 'Fórmula de la vida media', b: 't½ = 0.693 × Vd ÷ Cl.' },
    { id: 'pk-t31', s: 'vidamedia', f: '¿En cuánto tiempo se alcanza el estado estable?', b: 'En 4 a 5 vidas medias, sin importar la dosis.' },
    { id: 'pk-t32', s: 'vidamedia', f: '% del estado estable en 1, 2, 3, 4 y 5 vidas medias', b: ['1: 50%', '2: 75%', '3: 87.5%', '4: 94%', '5: 97%'] },
    { id: 'pk-t33', s: 'vidamedia', f: 'Fármacos con cinética de orden cero', b: ['Fenitoína', 'Etanol', 'Ácido acetilsalicílico a dosis altas'] },
    { id: 'pk-t34', s: 'vidamedia', f: 'Diferencia entre cinética de orden 1 y orden 0', b: 'Orden 1: se elimina una fracción constante (t½ fija). Orden 0: se elimina una cantidad constante (enzima saturada, t½ variable).' },
    { id: 'pk-t35', s: 'dosis', f: 'Fórmula de la dosis de carga', b: 'Vd × concentración deseada ÷ biodisponibilidad.' },
    { id: 'pk-t36', s: 'dosis', f: 'Fórmula de la dosis de mantenimiento', b: 'Depuración × concentración deseada × intervalo ÷ biodisponibilidad.' },
    { id: 'pk-t37', s: 'dosis', f: 'En insuficiencia renal, ¿qué dosis se ajusta?', b: 'La de mantenimiento (depende de la depuración). La de carga casi no cambia.' },
    { id: 'pk-t38', s: 'dosis', f: 'Rango terapéutico del litio', b: '0.6–1.2 mEq/L. Más de 1.5 se considera tóxico.' },
    { id: 'pk-t39', s: 'dosis', f: 'Rango terapéutico de la fenitoína', b: '10–20 µg/mL.' },
    { id: 'pk-t40', s: 'dosis', f: 'Fármacos de índice terapéutico estrecho que se vigilan con niveles', b: ['Litio', 'Digoxina', 'Fenitoína, valproato, carbamazepina', 'Teofilina', 'Vancomicina, aminoglucósidos', 'Ciclosporina, tacrolimus'] },
    { id: 'pk-t41', s: 'poblaciones', f: 'Cambios farmacocinéticos del adulto mayor', b: ['Menos agua y más grasa', 'Menos albúmina', 'Fase I y TFG disminuidas', 'Regla: empieza bajo y sube lento'] },
    { id: 'pk-t42', s: 'poblaciones', f: 'Cambios farmacocinéticos del embarazo', b: 'Más volumen plasmático, TFG hasta 50% mayor y menos albúmina. Bajan niveles de lamotrigina y litio.' }
  ],

  quiz: [
    { id: 'pk-q1', q: 'Un fármaco tiene vida media de 6 horas. ¿Cuándo alcanza el estado estable con dosis repetidas?', o: ['6 horas', '12 horas', '24 a 30 horas', '72 horas'], r: 2, exp: 'Se requieren 4 a 5 vidas medias: 4 × 6 = 24 h y 5 × 6 = 30 h.' },
    { id: 'pk-q2', q: 'Si se duplica la dosis de mantenimiento de un fármaco de orden 1, el tiempo para alcanzar el estado estable:', o: ['Se reduce a la mitad', 'No cambia', 'Se duplica', 'Depende de la vía'], r: 1, exp: 'El tiempo depende solo de la vida media. Subir la dosis cambia el nivel alcanzado, no el tiempo.' },
    { id: 'pk-q3', q: '¿Cuál de estos fármacos NO se elimina bien con hemodiálisis?', o: ['Litio', 'Metanol', 'Digoxina', 'Salicilatos'], r: 2, exp: 'La digoxina tiene un Vd enorme (unos 500 L): casi todo está en los tejidos. Su antídoto es el anticuerpo antidigoxina.' },
    { id: 'pk-q4', q: 'La dosis de carga depende principalmente de:', o: ['La depuración', 'El volumen de distribución', 'La vida media', 'La unión a proteínas'], r: 1, exp: 'Carga = Vd × Cp ÷ F. La de mantenimiento es la que depende de la depuración.' },
    { id: 'pk-q5', q: '¿Cuál benzodiacepina es más segura en un paciente con cirrosis?', o: ['Diazepam', 'Clordiazepóxido', 'Lorazepam', 'Flurazepam'], r: 2, exp: 'Lorazepam, oxazepam y temazepam solo se conjugan (fase II), que se conserva en la cirrosis, y no dejan metabolitos activos.' },
    { id: 'pk-q6', q: 'Un fármaco con cinética de orden cero:', o: ['Elimina una fracción constante por hora', 'Tiene vida media constante', 'Elimina una cantidad constante por hora', 'Nunca se acumula'], r: 2, exp: 'La enzima está saturada: elimina siempre la misma cantidad, por eso pequeños aumentos de dosis disparan el nivel (fenitoína).' },
    { id: 'pk-q7', q: '¿Qué medida acelera la eliminación renal del ácido acetilsalicílico en una intoxicación?', o: ['Acidificar la orina', 'Alcalinizar la orina con bicarbonato', 'Dar furosemida', 'Dar probenecid'], r: 1, exp: 'El AAS es un ácido débil: en orina alcalina se ioniza y no se reabsorbe (atrapamiento iónico).' },
    { id: 'pk-q8', q: '¿Qué fármaco desplaza la bilirrubina de la albúmina y está contraindicado en neonatos?', o: ['Ampicilina', 'Gentamicina', 'Trimetoprim con sulfametoxazol', 'Cefotaxima'], r: 2, exp: 'Las sulfonamidas desplazan la bilirrubina y causan kernícterus. En neonatos también se evita la ceftriaxona; se prefiere cefotaxima.' },
    { id: 'pk-q9', q: 'El metabolito tóxico del paracetamol es:', o: ['Ácido salicílico', 'NAPQI', 'Acetaldehído', 'Ácido fórmico'], r: 1, exp: 'El NAPQI se forma por CYP2E1 y se neutraliza con glutatión. En sobredosis se agota y daña el hígado.' },
    { id: 'pk-q10', q: '¿Cuál fármaco NO requiere ajuste de dosis en insuficiencia renal?', o: ['Vancomicina', 'Ceftriaxona', 'Gentamicina', 'Enoxaparina'], r: 1, exp: 'La ceftriaxona tiene eliminación doble, biliar y renal, y no se ajusta. Las otras tres se acumulan en ERC.' },
    { id: 'pk-q11', q: 'La fórmula de la vida media es:', o: ['Vd ÷ Cl', '0.693 × Vd ÷ Cl', 'Cl × Cp', 'Dosis ÷ Cp'], r: 1, exp: 't½ = 0.693 × Vd ÷ Cl. Sube si aumenta el Vd o si baja la depuración.' },
    { id: 'pk-q12', q: 'Un paciente con cirrosis y derivación portosistémica toma propranolol. ¿Qué esperas?', o: ['Menor biodisponibilidad', 'Mayor biodisponibilidad oral y más efecto', 'Sin cambios', 'Menor vida media'], r: 1, exp: 'Sin el filtro hepático, el primer paso disminuye: llega más fármaco a la circulación. Hay que bajar la dosis.' }
  ],

  casosBanco: ['fc1', 'fc7', 'fc8'],
  casos: [
    { id: 'pk-c1', caso: 'Hombre de 72 años, 50 kg, creatinina de 1.2 mg/dL. Inicia un fármaco que se elimina 90% por riñón.',
      q: '¿Cuál es su depuración de creatinina aproximada por Cockcroft-Gault y qué implica?', o: ['Unos 90 mL/min; dosis habitual', 'Unos 40 mL/min; ajustar la dosis de mantenimiento', 'Unos 120 mL/min; subir la dosis', 'No se puede calcular sin orina de 24 h'], r: 1,
      exp: '(140 − 72) × 50 ÷ (72 × 1.2) = 3400 ÷ 86.4 ≈ 39 mL/min. Aunque la creatinina "parece normal", su función renal está reducida por la poca masa muscular. Se ajusta la dosis de mantenimiento.',
      perla: 'En adultos mayores delgados la creatinina sérica subestima la falla renal.', ref: 'Goodman & Gilman, cap. 2' },
    { id: 'pk-c2', caso: 'Mujer de 45 años con cirrosis y albúmina de 2.0 g/dL. Toma fenitoína; el nivel total es de 12 µg/mL (rango 10–20), pero tiene nistagmo y ataxia.',
      q: '¿Qué explica el cuadro?', o: ['Nivel subterapéutico', 'Aumento de la fracción libre por hipoalbuminemia', 'Interacción con el omeprazol', 'Cinética de orden 1'], r: 1,
      exp: 'La fenitoína se une 90% a la albúmina. Con hipoalbuminemia sube la fracción libre (la que actúa), aunque el nivel total parezca normal. Se mide la fenitoína libre o se corrige por albúmina.',
      perla: 'Corrección de Sheiner-Tozer: fenitoína medida ÷ (0.2 × albúmina + 0.1).', ref: 'Katzung, cap. 3' },
    { id: 'pk-c3', caso: 'Adolescente de 16 años ingirió 60 tabletas de ácido acetilsalicílico de 500 mg. Tiene tinnitus, taquipnea y acidosis metabólica.',
      q: 'Además del soporte, ¿qué medida aumenta la eliminación renal del fármaco?', o: ['Acidificar la orina con vitamina C', 'Alcalinizar la orina con bicarbonato de sodio', 'Furosemida a dosis altas', 'Carbón activado en dosis múltiples como única medida'], r: 1,
      exp: 'El salicilato es un ácido débil. En orina alcalina (pH 7.5–8) se ioniza y no se reabsorbe: se atrapa en la orina. El bicarbonato también reduce su paso al SNC. Si hay deterioro grave, se hemodializa.',
      perla: 'A dosis altas el AAS sigue cinética de orden cero: el nivel sube de forma desproporcionada.', ref: 'Goodman & Gilman, cap. 2; GPC Intoxicación por salicilatos' },
    { id: 'pk-c4', caso: 'Paciente con fibrilación auricular de respuesta rápida e insuficiencia cardiaca. Se decide digoxina, cuya vida media es de unas 36 horas.',
      q: '¿Por qué se da una dosis de carga?', o: ['Porque la digoxina tiene orden cero', 'Porque sin carga tardaría unos 7 días en llegar al estado estable', 'Porque su Vd es pequeño', 'Para evitar la toxicidad'], r: 1,
      exp: 'Con t½ de 36 h, 4 a 5 vidas medias son 6 a 7.5 días. La dosis de carga (Vd × Cp ÷ F) alcanza el nivel deseado de inmediato.',
      perla: 'La digoxina tiene Vd de unos 500 L: casi toda está en el músculo y no se elimina por hemodiálisis.', ref: 'Katzung, cap. 3 y 13' },
    { id: 'pk-c5', caso: 'Recién nacido de 5 días con sepsis. Se plantea cloranfenicol porque "cubre todo".',
      q: '¿Qué riesgo farmacocinético contraindica esta elección?', o: ['Kernícterus por desplazar bilirrubina', 'Síndrome del niño gris por glucuronidación inmadura', 'Ototoxicidad por acumulación', 'Primer paso hepático alto'], r: 1,
      exp: 'El neonato no conjuga bien el cloranfenicol con ácido glucurónico. Se acumula y causa distensión abdominal, cianosis gris, hipotermia y colapso circulatorio.',
      perla: 'Por otra razón (kernícterus), en neonatos también se evitan sulfas y ceftriaxona.', ref: 'Goodman & Gilman, cap. 2' },
    { id: 'pk-c6', caso: 'Hombre de 30 años con trastorno bipolar estable con litio (nivel previo de 0.9 mEq/L). Inicia hidroclorotiazida por hipertensión. Dos semanas después tiene temblor grueso, ataxia y confusión.',
      q: '¿Cuál es el mecanismo?', o: ['Inducción enzimática', 'La tiazida aumenta la reabsorción proximal de sodio y de litio', 'Desplazamiento de la albúmina', 'Inhibición del CYP3A4'], r: 1,
      exp: 'El litio se elimina 100% por riñón y se maneja como el sodio. La tiazida causa depleción de sodio y el túbulo proximal reabsorbe más sodio y litio: el nivel sube 25 a 40%. Lo mismo pasa con IECA, ARA II y AINE.',
      perla: 'El litio no se metaboliza: sus interacciones son todas renales.', ref: 'Katzung, cap. 29' }
  ]
};
