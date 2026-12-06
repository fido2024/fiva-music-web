import { Disc3, Headphones, Mic, Radio, Speaker } from 'lucide-react';
import type { CategoryId } from '../../types/audio';

const icons = {
  auriculares: Headphones,
  parlantes: Speaker,
  reproductores: Disc3,
  microfonos: Mic,
  'equipos-sonido': Radio,
} satisfies Record<CategoryId, unknown>;

interface CategoryIconProps {
  categoryId: CategoryId;
  size?: number;
  className?: string;
}

export function CategoryIcon({ categoryId, size = 24, className }: CategoryIconProps) {
  const Icon = icons[categoryId];
  return <Icon size={size} strokeWidth={1.25} className={className} />;
}
