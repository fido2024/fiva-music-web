import { BadgeCheck, ShieldCheck, Truck } from 'lucide-react';

const pillars = [
  { icon: BadgeCheck, title: 'Originales verificados', text: 'Cada equipo se valida con la app oficial de la marca.' },
  { icon: ShieldCheck, title: 'Garantía real', text: 'Hasta 12 meses de garantía con respaldo local.' },
  { icon: Truck, title: 'Envíos a toda Bolivia', text: 'Entregas en La Paz, Santa Cruz, Cochabamba y más.' },
];

interface HeroProps {
  onExplore: () => void;
  onGuides: () => void;
}

export function Hero({ onExplore, onGuides }: HeroProps) {
  return (
    <section className="space-y-14 pt-10 md:pt-16">
      <div className="mx-auto max-w-3xl space-y-6 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-forest">
          Audio de alta fidelidad · Bolivia
        </p>
        <h1 className="font-display text-4xl leading-[1.1] text-ink md:text-6xl">
          Escucha mejor.
          <br />
          Compra con criterio.
        </h1>
        <p className="mx-auto max-w-xl text-base leading-relaxed text-muted md:text-lg">
          Auriculares, parlantes y reproductores originales, elegidos y explicados por personas que
          escuchan antes de recomendar.
        </p>
        <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
          <button
            type="button"
            onClick={onExplore}
            className="rounded-xl bg-forest px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-forest-hover"
          >
            Ver catálogo
          </button>
          <button
            type="button"
            onClick={onGuides}
            className="rounded-xl border border-line bg-white px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-stone-300"
          >
            Leer guías de compra
          </button>
        </div>
      </div>

      <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
        {pillars.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-4 bg-white p-6">
            <Icon size={22} strokeWidth={1.5} className="mt-0.5 shrink-0 text-forest" />
            <div>
              <p className="text-sm font-medium text-ink">{title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
