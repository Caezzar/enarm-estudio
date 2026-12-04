/* Catálogo de materias del ENARM. Una materia está activa cuando tiene "ruta" (módulos y temas).
   Las demás aparecen en la portada como "Próximamente" y se van activando una por una.
   Los id de módulo deben ser únicos entre materias (Farmacología usa m1…m12; las siguientes usarán prefijo). */
window.CATALOGO = [
  { id: 'farmacologia', nombre: 'Farmacología', color: '#3b5bdb', ic: 'pastilla', ruta: window.RUTA,
    desc: 'Transversal a todo el examen: fundamentos, sistemas, antimicrobianos, toxicología y poblaciones especiales.' },
  { id: 'medicina-interna', nombre: 'Medicina interna', corto: 'Med. interna', color: '#e03131', ic: 'corazon',
    desc: 'Cardiología, neumología, gastroenterología, nefrología, endocrinología, hematología, infectología, reumatología y neurología.' },
  { id: 'pediatria', nombre: 'Pediatría', color: '#f76707', ic: 'familia',
    desc: 'Neonatología, crecimiento y desarrollo, vacunación, infecciones y urgencias pediátricas.' },
  { id: 'gineco', nombre: 'Ginecología y obstetricia', corto: 'Gineco-obstetricia', color: '#d6336c', ic: 'utero',
    desc: 'Control prenatal, complicaciones del embarazo, parto y puerperio, ginecología y planificación familiar.' },
  { id: 'cirugia', nombre: 'Cirugía general', corto: 'Cirugía', color: '#0c8599', ic: 'bisturi',
    desc: 'Abdomen agudo, hernias, vía biliar, trauma, quemaduras y perioperatorio.' },
  { id: 'urgencias', nombre: 'Urgencias', color: '#c92a2a', ic: 'alerta',
    desc: 'Reanimación, choque, intoxicaciones, trauma y urgencias médicas.' },
  { id: 'salud-publica', nombre: 'Salud pública', color: '#2f9e44', ic: 'grafica',
    desc: 'Epidemiología, bioestadística, medicina preventiva, NOM y programas de salud.' },
  { id: 'psiquiatria', nombre: 'Psiquiatría', color: '#7048e8', ic: 'cerebro',
    desc: 'Depresión, ansiedad, psicosis, adicciones y urgencias psiquiátricas.' },
  { id: 'especialidades', nombre: 'Otras especialidades', corto: 'Especialidades', color: '#495057', ic: 'ojo',
    desc: 'Dermatología, oftalmología, otorrinolaringología, traumatología y ortopedia, urología.' }
];
