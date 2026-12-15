'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const links = [
  ['archive', 'Архив', '/archive'],
  ['', 'Ламанова и эпоха', '/#lamanova-era'],
  ['events', 'События', '/events'],
  ['', 'Посетить', '/#visit'],
  ['', 'О музее', '/museum'],
] as const;

export function MobileNavigation({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, []);
  return <>
    <button className="menu-toggle" type="button" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>
    </button>
    <nav className={`mobile-nav${open ? ' open' : ''}`} id="mobile-nav" aria-label="Основная навигация" aria-hidden={!open}>
      {links.map(([key,label,href]) => <Link key={label} href={href} aria-current={key && key === active ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
    </nav>
  </>;
}
