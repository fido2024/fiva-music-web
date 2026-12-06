import { BadgeCheck } from 'lucide-react';
import type { Availability } from '../../types/audio';
import { availabilityLabel } from '../../lib/format';

const availabilityStyles: Record<Availability, string> = {
  'en-stock': 'bg-forest text-white',
  'pocas-unidades': 'bg-forest/10 text-forest',
  'bajo-pedido': 'bg-stone-100 text-muted',
  agotado: 'bg-stone-100 text-stone-400 line-through',
};

export function AvailabilityBadge({ availability }: { availability: Availability }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide ${availabilityStyles[availability]}`}
    >
      {availabilityLabel[availability]}
    </span>
  );
}

export function VerifiedBadge({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-forest">
      <BadgeCheck size={14} strokeWidth={1.75} />
      {compact ? 'Original' : 'Original verificado'}
    </span>
  );
}
