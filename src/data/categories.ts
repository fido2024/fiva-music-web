import type { Category, CategoryId } from '../types/audio';

export const categories: Category[] = [
  {
    id: 'auriculares',
    name: 'Auriculares',
    shortName: 'Auriculares',
    tagline: 'Inalámbricos, de diadema e IEMs',
    description:
      'Desde true wireless con cancelación de ruido hasta IEMs con cable para escuchar cada detalle.',
    isActive: true,
    subcategories: [
      {
        id: 'true-wireless',
        name: 'True Wireless',
        description: 'Totalmente inalámbricos, con estuche de carga.',
      },
      {
        id: 'over-ear',
        name: 'Diadema / Over-Ear',
        description: 'Comodidad para horas y la mejor cancelación de ruido.',
      },
      {
        id: 'con-cable-iems',
        name: 'Con Cable / IEMs',
        description: 'Sin batería, sin latencia y con gran fidelidad por boliviano invertido.',
      },
      {
        id: 'economicos',
        name: 'Económicos Seleccionados',
        description: 'Modelos probados que rinden muy por encima de su precio.',
      },
    ],
  },
  {
    id: 'parlantes',
    name: 'Parlantes',
    shortName: 'Parlantes',
    tagline: 'Portátiles, outdoor y para fiestas',
    description:
      'Parlantes Bluetooth resistentes al agua para la casa, el viaje o la reunión del fin de semana.',
    isActive: true,
    subcategories: [
      {
        id: 'portatiles',
        name: 'Portátiles',
        description: 'Compactos, livianos y listos para la mochila.',
      },
      {
        id: 'outdoor',
        name: 'Outdoor / Resistentes',
        description: 'IP67 contra polvo y agua para el campo o la piscina.',
      },
      {
        id: 'fiesta',
        name: 'Para Fiesta',
        description: 'Más potencia, más graves y luces para reuniones.',
      },
    ],
  },
  {
    id: 'reproductores',
    name: 'Reproductores de Música',
    shortName: 'Reproductores',
    tagline: 'DAPs y reproductores dedicados',
    description:
      'Reproductores portátiles de alta resolución para quienes quieren separar la música del celular.',
    isActive: true,
    subcategories: [
      {
        id: 'dap',
        name: 'DAP Hi-Res',
        description: 'Reproductores digitales con DAC dedicado y salida balanceada.',
      },
      {
        id: 'compactos',
        name: 'Compactos',
        description: 'Pequeños, simples y con batería para días.',
      },
      {
        id: 'cd-retro',
        name: 'CD Portátil / Retro',
        description: 'El regreso del formato físico, con tecnología actual.',
      },
    ],
  },
  // --- Estructura preparada para próximas categorías (no visibles aún) ---
  {
    id: 'microfonos',
    name: 'Micrófonos',
    shortName: 'Micrófonos',
    tagline: 'Streaming, podcast y grabación',
    description: 'Micrófonos USB y XLR para creadores de contenido.',
    isActive: false,
    subcategories: [
      { id: 'usb', name: 'USB', description: 'Conectar y grabar.' },
      { id: 'xlr', name: 'XLR', description: 'Para interfaces de audio.' },
      { id: 'inalambricos', name: 'Inalámbricos', description: 'Lavalier para video.' },
    ],
  },
  {
    id: 'equipos-sonido',
    name: 'Equipos de Sonido',
    shortName: 'Equipos',
    tagline: 'Barras de sonido y Hi-Fi para casa',
    description: 'Barras de sonido, amplificadores y sistemas estéreo.',
    isActive: false,
    subcategories: [
      { id: 'barras', name: 'Barras de Sonido', description: 'Para TV y cine en casa.' },
      { id: 'hifi', name: 'Hi-Fi Estéreo', description: 'Amplificadores y parlantes pasivos.' },
    ],
  },
];

export const activeCategories = categories.filter((c) => c.isActive);
export const upcomingCategories = categories.filter((c) => !c.isActive);

export function getCategory(id: CategoryId): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getSubcategoryName(categoryId: CategoryId, subcategoryId: string): string {
  return (
    getCategory(categoryId)?.subcategories.find((s) => s.id === subcategoryId)?.name ??
    subcategoryId
  );
}
