export interface Vacante {
  id: number;
  puesto: string;
  lugar: 'Base Centenario' | 'Administración Neuquén';
  descripcion: string;
  requisitos: string[];
  estado: 'Abierta' | 'Cerrada';
}
//En caso de que no haya ninguna vacante (se comentan los items de LISTA_VACANTES)
//Va a aparecer un mensaje de que no hay vacantes abiertas actualmente
export const LISTA_VACANTES: Vacante[] = [
  {
    id: 1,
    puesto: 'Operador de Hot Oil HO23',
    lugar: 'Base Centenario',
    descripcion: 'Operación de unidades de caldera para desparafinación de pozos, control de presión y temperatura, y mantenimiento básico del equipo en campo.',
    requisitos: ['Experiencia previa en yacimiento', 'Carnet de conducir habilitante', 'Residir en zona aledaña'],
    estado: 'Abierta'
  },
  {
    id: 2,
    puesto: 'Mecánico de Mantenimiento',
    lugar: 'Base Centenario',
    descripcion: 'Mantenimiento preventivo y correctivo de flota pesada y equipos de bombeo. Diagnóstico de fallas hidráulicas y neumáticas.',
    requisitos: ['Título técnico mecánico o electromecánico', 'Conocimientos en hidráulica', 'Disponibilidad horaria'],
    estado: 'Abierta'
  },
  {
    id: 3,
    puesto: 'Chofer de Camión Pesado',
    lugar: 'Base Centenario',
    descripcion: 'Transporte de equipos y fluidos en yacimiento. Cumplimiento estricto de normas de seguridad vial y procedimientos de carga/descarga.',
    requisitos: ['LINTI vigente', 'Experiencia comprobable en transporte pesado', 'Conocimiento de rutas en Vaca Muerta'],
    estado: 'Abierta'
  }
];

