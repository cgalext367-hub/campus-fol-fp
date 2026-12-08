/* Campus FOL FP · Los cinco módulos.
   Este archivo se carga el primero: crea el objeto CAMPUS que rellenan los demás archivos de contenido/.
   color: color principal del módulo · suave: fondo claro · texto: color del texto sobre fondo claro. */
window.CAMPUS = {
  modulos: [
    {
      id: 'ipe1', nombre: 'IPE I', completo: 'Itinerario Personal para la Empleabilidad I',
      color: '#1F5BC4', suave: '#E6EEFB', texto: '#1F5BC4',
      temas: 'Empleabilidad, autoconocimiento y desarrollo profesional',
      lema: 'Tu título te prepara para una profesión. IPE I te prepara para desenvolverte en ella.',
      evaluacion: 'RA', icono: 'brief'
    },
    {
      id: 'ipe2', nombre: 'IPE II', completo: 'Itinerario Personal para la Empleabilidad II',
      color: '#B8401A', suave: '#FBEAE2', texto: '#B8401A',
      temas: 'Emprendimiento, innovación y empresa',
      lema: 'De la idea al proyecto: busca empleo con estrategia o crea el tuyo.',
      evaluacion: 'RA', icono: 'rocket'
    },
    {
      id: 'sost', nombre: 'Sostenibilidad', completo: 'Sostenibilidad Aplicada al Sistema Productivo',
      color: '#1D7A4B', suave: '#E3F2E9', texto: '#1D7A4B',
      temas: 'Medioambiente, economía circular y responsabilidad social',
      lema: 'Producir, trabajar y consumir sin agotar el planeta: también es parte de tu profesión.',
      evaluacion: 'RA', icono: 'leaf'
    },
    {
      id: 'fol', nombre: 'FOL', completo: 'Formación y Orientación Laboral',
      color: '#8C2A4E', suave: '#F6E6EC', texto: '#8C2A4E',
      temas: 'Legislación laboral, derechos, deberes y relaciones laborales',
      lema: 'Conoce tus derechos y tus deberes antes de firmar tu primer contrato.',
      evaluacion: 'CT', icono: 'scales'
    },
    {
      id: 'rrsv', nombre: 'Seguridad Vial', completo: 'Riesgos relacionados con la seguridad vial',
      color: '#F2B416', suave: '#FDF3D3', texto: '#875800',
      temas: 'Movilidad, prevención y seguridad',
      lema: 'En la carretera también se trabaja: prevenir es parte del oficio.',
      evaluacion: 'RA', icono: 'road', heroClaro: true
    }
  ],
  prog: {},
  recursos: {},
  claude: {}
};
