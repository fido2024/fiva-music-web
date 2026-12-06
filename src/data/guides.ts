import type { GuideArticle } from '../types/audio';

export const guides: GuideArticle[] = [
  {
    id: 'replicas-jbl-marketplace',
    title: 'Cómo detectar réplicas de JBL en Marketplace',
    topic: 'Compra segura',
    readingMinutes: 6,
    summary:
      'Las réplicas de JBL inundan Facebook Marketplace en Bolivia. Estas son las señales para no pagar precio de original por una copia.',
    tags: ['JBL', 'Originales', 'Marketplace'],
    sections: [
      {
        heading: 'Sospecha del precio',
        body: 'Un JBL original tiene un precio de importación que no baja de cierto piso. Si un Tune Beam 2 o un Flip 6 aparece a la mitad del precio de tiendas formales, casi siempre es réplica o producto sin garantía.',
      },
      {
        heading: 'Revisa la app JBL Headphones / JBL Portable',
        body: 'Es la prueba más confiable. Los equipos originales se detectan en la app oficial, muestran su modelo exacto y permiten actualizar firmware. Las réplicas no aparecen o lo hacen con nombres genéricos.',
        checklist: [
          'Pide al vendedor emparejar el equipo frente a ti',
          'Abre la app oficial y verifica que reconozca el modelo',
          'Comprueba que el ecualizador y la actualización de firmware funcionen',
        ],
      },
      {
        heading: 'Caja, número de serie y acabados',
        body: 'La caja original tiene impresión nítida, código QR y etiqueta con número de serie que coincide con el del producto. Logotipos torcidos, plásticos con rebabas o estuches que cierran flojo son señales de alerta.',
      },
      {
        heading: 'Exige garantía por escrito',
        body: 'Un vendedor serio entrega nota de venta o factura y garantía de al menos 6 a 12 meses. Sin garantía, el riesgo lo asumes tú.',
      },
    ],
  },
  {
    id: 'auriculares-ciclismo-lluvia',
    title: 'Auriculares para ciclismo y lluvia: por qué importa el modo Ambient Aware',
    topic: 'Deporte y seguridad',
    readingMinutes: 5,
    summary:
      'Pedalear en La Paz, Cochabamba o Santa Cruz exige escuchar el tráfico. Te explicamos qué certificación IP necesitas y por qué el modo ambiente es obligatorio.',
    tags: ['Ciclismo', 'IP54', 'Ambient Aware'],
    sections: [
      {
        heading: 'Primero la seguridad: modo ambiente',
        body: 'El modo Ambient Aware (JBL), Transparencia (Apple) o Sonido ambiente (Sony / Samsung) usa los micrófonos para dejar pasar bocinas, motores y voces. En la calle nunca uses ANC al máximo.',
        checklist: [
          'Activa el modo ambiente antes de salir',
          'Usa volumen moderado: debes oír un auto acercándose',
          'Considera usar un solo auricular en vías con mucho tráfico',
        ],
      },
      {
        heading: 'Qué significa IP54, IP55 o IP57',
        body: 'El primer dígito indica protección contra polvo y el segundo contra agua. IPX4 / IP54 soporta sudor y salpicaduras; IP55 añade chorros de agua (lluvia fuerte); IP57 resiste inmersión breve.',
      },
      {
        heading: 'Ajuste y controles',
        body: 'Elige modelos con varias tallas de almohadillas y controles que funcionen con guantes o con un toque firme. Los diseños de varilla (como Live Beam 3 o Tune Beam 2) suelen ser más estables.',
      },
      {
        heading: 'Nuestras recomendaciones',
        body: 'JBL Tune Beam 2 (IP54, mejor relación precio/calidad), JBL Live Beam 3 (IP55) y Samsung Galaxy Buds3 Pro (IP57) son excelentes opciones para entrenar bajo la lluvia.',
      },
    ],
  },
  {
    id: 'cable-vs-bluetooth',
    title: 'Cable vs. Bluetooth: ¿cuál suena mejor y cuál te conviene?',
    topic: 'Fundamentos',
    readingMinutes: 7,
    summary:
      'La comodidad del Bluetooth contra la fidelidad del cable. Una comparación honesta para decidir según tu presupuesto y tu uso.',
    tags: ['IEMs', 'Bluetooth', 'Códecs'],
    sections: [
      {
        heading: 'La ventaja del cable',
        body: 'Un auricular con cable no comprime el audio, no tiene latencia y no depende de batería. Por Bs. 200 a 400, un IEM como el Moondrop Chu II o el KZ Duonic puede superar en detalle a inalámbricos de mucho mayor precio.',
      },
      {
        heading: 'La ventaja del Bluetooth',
        body: 'Libertad de movimiento, cancelación de ruido, modo ambiente y micrófonos para llamadas. Con códecs como LDAC o AAC la diferencia frente al cable es pequeña para la mayoría de oídos.',
      },
      {
        heading: 'Códecs en una línea',
        body: 'SBC es el básico; AAC funciona muy bien en iPhone; LDAC ofrece más resolución en Android; LC3 (LE Audio) es el nuevo estándar con mejor eficiencia.',
        checklist: [
          'iPhone: prioriza AAC',
          'Android: busca LDAC o LC3',
          'Gaming y video: el cable o modos de baja latencia',
        ],
      },
      {
        heading: '¿Y si mi celular no tiene jack?',
        body: 'Usa un auricular USB-C con DAC integrado como el JBL Tune 310C, o un adaptador DAC USB-C a 3.5 mm de calidad.',
      },
    ],
  },
];
