import { useCallback, useState } from 'react';
import type { CategoryId, Product } from './types/audio';
import type { NavItemId, View } from './types/navigation';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { CategoryBoxes } from './components/home/CategoryBoxes';
import { Catalog } from './components/catalog/Catalog';
import { ProductModal } from './components/catalog/ProductModal';
import { Comparator } from './components/tools/Comparator';
import { NewsFeed } from './components/tools/NewsFeed';
import { GuidesView } from './components/tools/GuidesView';

const MAX_COMPARE = 3;

const scrollToCatalog = () => {
  requestAnimationFrame(() =>
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
  );
};

export default function App() {
  const [view, setView] = useState<View>('inicio');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  const selectCategory = (id: CategoryId | null) => {
    setSelectedCategory(id);
    setSelectedSubcategory(null);
  };

  const handleNavigate = (item: NavItemId | 'inicio') => {
    if (item === 'auriculares' || item === 'parlantes' || item === 'reproductores') {
      setView('inicio');
      selectCategory(item);
      scrollToCatalog();
      return;
    }
    if (item === 'inicio') selectCategory(null);
    setView(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCompare = (id: string) =>
    setCompareIds((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : ids.length < MAX_COMPARE ? [...ids, id] : ids,
    );

  const closeModal = useCallback(() => setModalProduct(null), []);

  const activeNavItem: NavItemId | null =
    view === 'inicio' ? selectedCategory === 'auriculares' || selectedCategory === 'parlantes' || selectedCategory === 'reproductores' ? selectedCategory : null : view;

  return (
    <div className="flex min-h-screen flex-col bg-bone text-ink">
      <Navbar activeItem={activeNavItem} compareCount={compareIds.length} onNavigate={handleNavigate} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 lg:px-10">
        {view === 'inicio' && (
          <div className="space-y-24">
            <Hero onExplore={scrollToCatalog} onGuides={() => handleNavigate('guias')} />
            <CategoryBoxes
              selectedCategory={selectedCategory}
              selectedSubcategory={selectedSubcategory}
              onSelectCategory={selectCategory}
              onSelectSubcategory={setSelectedSubcategory}
            />
            <Catalog
              selectedCategory={selectedCategory}
              selectedSubcategory={selectedSubcategory}
              compareIds={compareIds}
              maxCompare={MAX_COMPARE}
              onOpenProduct={setModalProduct}
              onToggleCompare={toggleCompare}
            />
          </div>
        )}
        {view === 'comparador' && (
          <Comparator
            compareIds={compareIds}
            maxCompare={MAX_COMPARE}
            onChange={setCompareIds}
            onOpenProduct={setModalProduct}
          />
        )}
        {view === 'novedades' && <NewsFeed />}
        {view === 'guias' && <GuidesView />}
      </main>

      <Footer />

      {view === 'inicio' && compareIds.length > 0 && (
        <div className="fixed inset-x-0 bottom-6 z-30 flex justify-center px-6">
          <div className="flex items-center gap-4 rounded-xl border border-line bg-white py-2.5 pl-5 pr-2.5 shadow-[0_12px_32px_-12px_rgba(20,20,20,0.2)]">
            <span className="text-sm text-ink">
              {compareIds.length} de {MAX_COMPARE} para comparar
            </span>
            <button
              type="button"
              onClick={() => handleNavigate('comparador')}
              className="rounded-lg bg-forest px-4 py-2 text-sm font-medium text-white hover:bg-forest-hover"
            >
              Comparar ahora
            </button>
          </div>
        </div>
      )}

      {modalProduct && (
        <ProductModal
          product={modalProduct}
          isCompared={compareIds.includes(modalProduct.id)}
          compareDisabled={compareIds.length >= MAX_COMPARE}
          onClose={closeModal}
          onToggleCompare={toggleCompare}
        />
      )}
    </div>
  );
}
