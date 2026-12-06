import type { NewsItem } from '../types/audio';

export const news: NewsItem[] = [
  {
    id: 'jbl-tour-pro-4',
    title: 'JBL Tour Pro 4',
    brand: 'JBL',
    categoryId: 'auriculares',
    status: 'rumor',
    expectedDate: 'Primer semestre 2027',
    summary:
      'La próxima generación del estuche inteligente de JBL. Se espera una pantalla más grande, mejor ANC adaptativo y mayor integración con LE Audio y Auracast.',
    highlights: [
      'Estuche con pantalla renovada',
      'Mejoras en ANC y llamadas',
      'Soporte LE Audio / Auracast ampliado',
    ],
    estimatedPriceBs: 2400,
  },
  {
    id: 'fiio-jm33',
    title: 'FiiO JM33',
    brand: 'FiiO',
    categoryId: 'reproductores',
    status: 'anunciado',
    expectedDate: 'Diciembre 2026',
    summary:
      'Un DAP Android de gama media que apunta a ubicarse por encima del JM21, con más potencia de salida y un procesador más ágil para streaming en alta resolución.',
    highlights: ['Mayor potencia en salida balanceada', 'Procesador más rápido', 'Pantalla más grande'],
    estimatedPriceBs: 2300,
  },
  {
    id: 'fiio-disc-pro',
    title: 'FiiO Disc Pro',
    brand: 'FiiO',
    categoryId: 'reproductores',
    status: 'disponible-pronto',
    expectedDate: 'Enero 2027',
    summary:
      'Versión superior del reproductor de CD portátil: mejor etapa de amplificación, salida balanceada y acabados premium para coleccionistas.',
    highlights: ['Salida balanceada 4.4 mm', 'Etapa de amplificación mejorada', 'Bluetooth con LDAC'],
    estimatedPriceBs: 1290,
  },
];
