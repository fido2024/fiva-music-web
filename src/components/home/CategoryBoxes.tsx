import { activeCategories, upcomingCategories } from '../../data/categories';
import { products } from '../../data/products';
import type { CategoryId } from '../../types/audio';
import { CategoryIcon } from '../ui/CategoryIcon';
import { ArrowRight } from 'lucide-react';

interface CategoryBoxesProps {
  selectedCategory: CategoryId | null;
  selectedSubcategory: string | null;
  onSelectCategory: (id: CategoryId | null) => void;
  onSelectSubcategory: (id: string | null) => void;
}

export function CategoryBoxes({
  selectedCategory,
  selectedSubcategory,
  onSelectCategory,
  onSelectSubcategory,
}: CategoryBoxesProps) {
  const current = activeCategories.find((c) => c.id === selectedCategory);

  return (
    <section aria-labelledby="categorias-titulo" className="space-y-8">
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">Explora por categoría</p>
        <h2 id="categorias-titulo" className="font-display text-3xl text-ink md:text-4xl">
          ¿Qué quieres escuchar hoy?
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {activeCategories.map((category) => {
          const isSelected = category.id === selectedCategory;
          const count = products.filter((p) => p.categoryId === category.id).length;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectCategory(isSelected ? null : category.id)}
              className={`group flex min-h-64 flex-col justify-between rounded-xl border bg-white p-8 text-left transition-all duration-200 ${
                isSelected
                  ? 'border-forest ring-1 ring-forest'
                  : 'border-line hover:border-stone-300 hover:shadow-[0_8px_24px_-12px_rgba(20,20,20,0.12)]'
              }`}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-xl border transition-colors ${
                    isSelected ? 'border-forest/20 bg-forest/5 text-forest' : 'border-line bg-bone text-ink'
                  }`}
                >
                  <CategoryIcon categoryId={category.id} size={28} />
                </span>
                <span className="text-xs text-muted">{count} modelos</span>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-2xl text-ink">{category.name}</h3>
                <p className="text-sm leading-relaxed text-muted">{category.tagline}</p>
                <span
                  className={`inline-flex items-center gap-1.5 pt-2 text-sm font-medium transition-colors ${
                    isSelected ? 'text-forest' : 'text-ink group-hover:text-forest'
                  }`}
                >
                  {isSelected ? 'Seleccionada' : 'Ver subcategorías'}
                  <ArrowRight
                    size={16}
                    strokeWidth={1.5}
                    className={`transition-transform ${isSelected ? 'rotate-90' : 'group-hover:translate-x-0.5'}`}
                  />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {current && (
        <div className="rounded-xl border border-line bg-white p-6 md:p-8">
          <div className="mb-5 flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">{current.name}</p>
              <p className="mt-1 text-sm text-muted">{current.description}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label={`Subcategorías de ${current.name}`}>
            <SubcategoryPill
              label="Todos"
              active={selectedSubcategory === null}
              onClick={() => onSelectSubcategory(null)}
            />
            {current.subcategories.map((sub) => (
              <SubcategoryPill
                key={sub.id}
                label={sub.name}
                title={sub.description}
                active={selectedSubcategory === sub.id}
                onClick={() => onSelectSubcategory(sub.id)}
              />
            ))}
          </div>
        </div>
      )}

      {upcomingCategories.length > 0 && (
        <p className="text-center text-xs text-muted">
          Próximamente: {upcomingCategories.map((c) => c.name).join(' · ')}
        </p>
      )}
    </section>
  );
}

interface SubcategoryPillProps {
  label: string;
  title?: string;
  active: boolean;
  onClick: () => void;
}

function SubcategoryPill({ label, title, active, onClick }: SubcategoryPillProps) {
  return (
    <button
      type="button"
      title={title}
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
        active
          ? 'border-ink bg-ink text-white'
          : 'border-line bg-bone text-ink hover:border-stone-300'
      }`}
    >
      {label}
    </button>
  );
}
