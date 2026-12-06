import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { CategoryId, Product } from '../../types/audio';
import { products } from '../../data/products';
import { getCategory, getSubcategoryName } from '../../data/categories';
import { ProductCard } from './ProductCard';

type SortOption = 'destacados' | 'precio-asc' | 'precio-desc' | 'bateria';

interface CatalogProps {
  selectedCategory: CategoryId | null;
  selectedSubcategory: string | null;
  compareIds: string[];
  maxCompare: number;
  onOpenProduct: (product: Product) => void;
  onToggleCompare: (id: string) => void;
}

export function Catalog({
  selectedCategory,
  selectedSubcategory,
  compareIds,
  maxCompare,
  onOpenProduct,
  onToggleCompare,
}: CatalogProps) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortOption>('destacados');
  const [onlyInStock, setOnlyInStock] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory && p.categoryId !== selectedCategory) return false;
      if (selectedSubcategory && !p.subcategoryIds.includes(selectedSubcategory)) return false;
      if (onlyInStock && p.availability !== 'en-stock' && p.availability !== 'pocas-unidades') return false;
      if (q && !`${p.brand} ${p.name}`.toLowerCase().includes(q)) return false;
      return true;
    });
    switch (sort) {
      case 'precio-asc':
        return [...list].sort((a, b) => a.priceBs - b.priceBs);
      case 'precio-desc':
        return [...list].sort((a, b) => b.priceBs - a.priceBs);
      case 'bateria':
        return [...list].sort((a, b) => (b.batteryHours ?? -1) - (a.batteryHours ?? -1));
      default:
        return list;
    }
  }, [selectedCategory, selectedSubcategory, onlyInStock, query, sort]);

  const title = selectedCategory
    ? selectedSubcategory
      ? getSubcategoryName(selectedCategory, selectedSubcategory)
      : getCategory(selectedCategory)?.name
    : 'Todo el catálogo';

  return (
    <section id="catalogo" aria-labelledby="catalogo-titulo" className="scroll-mt-24 space-y-8">
      <div className="flex flex-col gap-6 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">Catálogo</p>
          <h2 id="catalogo-titulo" className="mt-2 font-display text-3xl text-ink">
            {title}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative">
            <span className="sr-only">Buscar</span>
            <Search
              size={16}
              strokeWidth={1.5}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar marca o modelo"
              className="w-full rounded-xl border border-line bg-white py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-stone-400 focus:border-ink focus:outline-none sm:w-60"
            />
          </label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            aria-label="Ordenar"
          >
            <option value="destacados">Destacados</option>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
            <option value="bateria">Mayor autonomía</option>
          </select>
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
              className="h-4 w-4 accent-forest"
            />
            Disponible ahora
          </label>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isCompared={compareIds.includes(product.id)}
              compareDisabled={compareIds.length >= maxCompare}
              onOpen={onOpenProduct}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-line bg-white px-6 py-16 text-center">
          <p className="text-ink">No encontramos productos con estos filtros.</p>
          <p className="mt-1 text-sm text-muted">
            Escríbenos por WhatsApp: podemos traer el modelo que buscas bajo pedido.
          </p>
        </div>
      )}
    </section>
  );
}
