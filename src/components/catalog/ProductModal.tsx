import { useEffect } from 'react';
import { MessageCircle, ShieldCheck, Truck, X } from 'lucide-react';
import type { Product } from '../../types/audio';
import { buildWhatsAppUrl, formatBattery, formatBs } from '../../lib/format';
import { getCategory, getSubcategoryName } from '../../data/categories';
import { CategoryIcon } from '../ui/CategoryIcon';
import { AvailabilityBadge, VerifiedBadge } from '../ui/Badges';

interface ProductModalProps {
  product: Product;
  isCompared: boolean;
  compareDisabled: boolean;
  onClose: () => void;
  onToggleCompare: (id: string) => void;
}

export function ProductModal({
  product,
  isCompared,
  compareDisabled,
  onClose,
  onToggleCompare,
}: ProductModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const baseSpecs = [
    { label: 'Categoría', value: getCategory(product.categoryId)?.name ?? '' },
    {
      label: 'Tipo',
      value: product.subcategoryIds.map((s) => getSubcategoryName(product.categoryId, s)).join(', '),
    },
    { label: 'Perfil de sonido', value: product.soundProfile },
    { label: 'Cancelación de ruido (ANC)', value: product.anc ? 'Sí' : 'No' },
    { label: 'Modo ambiente', value: product.ambientMode ? 'Sí' : 'No' },
    { label: 'Resistencia', value: product.ipRating ?? 'Sin certificación IP' },
    { label: 'Batería total', value: formatBattery(product.batteryHours) },
    { label: 'Conectividad', value: product.connectivity.join(' · ') },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-0 md:items-center md:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-xl bg-white md:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full border border-line bg-white p-2 text-ink hover:bg-bone"
          aria-label="Cerrar"
        >
          <X size={18} strokeWidth={1.5} />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="flex aspect-square items-center justify-center bg-[#F3F2EE] md:aspect-auto">
            <CategoryIcon categoryId={product.categoryId} size={120} className="text-stone-400" />
          </div>

          <div className="space-y-6 p-8 md:p-10">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <AvailabilityBadge availability={product.availability} />
                {product.isVerifiedOriginal && <VerifiedBadge />}
              </div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">{product.brand}</p>
              <h2 id="modal-title" className="font-display text-3xl text-ink">
                {product.name}
              </h2>
              <p className="text-[15px] leading-relaxed text-muted">{product.summary}</p>
            </div>

            <div className="flex items-baseline gap-3">
              <p className="text-3xl font-semibold tracking-tight text-ink">{formatBs(product.priceBs)}</p>
              {product.previousPriceBs && (
                <p className="text-sm text-stone-400 line-through">{formatBs(product.previousPriceBs)}</p>
              )}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-forest-hover"
              >
                <MessageCircle size={18} strokeWidth={1.75} />
                Consultar por WhatsApp
              </a>
              <button
                type="button"
                onClick={() => onToggleCompare(product.id)}
                disabled={!isCompared && compareDisabled}
                className="rounded-xl border border-line px-5 py-3.5 text-sm font-medium text-ink transition-colors hover:border-stone-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isCompared ? 'Quitar del comparador' : 'Añadir al comparador'}
              </button>
            </div>

            <ul className="space-y-2 text-sm text-muted">
              <li className="flex items-center gap-2">
                <ShieldCheck size={16} strokeWidth={1.5} className="text-forest" />
                Garantía de {product.warrantyMonths} meses
              </li>
              <li className="flex items-center gap-2">
                <Truck size={16} strokeWidth={1.5} className="text-forest" />
                Envíos a toda Bolivia
              </li>
            </ul>
          </div>
        </div>

        <div className="grid gap-10 border-t border-line p-8 md:grid-cols-2 md:p-10">
          <div>
            <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-ink">Lo destacado</h3>
            <ul className="space-y-3">
              {product.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-forest" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-ink">Especificaciones</h3>
            <dl className="divide-y divide-line text-sm">
              {[...baseSpecs, ...product.specs].map((spec) => (
                <div key={spec.label} className="flex justify-between gap-6 py-2.5">
                  <dt className="text-muted">{spec.label}</dt>
                  <dd className="text-right text-ink">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
