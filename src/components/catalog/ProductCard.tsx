import { BatteryFull, Check, Droplets, Ear, Plus, AudioWaveform } from 'lucide-react';
import type { Product } from '../../types/audio';
import { formatBs } from '../../lib/format';
import { getSubcategoryName } from '../../data/categories';
import { CategoryIcon } from '../ui/CategoryIcon';
import { AvailabilityBadge, VerifiedBadge } from '../ui/Badges';

interface ProductCardProps {
  product: Product;
  isCompared: boolean;
  compareDisabled: boolean;
  onOpen: (product: Product) => void;
  onToggleCompare: (id: string) => void;
}

export function ProductCard({
  product,
  isCompared,
  compareDisabled,
  onOpen,
  onToggleCompare,
}: ProductCardProps) {
  const keySpecs = [
    product.anc && { icon: AudioWaveform, label: 'ANC' },
    product.ambientMode && { icon: Ear, label: 'Ambiente' },
    product.ipRating && { icon: Droplets, label: product.ipRating },
    product.batteryHours !== null && { icon: BatteryFull, label: `${product.batteryHours} h` },
  ].filter(Boolean) as { icon: typeof Ear; label: string }[];

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow duration-200 hover:shadow-[0_12px_32px_-16px_rgba(20,20,20,0.15)]">
      <button
        type="button"
        onClick={() => onOpen(product)}
        className="relative flex aspect-[4/3] items-center justify-center bg-[#F3F2EE]"
        aria-label={`Ver detalle de ${product.brand} ${product.name}`}
      >
        <CategoryIcon
          categoryId={product.categoryId}
          size={64}
          className="text-stone-400 transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4">
          <AvailabilityBadge availability={product.availability} />
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{product.brand}</p>
            {product.isVerifiedOriginal && <VerifiedBadge compact />}
          </div>
          <h3 className="text-lg font-medium text-ink">
            <button type="button" onClick={() => onOpen(product)} className="text-left hover:underline">
              {product.name}
            </button>
          </h3>
          <p className="text-sm text-muted">
            {getSubcategoryName(product.categoryId, product.subcategoryIds[0])} · {product.soundProfile}
          </p>
        </div>

        {keySpecs.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {keySpecs.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-xs text-muted"
              >
                <Icon size={13} strokeWidth={1.5} />
                {label}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
          <div>
            {product.previousPriceBs && (
              <p className="text-xs text-stone-400 line-through">{formatBs(product.previousPriceBs)}</p>
            )}
            <p className="text-xl font-semibold tracking-tight text-ink">{formatBs(product.priceBs)}</p>
          </div>
          <button
            type="button"
            onClick={() => onToggleCompare(product.id)}
            disabled={!isCompared && compareDisabled}
            title={!isCompared && compareDisabled ? 'Máximo 3 productos' : undefined}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              isCompared
                ? 'border-forest bg-forest/5 text-forest'
                : 'border-line text-ink hover:border-stone-300'
            }`}
          >
            {isCompared ? <Check size={14} strokeWidth={2} /> : <Plus size={14} strokeWidth={2} />}
            {isCompared ? 'Comparando' : 'Comparar'}
          </button>
        </div>
      </div>
    </article>
  );
}
