'use client';

import { useEffect } from 'react';

export function HomeEventPreviews() {
  useEffect(() => {
    const section = document.querySelector<HTMLElement>('.event-editorial');
    const preview = section?.querySelector<HTMLElement>('.event-preview');
    const image = preview?.querySelector<HTMLImageElement>('img');
    if (!section || !preview || !image) return;

    const canPreview = window.matchMedia('(min-width:851px) and (hover:hover)');
    const getCard = (target: EventTarget | null) => target instanceof Element ? target.closest<HTMLElement>('.event-editorial .event-card') : null;
    const hide = () => preview.classList.remove('is-visible');
    const follow = (event: PointerEvent) => {
      const margin = 18;
      const width = preview.offsetWidth;
      const height = preview.offsetHeight;
      let left = event.clientX + 22;
      let top = event.clientY + 18;
      if (left + width > window.innerWidth - margin) left = event.clientX - width - 18;
      if (top + height > window.innerHeight - margin) top = event.clientY - height - 18;
      left = Math.max(margin, Math.min(window.innerWidth - width - margin, left));
      top = Math.max(margin, Math.min(window.innerHeight - height - margin, top));
      preview.style.setProperty('--preview-x', `${left}px`);
      preview.style.setProperty('--preview-y', `${top}px`);
    };
    const show = (event: PointerEvent, card: HTMLElement) => {
      const src = card.dataset.image;
      if (!canPreview.matches || event.pointerType === 'touch' || !src) return;
      follow(event);
      if (image.getAttribute('src') !== `/${src.replace(/^\//, '')}`) {
        image.style.opacity = '0';
        image.onload = () => { image.style.opacity = '1'; };
        image.src = `/${src.replace(/^\//, '')}`;
      } else image.style.opacity = '1';
      preview.classList.add('is-visible');
    };
    const onOver = (event: PointerEvent) => {
      const card = getCard(event.target);
      if (!card || getCard(event.relatedTarget) === card) return;
      show(event, card);
    };
    const onMove = (event: PointerEvent) => {
      const card = getCard(event.target);
      if (card && preview.classList.contains('is-visible')) follow(event);
    };
    const onOut = (event: PointerEvent) => {
      const card = getCard(event.target);
      if (card && getCard(event.relatedTarget) !== card) hide();
    };
    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onOut);
    window.addEventListener('scroll', hide, { passive: true });
    canPreview.addEventListener('change', hide);
    return () => {
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
      window.removeEventListener('scroll', hide);
      canPreview.removeEventListener('change', hide);
    };
  }, []);
  return null;
}

