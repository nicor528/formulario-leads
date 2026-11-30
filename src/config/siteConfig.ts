export const SITE_CONFIG = {
  brandName: 'Riquitech',
  brandTagline: 'IA Generativa & Automatización B2B',
  heroBadge: 'Consultoría en IA Generativa & Automatización B2B',
  contactSectionId: 'contacto',
  navLinks: [
    { label: 'Soluciones', href: '#soluciones' },
    { label: 'Metodología', href: '#metodologia' },
    { label: 'Casos de Uso', href: '#casos-de-uso' },
  ],
  heroMetrics: [
    {
      value: '-70%',
      label: 'Tareas operativas repetitivas',
      detail: 'Liberación inmediata de horas clave del equipo',
    },
    {
      value: '< 90 días',
      label: 'Retorno de inversión (ROI)',
      detail: 'Impacto financiero medible desde el primer trimestre',
    },
    {
      value: '24/7',
      label: 'Integración y ejecución continua',
      detail: 'Sistemas sincronizados sin errores humanos',
    },
  ],
} as const;

export const INDUSTRIA_OPTIONS = [
  'Tecnología / Software',
  'Comercio / Retail',
  'Servicios Financieros',
  'Salud',
  'Manufactura / Logística',
  'Educación',
  'Inmobiliaria / Construcción',
  'Otra',
] as const;

export const TAMANIO_EMPRESA_OPTIONS = [
  '1 - 10 empleados',
  '11 - 50 empleados',
  '51 - 200 empleados',
  '201 - 500 empleados',
  '+500 empleados',
] as const;
