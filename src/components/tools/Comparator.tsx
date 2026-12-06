import { Columns3, Plus, X } from 'lucide-react';
import type { Product } from '../../types/audio';
import { products, getProduct } from '../../data/products';
import { activeCategories, getCategory } from '../../data/categories';
import { availabilityLabel, formatBattery, formatBs } from '../../lib/format';
import { CategoryIcon } from '../ui/CategoryIcon';

interface ComparatorProps {
  compareIds: string[];
  maxCompare: number;
  onChange: (ids: string[]) => void;
  onOpenProduct: (product: Product) => void;
}

interface Row {
  label: string;
  render: (p: Product) => string;
  /** Devuelve un valor numérico para resaltar el "mejor" (mayor = mejor). */
  score?: (p: Product) => number | null;
}

const yesNo = (v: boolean) => (v ? 'Sí' : '—');

const rows: Row[] = [
  { label: 'Precio', render: (p) => formatBs(p.priceBs), score: (p) => -p.priceBs },
  { label: 'Categoría', render: (p) => getCategory(p.categoryId)?.shortName ?? '' },
  { label: 'Perfil de sonido', render: (p) => p.soundProfile },
  { label: 'Cancelación de ruido', render: (p) => yesNo(p.anc) },
  { label: 'Modo ambiente', render: (p) => yesNo(p.ambientMode) },
  {
    label: 'Resistencia IP',
    render: (p) => p.ipRating ?? '—',
    score: (p) => (p.ipRating ? Number(p.ipRating.replace(/\D/g, '').slice(-1)) : null),
  },
  { label: 'Batería total', render: (p) => formatBattery(p.batteryHours), score: (p) => p.batteryHours },
  { label: 'Conectividad', render: (p) => p.connectivity.join(' · ') },
  { label: 'Disponibilidad', render: (p) => availabilityLabel[p.availability] },
  { label: 'Original verificado', render: (p) => yesNo(p.isVerifiedOriginal) },
  { label: 'Garantía', render: (p) => `${p.warrantyMonths} meses` },
];

export function Comparator({ compareIds, maxCompare, onChange, onOpenProduct }: ComparatorProps) {
  const selected = compareIds.map(getProduct).filter((p): p is Product => Boolean(p));
  const slots = Array.from({ length: maxCompare }, (_, i) => selected[i] ?? null);

  const setSlot = (index: number, id: string) => {
    const next = [...compareIds];
    if (index < next.length) next[index] = id;
    else next.push(id);
    onChange(next);
  };

  const removeAt = (index: number) => onChange(compareIds.filter((_, i) => i !== index));

  const bestFor = (row: Row): Set<string> => {
    if (!row.score || selected.length < 2) return new Set();
    const scored = selected
      .map((p) => ({ id: p.id, s: row.score!(p) }))
      .filter((x): x is { id: string; s: number } => x.s !== null);
    if (scored.length < 2) return new Set();
    const max = Math.max(...scored.map((x) => x.s));
    const winners = scored.filter((x) => x.s === max);
    return winners.length === scored.length ? new Set() : new Set(winners.map((x) => x.id));
  };

  return (
    <section className="space-y-10 pt-12">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">Herramienta</p>
        <h1 className="font-display text-4xl text-ink">Comparador</h1>
        <p className="leading-relaxed text-muted">
          Elige hasta {maxCompare} productos y compáralos lado a lado. Resaltamos en verde el mejor
          valor de cada característica medible.
        </p>
      </header>

      <div className="overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[720px] table-fixed border-collapse text-sm">
          <colgroup>
            <col className="w-44" />
            {slots.map((_, i) => (
              <col key={i} />
            ))}
          </colgroup>
          <thead>
            <tr className="border-b border-line align-top">
              <th className="p-6 text-left font-normal text-muted">
                <Columns3 size={20} strokeWidth={1.5} className="mb-2 text-ink" />
                {selected.length}/{maxCompare} seleccionados
              </th>
              {slots.map((product, i) => (
                <th key={i} className="border-l border-line p-6 text-left font-normal">
                  {product ? (
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#F3F2EE]">
                          <CategoryIcon categoryId={product.categoryId} size={30} className="text-stone-500" />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeAt(i)}
                          className="rounded-full p-1.5 text-muted hover:bg-bone hover:text-ink"
                          aria-label={`Quitar ${product.name}`}
                        >
                          <X size={16} strokeWidth={1.5} />
                        </button>
                      </div>
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                          {product.brand}
                        </p>
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product)}
                          className="text-left text-base font-medium text-ink hover:underline"
                        >
                          {product.name}
                        </button>
                      </div>
                      <ProductSelect
                        value={product.id}
                        exclude={compareIds}
                        onSelect={(id) => setSlot(i, id)}
                        label="Cambiar"
                      />
                    </div>
                  ) : (
                    <div className="flex h-full min-h-36 flex-col items-start justify-center gap-3 rounded-xl border border-dashed border-line p-4">
                      <Plus size={18} strokeWidth={1.5} className="text-muted" />
                      <ProductSelect
                        value=""
                        exclude={compareIds}
                        onSelect={(id) => setSlot(selected.length, id)}
                        label="Añadir producto"
                      />
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const best = bestFor(row);
              return (
                <tr key={row.label} className="border-b border-line last:border-b-0">
                  <th scope="row" className="px-6 py-4 text-left font-normal text-muted">
                    {row.label}
                  </th>
                  {slots.map((product, i) => (
                    <td
                      key={i}
                      className={`border-l border-line px-6 py-4 ${
                        product && best.has(product.id) ? 'font-medium text-forest' : 'text-ink'
                      }`}
                    >
                      {product ? row.render(product) : ''}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

interface ProductSelectProps {
  value: string;
  exclude: string[];
  label: string;
  onSelect: (id: string) => void;
}

function ProductSelect({ value, exclude, label, onSelect }: ProductSelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => e.target.value && onSelect(e.target.value)}
      aria-label={label}
      className="w-full rounded-lg border border-line bg-bone px-2.5 py-2 text-xs text-ink focus:border-ink focus:outline-none"
    >
      <option value="">{label}…</option>
      {activeCategories.map((cat) => (
        <optgroup key={cat.id} label={cat.name}>
          {products
            .filter((p) => p.categoryId === cat.id)
            .map((p) => (
              <option key={p.id} value={p.id} disabled={p.id !== value && exclude.includes(p.id)}>
                {p.brand} {p.name} — {formatBs(p.priceBs)}
              </option>
            ))}
        </optgroup>
      ))}
    </select>
  );
}
