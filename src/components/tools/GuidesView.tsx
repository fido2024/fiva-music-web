import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Clock } from 'lucide-react';
import type { GuideArticle } from '../../types/audio';
import { guides } from '../../data/guides';

export function GuidesView() {
  const [selected, setSelected] = useState<GuideArticle | null>(null);

  const open = (guide: GuideArticle | null) => {
    setSelected(guide);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (selected) {
    return (
      <article className="mx-auto max-w-2xl space-y-10 pt-12">
        <button
          type="button"
          onClick={() => open(null)}
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          Todas las guías
        </button>

        <header className="space-y-4 border-b border-line pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-forest">{selected.topic}</p>
          <h1 className="font-display text-4xl leading-tight text-ink">{selected.title}</h1>
          <p className="text-lg leading-relaxed text-muted">{selected.summary}</p>
          <p className="inline-flex items-center gap-1.5 text-xs text-muted">
            <Clock size={13} strokeWidth={1.5} />
            {selected.readingMinutes} min de lectura
          </p>
        </header>

        <div className="space-y-10">
          {selected.sections.map((section, i) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="flex items-baseline gap-3 text-xl font-medium text-ink">
                <span className="text-sm tabular-nums text-muted">{String(i + 1).padStart(2, '0')}</span>
                {section.heading}
              </h2>
              <p className="leading-relaxed text-muted">{section.body}</p>
              {section.checklist && (
                <ul className="space-y-2 rounded-xl border border-line bg-white p-5">
                  {section.checklist.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-ink">
                      <Check size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-forest" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 border-t border-line pt-8">
          {selected.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {tag}
            </span>
          ))}
        </div>
      </article>
    );
  }

  return (
    <section className="space-y-10 pt-12">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">Guías</p>
        <h1 className="font-display text-4xl text-ink">Aprende antes de comprar</h1>
        <p className="leading-relaxed text-muted">
          Guías prácticas escritas para el comprador boliviano: sin tecnicismos innecesarios y con
          recomendaciones honestas.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {guides.map((guide) => (
          <button
            key={guide.id}
            type="button"
            onClick={() => open(guide)}
            className="group flex flex-col gap-5 rounded-xl border border-line bg-white p-8 text-left transition-shadow hover:shadow-[0_12px_32px_-16px_rgba(20,20,20,0.15)]"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium uppercase tracking-[0.16em] text-forest">{guide.topic}</span>
              <span className="inline-flex items-center gap-1 text-muted">
                <Clock size={13} strokeWidth={1.5} />
                {guide.readingMinutes} min
              </span>
            </div>
            <h2 className="font-display text-2xl leading-snug text-ink">{guide.title}</h2>
            <p className="text-sm leading-relaxed text-muted">{guide.summary}</p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-ink group-hover:text-forest">
              Leer guía
              <ArrowRight size={16} strokeWidth={1.5} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
