import { Logo } from './Navbar';
import { upcomingCategories } from '../../data/categories';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3 lg:px-10">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Tienda especializada y guía técnica de audio de alta fidelidad en Bolivia. Solo
            productos originales verificados.
          </p>
        </div>
        <div className="space-y-2 text-sm text-muted">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink">Atención</p>
          <p>Lunes a sábado · 9:00 – 19:30</p>
          <p>Envíos a los 9 departamentos</p>
          <p>Pagos con QR, transferencia y efectivo</p>
        </div>
        <div className="space-y-2 text-sm text-muted">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink">Próximamente</p>
          {upcomingCategories.map((c) => (
            <p key={c.id}>{c.name}</p>
          ))}
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} FIVA 凸 MUSIC · Bolivia
      </div>
    </footer>
  );
}
