import { Calendar } from 'lucide-react';
import type { NewsStatus } from '../../types/audio';
import { news } from '../../data/news';
import { getCategory } from '../../data/categories';
import { formatBs, newsStatusLabel } from '../../lib/format';
import { CategoryIcon } from '../ui/CategoryIcon';

const statusStyles: Record<NewsStatus, string> = {
  'disponible-pronto': 'bg-forest text-white',
  anunciado: 'bg-forest/10 text-forest',
  rumor: 'border border-line text-muted',
};

export function NewsFeed() {
  return (
    <section className="space-y-10 pt-12">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">Novedades</p>
        <h1 className="font-display text-4xl text-ink">Próximos lanzamientos</h1>
        <p className="leading-relaxed text-muted">
          Lo que viene en el mundo del audio portátil. Reserva con anticipación y sé de los primeros
          en Bolivia en tenerlo.
        </p>
      </header>

      <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
        {news.map((item) => (
          <article key={item.id} className="grid gap-6 p-8 md:grid-cols-[180px_1fr_auto] md:p-10">
            <div className="flex h-36 items-center justify-center rounded-xl bg-[#F3F2EE] md:h-full">
              <CategoryIcon categoryId={item.categoryId} size={48} className="text-stone-400" />
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className={`rounded-full px-2.5 py-1 font-medium ${statusStyles[item.status]}`}>
                  {newsStatusLabel[item.status]}
                </span>
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <Calendar size={13} strokeWidth={1.5} />
                  {item.expectedDate}
                </span>
                <span className="text-muted">· {getCategory(item.categoryId)?.shortName}</span>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{item.brand}</p>
                <h2 className="mt-1 font-display text-2xl text-ink">{item.title}</h2>
              </div>
              <p className="max-w-2xl leading-relaxed text-muted">{item.summary}</p>
              <ul className="flex flex-wrap gap-2">
                {item.highlights.map((h) => (
                  <li key={h} className="rounded-md border border-line px-2.5 py-1 text-xs text-muted">
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {item.estimatedPriceBs && (
              <div className="md:text-right">
                <p className="text-xs text-muted">Precio estimado</p>
                <p className="text-xl font-semibold tracking-tight text-ink">
                  ~{formatBs(item.estimatedPriceBs)}
                </p>
              </div>
            )}
          </article>
        ))}
      </div>

      <p className="text-xs text-muted">
        * Fechas y precios referenciales, sujetos a confirmación oficial de cada marca.
      </p>
    </section>
  );
}
