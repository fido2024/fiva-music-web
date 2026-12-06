import type { Availability, NewsStatus, Product } from '../types/audio';

/** Número de WhatsApp de la tienda (formato internacional, sin "+"). Reemplazar por el real. */
export const WHATSAPP_NUMBER = '59170000000';

export function formatBs(value: number): string {
  return `Bs. ${value.toLocaleString('es-BO', { maximumFractionDigits: 0 })}`;
}

export const availabilityLabel: Record<Availability, string> = {
  'en-stock': 'En stock',
  'pocas-unidades': 'Últimas unidades',
  'bajo-pedido': 'Bajo pedido',
  agotado: 'Agotado',
};

export const newsStatusLabel: Record<NewsStatus, string> = {
  'disponible-pronto': 'Llega pronto',
  anunciado: 'Anunciado',
  rumor: 'Rumor',
};

export function formatBattery(hours: number | null): string {
  return hours === null ? 'No aplica' : `${hours} h`;
}

export function buildWhatsAppUrl(product: Product): string {
  const message =
    `Hola FIVA 凸 MUSIC 👋, quisiera consultar por el ${product.brand} ${product.name} ` +
    `(${formatBs(product.priceBs)}). ¿Está disponible y cuáles son las opciones de entrega?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
