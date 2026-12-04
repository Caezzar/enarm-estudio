/* Ruta de aprendizaje de Farmacología, de cero a ENARM.
   Base: el temario de Farmacología y Toxicología del usuario (agosto-diciembre 2024), en su mismo orden.
   extra: true = tema agregado porque el ENARM lo pregunta y no venía en ese temario.
   Cada tema con teoría escrita vive en data/temas/<id>.js y se registra en window.TEMAS.
   "casos" apunta a la unidad del banco de casos (data/farmacologia.js) del módulo. "ic" = ícono de figs.js. */
window.RUTA = {
  materia: 'Farmacología',
  modulos: [
    { id: 'm1', nombre: 'Fundamentos', color: '#3b5bdb', ic: 'pastilla', casos: 'fc',
      desc: 'Qué le hace el cuerpo al fármaco y qué le hace el fármaco al cuerpo.',
      temas: [
        { id: 'conceptos-vias', nombre: 'Conceptos, vías y formas farmacéuticas', desc: 'Medicamento, veneno, dosis, vías de administración y presentaciones.' },
        { id: 'farmacocinetica', nombre: 'Farmacocinética', desc: 'Absorción, distribución, metabolismo, eliminación, vida media y dosis.' },
        { id: 'farmacodinamia', nombre: 'Farmacodinamia', desc: 'Receptores, agonistas, antagonistas, potencia, eficacia y reacciones adversas.' },
        { id: 'interacciones', nombre: 'Interacciones y factores que modifican la respuesta', desc: 'CYP450, inductores, inhibidores y farmacogenética.' }
      ] },
    { id: 'm2', nombre: 'Sistema nervioso autónomo', color: '#f76707', ic: 'neurona', casos: 'sna',
      desc: 'La base para entender cardio, anestesia y toxicología.',
      temas: [
        { id: 'sna-bases', nombre: 'Bases del sistema autónomo', desc: 'Neurotransmisores, receptores α, β, M y N y sus efectos.', extra: true },
        { id: 'simpaticomimeticos', nombre: 'Simpaticomiméticos', desc: 'Catecolaminas (epinefrina, norepinefrina, dopamina) y no catecolaminas.' },
        { id: 'simpaticoliticos', nombre: 'Simpaticolíticos', desc: 'Bloqueadores α y β.' },
        { id: 'parasimpaticomimeticos', nombre: 'Parasimpaticomiméticos', desc: 'Agonistas muscarínicos e inhibidores de colinesterasa.' },
        { id: 'parasimpaticoliticos', nombre: 'Parasimpaticolíticos', desc: 'Atropina, escopolamina, antimuscarínicos inhalados y urinarios.' }
      ] },
    { id: 'm3', nombre: 'Sistema nervioso central y dolor', color: '#7048e8', ic: 'cerebro', casos: 'snc',
      desc: 'Anticonvulsivos, psicofármacos, anestesia, analgesia y antihistamínicos.',
      temas: [
        { id: 'anticonvulsivos', nombre: 'Anticonvulsivantes', desc: 'Hidantoínas, benzodiacepinas, barbitúricos, carbamazepina, valproato, succinimidas y otros.' },
        { id: 'anestesicos', nombre: 'Anestésicos locales e intravenosos', desc: 'Lidocaína, bupivacaína, propofol, ketamina, etomidato.' },
        { id: 'anestesia-general', nombre: 'Anestesia inhalada y relajantes musculares', desc: 'Halogenados, succinilcolina, rocuronio, hipertermia maligna.', extra: true },
        { id: 'antidepresivos', nombre: 'Antidepresivos', desc: 'ISRS, IRSN, tricíclicos, IMAO y atípicos.' },
        { id: 'ansioliticos', nombre: 'Ansiolíticos, hipnóticos e insomnio', desc: 'Benzodiacepinas, fármacos Z y tratamiento del insomnio.' },
        { id: 'antipsicoticos', nombre: 'Antipsicóticos y litio', desc: 'Típicos, atípicos, estabilizadores del ánimo.', extra: true },
        { id: 'antiparkinsonianos', nombre: 'Antiparkinsonianos y demencias', desc: 'Levodopa, agonistas dopaminérgicos, donepezilo, memantina.', extra: true },
        { id: 'aine-gota', nombre: 'AINE, paracetamol y gota', desc: 'COX-1, COX-2, colchicina, alopurinol, febuxostat.' },
        { id: 'opioides', nombre: 'Opioides y sus antagonistas', desc: 'Receptores, equivalencias, naloxona.' },
        { id: 'antihistaminicos', nombre: 'Antihistamínicos', desc: 'Anti-H1 de primera y segunda generación.' }
      ] },
    { id: 'm4', nombre: 'Cardiovascular y renal', color: '#e03131', ic: 'corazon', casos: 'cv',
      desc: 'Lo más preguntado del ENARM en farmacología.',
      temas: [
        { id: 'diureticos', nombre: 'Diuréticos', desc: 'Anhidrasa carbónica, osmóticos, tiazidas, de asa, ahorradores de K, gliflozinas, vaptanos.' },
        { id: 'antihipertensivos', nombre: 'Antihipertensivos', desc: 'IECA, ARA II, calcioantagonistas, diuréticos, β-bloqueadores y el algoritmo PRONAM 2025.' },
        { id: 'antiarritmicos', nombre: 'Antiarrítmicos', desc: 'Vaughan-Williams, amiodarona, adenosina, digoxina.' },
        { id: 'antianginosos', nombre: 'Dilatadores coronarios', desc: 'Nitratos, ranolazina, ivabradina.' },
        { id: 'insuficiencia-cardiaca', nombre: 'Insuficiencia cardiaca', desc: 'Los cuatro pilares, digoxina e inotrópicos.' },
        { id: 'hipolipemiantes', nombre: 'Dislipidemias', desc: 'Estatinas, ezetimiba, fibratos, iPCSK9.' }
      ] },
    { id: 'm5', nombre: 'Sangre y coagulación', color: '#c2255c', ic: 'gota', casos: null,
      desc: 'Anticoagulantes, antiplaquetarios y antianémicos.',
      temas: [
        { id: 'anticoagulantes', nombre: 'Anticoagulantes y fibrinolíticos', desc: 'Heparinas, warfarina, ACOD, alteplasa.' },
        { id: 'antiplaquetarios', nombre: 'Antiplaquetarios y expansores de volumen', desc: 'AAS, clopidogrel, ticagrelor; cristaloides y coloides.' },
        { id: 'antianemicos', nombre: 'Antianémicos', desc: 'Hierro, vitamina B12, ácido fólico, eritropoyetina.' }
      ] },
    { id: 'm6', nombre: 'Endocrino y reproducción', color: '#e67700', ic: 'glandula', casos: 'endo',
      desc: 'Esteroides, diabetes, tiroides, útero y hueso.',
      temas: [
        { id: 'corticoides', nombre: 'Glucocorticoides', desc: 'Potencias, equivalencias, efectos y retiro.' },
        { id: 'insulinas', nombre: 'Insulina y sus análogos', desc: 'Tipos, perfiles y esquemas.' },
        { id: 'antidiabeticos', nombre: 'Antidiabéticos orales y otros', desc: 'Metformina, sulfonilureas, iSGLT2, iDPP-4, GLP-1.' },
        { id: 'tiroides', nombre: 'Hormonas tiroideas y antitiroideos', desc: 'Levotiroxina, metimazol, propiltiouracilo, yodo.' },
        { id: 'utero', nombre: 'Inductores e inhibidores del trabajo de parto', desc: 'Oxitocina, misoprostol, tocolíticos, sulfato de magnesio.' },
        { id: 'hormonas-sexuales', nombre: 'Anticonceptivos y hormonas sexuales', desc: 'Anticonceptivos, terapia hormonal, andrógenos.', extra: true },
        { id: 'hueso', nombre: 'Osteoporosis', desc: 'Bifosfonatos, denosumab, calcio y vitamina D.', extra: true }
      ] },
    { id: 'm7', nombre: 'Respiratorio', color: '#1c7ed6', ic: 'pulmon', casos: null,
      desc: 'Tos, secreciones, asma y EPOC.',
      temas: [
        { id: 'antitusigenos', nombre: 'Antitusígenos, mucolíticos y expectorantes', desc: 'Dextrometorfano, codeína, ambroxol, guaifenesina.' },
        { id: 'asma-epoc', nombre: 'Asma y EPOC', desc: 'β2 agonistas, antimuscarínicos, esteroides inhalados, antileucotrienos.' }
      ] },
    { id: 'm8', nombre: 'Digestivo', color: '#2f9e44', ic: 'estomago', casos: null,
      desc: 'Ácido, motilidad, diarrea, estreñimiento y vómito.',
      temas: [
        { id: 'antiacidos', nombre: 'Antiácidos e inhibidores de ácido', desc: 'Antiácidos, anti-H2, IBP, protectores de mucosa.' },
        { id: 'laxantes', nombre: 'Laxantes, antidiarreicos y procinéticos', desc: 'Lactulosa, PEG, loperamida, metoclopramida.' },
        { id: 'antiemeticos', nombre: 'Antieméticos y antiespasmódicos', desc: 'Ondansetrón, metoclopramida, butilhioscina.' }
      ] },
    { id: 'm9', nombre: 'Antimicrobianos', color: '#0c8599', ic: 'bacteria', casos: 'abx',
      desc: 'Mecanismo, espectro y toxicidad de cada familia.',
      temas: [
        { id: 'penicilinas', nombre: 'Generalidades y penicilinas', desc: 'Principios de quimioterapia, penicilinas e inhibidores de betalactamasa.' },
        { id: 'cefalosporinas', nombre: 'Cefalosporinas y otros betalactámicos', desc: 'Generaciones, carbapenémicos, monobactámicos.' },
        { id: 'sulfas-quinolonas', nombre: 'Sulfonamidas y quinolonas', desc: 'TMP-SMX, ciprofloxacino, levofloxacino.' },
        { id: 'tetraciclinas-aminoglucosidos', nombre: 'Tetraciclinas, aminoglucósidos y cloranfenicol', desc: 'Toxicidades clásicas.' },
        { id: 'macrolidos', nombre: 'Macrólidos, lincosamidas y otros', desc: 'Azitromicina, clindamicina, vancomicina, linezolid.' },
        { id: 'antivirales-1', nombre: 'Antivirales: herpes, influenza y COVID', desc: 'Aciclovir, oseltamivir, nirmatrelvir.' },
        { id: 'antivirales-2', nombre: 'Antivirales: hepatitis y VIH', desc: 'TAR, tenofovir, sofosbuvir.' },
        { id: 'antimicoticos', nombre: 'Antimicóticos', desc: 'Azoles, anfotericina, equinocandinas, nistatina.' },
        { id: 'antifimicos', nombre: 'Tuberculosis y lepra', desc: 'Esquema acortado, efectos de cada fármaco, dapsona.' },
        { id: 'antiparasitarios', nombre: 'Antihelmínticos y antiprotozoarios', desc: 'Albendazol, metronidazol, ivermectina, praziquantel.' }
      ] },
    { id: 'm10', nombre: 'Oncología e inmunología', color: '#862e9c', ic: 'celula', casos: null,
      desc: 'Lo que el ENARM pregunta de quimioterapia e inmunosupresión.',
      temas: [
        { id: 'antineoplasicos', nombre: 'Antineoplásicos', desc: 'Toxicidades clásicas y sus antídotos.', extra: true },
        { id: 'inmunosupresores', nombre: 'Inmunosupresores y biológicos', desc: 'Metotrexato, azatioprina, ciclosporina, anti-TNF.', extra: true }
      ] },
    { id: 'm11', nombre: 'Toxicología', color: '#495057', ic: 'frasco', casos: 'tox',
      desc: 'Manejo del intoxicado, toxíndromes y antídotos.',
      temas: [
        { id: 'toxindromes', nombre: 'Tratamiento general y toxíndromes', desc: 'ABC, descontaminación, eliminación y antídotos.' },
        { id: 'metales', nombre: 'Plomo, mercurio y arsénico', desc: 'Cuadro clínico y quelantes.' },
        { id: 'gases', nombre: 'Gases asfixiantes', desc: 'Monóxido de carbono y cianuro.' },
        { id: 'causticos', nombre: 'Cáusticos y corrosivos', desc: 'Ácidos, álcalis y endoscopia.' },
        { id: 'solventes', nombre: 'Solventes orgánicos', desc: 'Hidrocarburos e inhalantes.' },
        { id: 'plaguicidas', nombre: 'Insecticidas y raticidas', desc: 'Organofosforados, carbamatos, paraquat, cumarínicos, fosfuros.' },
        { id: 'alcoholes', nombre: 'Alcoholes', desc: 'Etílico, metílico, isopropílico y etilenglicol.' },
        { id: 'salicilatos-paracetamol', nombre: 'Salicilatos y paracetamol', desc: 'Nomograma, N-acetilcisteína, bicarbonato.' },
        { id: 'triciclicos', nombre: 'Antidepresivos tricíclicos', desc: 'QRS ancho y bicarbonato.' },
        { id: 'drogas', nombre: 'Drogas de abuso', desc: 'Cocaína, anfetaminas, opioides.' },
        { id: 'plantas', nombre: 'Plantas tóxicas', desc: 'Toloache, digitálicos, ricino y otras.' },
        { id: 'animales', nombre: 'Toxinas de origen animal', desc: 'Alacrán, serpientes, arañas y faboterápicos.' }
      ] },
    { id: 'm12', nombre: 'Poblaciones especiales', color: '#d6336c', ic: 'familia', casos: 'esp',
      desc: 'Embarazo, lactancia, niños y adultos mayores.',
      temas: [
        { id: 'embarazo', nombre: 'Medicamentos en el embarazo', desc: 'Teratógenos, fármacos seguros y lactancia.' },
        { id: 'pediatria-geriatria', nombre: 'Pediatría y geriatría', desc: 'Ajustes de dosis y criterios de Beers.', extra: true }
      ] }
  ]
};
