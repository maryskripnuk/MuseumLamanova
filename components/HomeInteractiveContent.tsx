'use client';

import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import { useState } from 'react';
import Link from 'next/link';

function findEventCard(target: EventTarget | null) {
  return target instanceof Element ? target.closest<HTMLElement>('.event-editorial .event-card') : null;
}

export function HomeInteractiveContent({ children }: { children: ReactNode }) {
  const [preview, setPreview] = useState<{ src: string; x: number; y: number } | null>(null);

  const positionPreview = (event: PointerEvent<HTMLElement>, card: HTMLElement) => {
    if (event.pointerType === 'touch') return;
    const src = card.dataset.image;
    if (!src) return;
    const width = Math.min(340, window.innerWidth * .25);
    const height = Math.min(224, window.innerHeight * .3);
    const margin = 18;
    let x = event.clientX + 22;
    let y = event.clientY + 18;
    if (x + width > window.innerWidth - margin) x = event.clientX - width - 18;
    if (y + height > window.innerHeight - margin) y = event.clientY - height - 18;
    x = Math.max(margin, Math.min(window.innerWidth - width - margin, x));
    y = Math.max(margin, Math.min(window.innerHeight - height - margin, y));
    const image = src.startsWith('/') ? src : `/${src}`;
    setPreview((current) => current?.src === image && Math.abs(current.x - x) < 2 && Math.abs(current.y - y) < 2 ? current : { src: image, x, y });
  };

  const onPointerOver = (event: PointerEvent<HTMLElement>) => {
    const card = findEventCard(event.target);
    if (card && findEventCard(event.relatedTarget) !== card) positionPreview(event, card);
  };
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const card = findEventCard(event.target);
    if (card) positionPreview(event, card);
    else setPreview(null);
  };
  const onPointerOut = (event: PointerEvent<HTMLElement>) => {
    const card = findEventCard(event.target);
    if (card && findEventCard(event.relatedTarget) !== card) setPreview(null);
  };

  return <>
    <main id="app" onPointerOver={onPointerOver} onPointerMove={onPointerMove} onPointerOut={onPointerOut} onPointerLeave={() => setPreview(null)} onPointerCancel={() => setPreview(null)}>{children}</main>
    {preview && <figure className="event-preview is-visible" aria-hidden="true" style={{ '--preview-x': `${preview.x}px`, '--preview-y': `${preview.y}px` } as CSSProperties}><img src={preview.src} alt="" /></figure>}
  </>;
}

