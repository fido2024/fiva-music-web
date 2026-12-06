/**
 * Modelos de dominio de FIVA 凸 MUSIC.
 * Todos los precios se expresan en Bolivianos (Bs.).
 */

/** Categorías activas hoy + categorías preparadas para el futuro. */
export type CategoryId =
  | 'auriculares'
  | 'parlantes'
  | 'reproductores'
  | 'microfonos'
  | 'equipos-sonido';

export interface Subcategory {
  id: string;
  name: string;
  description: string;
}

export interface Category {
  id: CategoryId;
  /** Nombre completo, p. ej. "Reproductores de Música". */
  name: string;
  /** Nombre corto para menús, p. ej. "Reproductores". */
  shortName: string;
  tagline: string;
  description: string;
  subcategories: Subcategory[];
  /** false = categoría preparada pero aún no publicada en la tienda. */
  isActive: boolean;
}

export type SoundProfile =
  | 'Balanceado'
  | 'Neutro / Referencia'
  | 'Cálido'
  | 'Brillante'
  | 'Graves potentes'
  | 'En V (graves y agudos)';

export type Availability = 'en-stock' | 'pocas-unidades' | 'bajo-pedido' | 'agotado';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  categoryId: CategoryId;
  /** Un producto puede vivir en varias subcategorías (p. ej. True Wireless + Económicos). */
  subcategoryIds: string[];
  priceBs: number;
  previousPriceBs?: number;
  soundProfile: SoundProfile;
  /** Certificación IP (IP54, IPX4…). null si no tiene. */
  ipRating: string | null;
  /** Autonomía total en horas (con estuche si aplica). null si no usa batería. */
  batteryHours: number | null;
  anc: boolean;
  /** Modo ambiente / transparencia / Ambient Aware. */
  ambientMode: boolean;
  connectivity: string[];
  availability: Availability;
  /** Producto importado por canal oficial y verificado como original. */
  isVerifiedOriginal: boolean;
  warrantyMonths: number;
  summary: string;
  highlights: string[];
  specs: ProductSpec[];
}

export type NewsStatus = 'disponible-pronto' | 'anunciado' | 'rumor';

export interface NewsItem {
  id: string;
  title: string;
  brand: string;
  categoryId: CategoryId;
  status: NewsStatus;
  /** Texto libre: "Diciembre 2026", "Q1 2027"… */
  expectedDate: string;
  summary: string;
  highlights: string[];
  estimatedPriceBs?: number;
}

export interface GuideSection {
  heading: string;
  body: string;
  checklist?: string[];
}

export interface GuideArticle {
  id: string;
  title: string;
  topic: string;
  readingMinutes: number;
  summary: string;
  tags: string[];
  sections: GuideSection[];
}
