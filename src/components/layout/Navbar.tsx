import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { NavItemId } from '../../types/navigation';

interface NavbarProps {
  activeItem: NavItemId | null;
  compareCount: number;
  onNavigate: (item: NavItemId | 'inicio') => void;
}

const navItems: { id: NavItemId; label: string }[] = [
  { id: 'auriculares', label: 'Auriculares' },
  { id: 'parlantes', label: 'Parlantes' },
  { id: 'reproductores', label: 'Reproductores' },
  { id: 'comparador', label: 'Comparador' },
  { id: 'novedades', label: 'Novedades' },
  { id: 'guias', label: 'Guías' },
];

export function Logo() {
  return (
    <span className="flex items-baseline gap-2 font-semibold tracking-[0.18em] text-ink">
      <span>FIVA</span>
      <span className="text-forest" aria-hidden="true">
        凸
      </span>
      <span>MUSIC</span>
    </span>
  );
}

export function Navbar({ activeItem, compareCount, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const handleClick = (id: NavItemId | 'inicio') => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bone/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
        <button
          type="button"
          onClick={() => handleClick('inicio')}
          className="text-base"
          aria-label="FIVA MUSIC, ir al inicio"
        >
          <Logo />
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item, index) => (
            <li key={item.id} className="flex items-center">
              {index === 3 && <span className="mx-3 h-4 w-px bg-line" aria-hidden="true" />}
              <button
                type="button"
                onClick={() => handleClick(item.id)}
                className={`relative rounded-lg px-3 py-2 text-sm transition-colors ${
                  activeItem === item.id
                    ? 'font-medium text-ink'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                {item.id === 'comparador' && compareCount > 0 && (
                  <span className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-forest px-1.5 text-[11px] font-medium text-white">
                    {compareCount}
                  </span>
                )}
                {activeItem === item.id && (
                  <span className="absolute inset-x-3 -bottom-[17px] h-px bg-ink" />
                )}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-lg p-2 text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </nav>

      {open && (
        <ul className="border-t border-line bg-bone px-6 py-3 md:hidden">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handleClick(item.id)}
                className={`flex w-full items-center justify-between py-3 text-left text-[15px] ${
                  activeItem === item.id ? 'font-medium text-ink' : 'text-muted'
                }`}
              >
                {item.label}
                {item.id === 'comparador' && compareCount > 0 && (
                  <span className="rounded-full bg-forest px-2 py-0.5 text-xs text-white">
                    {compareCount}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
