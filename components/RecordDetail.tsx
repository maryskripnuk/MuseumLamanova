'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import useSWR from 'swr';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'yet-another-react-lightbox/styles.css';
import eventsData from '@/data/events.json';
import recordsData from '@/data/records.json';

type Item = {
  id: string;
  title: string;
  category: string;
  image: string;
  period?: string;
  date?: string;
  desc?: string;
  detail?: string;
  source?: string;
  kind?: string;
  display?: string;
  photos?: [string, string][];
  themes?: string[];
  people?: string[];
  materials?: string[];
  techniques?: string[];
  relatedEventId?: string;
  relatedEventDescription?: string;
  useTitle?: string;
  use?: string;
  modelDate?: string;
  origin?: string;
  model?: string;
  construction?: string;
  function?: string;
  maker?: string;
  workshop?: string;
  owner?: string;
  production?: string;
  markings?: string;
  exhibition?: boolean;
  archiveImage?: string;
  [key: string]: unknown;
};

type EventItem = {
  id: string;
  title: string;
  type: string;
  image: string;
  about?: string;
  dates: string[];
  demoPrice?: number;
  duration?: string;
};

type GalleryPhoto = { src: string; caption: string };

const events = eventsData as EventItem[];

const imagePath = (src: string) => /^https?:\/\//i.test(src) ? src : `/${src.replace(/^\.?\/?/, '')}`;
const asText = (value: unknown) => Array.isArray(value) ? value.filter(Boolean).join(', ') : typeof value === 'string' ? value : '';

function relatedEventFor(item: Item) {
  const event = events.find((entry) => entry.id === (item.relatedEventId || 'fashion-stories')) || events[0];
  const description = item.exhibition
    ? 'Этот предмет входил в выставку «Модные истории». Экспозицию можно посетить с Ольгой Парле.'
    : item.relatedEventDescription || event.about || '';
  return { event, description };
}

export function RecordDetail({ id, initialItem, backHref = '/archive' }: { id: string; initialItem?: Item; backHref?: string }) {
  const { data = recordsData as unknown as Item[] } = useSWR<Item[]>('/api/records', {
    fallbackData: recordsData as unknown as Item[],
  });
  const item = data.find((record) => record.id === id) || initialItem;
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [activePhoto, setActivePhoto] = useState(0);
  const [copied, setCopied] = useState(false);
  const [archiveHref, setArchiveHref] = useState(backHref);

  useEffect(() => {
    setArchiveHref(`${backHref}${window.location.search}`);
  }, [backHref]);

  const gallery = useMemo<GalleryPhoto[]>(() => item
    ? [{ src: item.image, caption: 'Общий вид' }, ...(item.photos || []).map(([src, caption]) => ({ src, caption }))]
    : [], [item]);
  const slides = useMemo(() => gallery.map(({ src }) => ({ src: imagePath(src) })), [gallery]);

  if (!item) {
    return <main className="wrap detail-spread"><div><h1>Карточка экспоната не найдена</h1><Link className="detail-back" href={archiveHref}>← Вернуться в архив</Link></div></main>;
  }

  const date = item.date || (item.period === 'Дата не указана' ? '' : item.period || '');
  const related = data
    .filter((record) => record.id !== item.id)
    .map((record) => ({
      record,
      score: 3 * Number(record.category === item.category)
        + (record.themes || []).filter((theme) => (item.themes || []).includes(theme)).length
        + (record.people || []).filter((person) => (item.people || []).includes(person)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ record }) => record);
  const { event, description: eventDescription } = relatedEventFor(item);

  const passportFields = ([
    ['Тип', item.category],
    ['Датировка', date],
    ['Исторический образец', item.modelDate],
    ['Регион', item.origin],
    ['Модель', item.model],
    ['Комплект и конструкция', item.construction],
    ['Назначение', item.function],
    ['Материалы', item.materials],
    ['Техника', item.techniques],
    ['Авторы и мастера', item.maker || item.people],
    ['Мастерская', item.workshop],
    ['Принадлежность', item.owner],
    ['Время и место создания', item.production],
    ['Маркировка', item.markings],
    ['Темы', item.themes],
  ] as [string, unknown][]).filter(([, value]) => Boolean(asText(value)));

  const changePhoto = (index: number) => {
    const next = (index + gallery.length) % gallery.length;
    setActivePhoto(next);
  };

  const copyPageLink = async () => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(window.location.href);
      else {
        const input = document.createElement('textarea');
        input.value = window.location.href;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.append(input);
        input.select();
        document.execCommand('copy');
        input.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return <main className="wrap">
    <Link className="detail-back" href={archiveHref}>← Архив</Link>
    <div className="detail-spread">
      <figure className="detail-figure">
        <div className="photo-stage">
          <button id="enlargePhoto" type="button" onClick={() => setLightboxIndex(activePhoto)} aria-label="Увеличить фотографию">
            <img id="detailPhoto" src={imagePath(gallery[activePhoto]?.src || item.image)} alt={item.title} />
            <span aria-hidden="true">↗</span>
          </button>
          {gallery.length > 1 && <div className="photo-arrows">
            <button type="button" onClick={() => changePhoto(activePhoto - 1)} aria-label="Предыдущая фотография">←</button>
            <button type="button" onClick={() => changePhoto(activePhoto + 1)} aria-label="Следующая фотография">→</button>
          </div>}
        </div>
        <figcaption className="photo-caption" aria-live="polite">
          <span>{gallery[activePhoto]?.caption || 'Общий вид'}</span>
          <span>{activePhoto + 1} / {gallery.length}</span>
        </figcaption>
        {gallery.length > 1 && <div className="photo-picks" aria-label="Фотографии предмета">
          {gallery.map((photo, index) => <button key={photo.src} type="button" aria-label={photo.caption || `Фотография ${index + 1}`} aria-pressed={index === activePhoto} onClick={() => changePhoto(index)}>
            <img src={imagePath(photo.src)} alt="" />
          </button>)}
        </div>}
      </figure>

      <div className="detail-copy">
        <Link className="detail-category" href={`/archive?category=${encodeURIComponent(item.category)}`}>{item.category} ↗</Link>
        <div className="detail-title-row">
          <h1>{item.title}</h1>
          <button className="copy-page-link" type="button" onClick={copyPageLink} aria-label={copied ? 'Ссылка скопирована' : 'Скопировать ссылку на предмет'} title={copied ? 'Ссылка скопирована' : 'Скопировать ссылку'}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.6"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v11A1.5 1.5 0 0 0 5.5 18H8" stroke="currentColor" strokeWidth="1.6"/></svg>
          </button>
        </div>
        <p className="detail-date">{date || 'Датировка не указана'}</p>
        <p className="detail-description">{item.desc || item.detail || 'Описание предмета из собрания музея.'}</p>
        <span className="copy-status" aria-live="polite">{copied ? 'Ссылка скопирована' : ''}</span>
        <nav className="detail-jumps" aria-label="Разделы карточки">
          <a className="detail-button detail-button-accent" href="#in-museum">К событию <span aria-hidden="true">↓</span></a>
        </nav>
      </div>
    </div>

    <section className="detail-research">
      <div className="detail-stories">
        {(item.use || item.desc) && <article className="detail-story">
          <h2>{item.useTitle || 'История предмета'}</h2>
          <p>{item.use || item.desc}</p>
        </article>}
        {item.detail && <article className="detail-story">
          <h2>Детали и устройство</h2>
          <p>{item.detail}</p>
        </article>}
      </div>
      <aside className="detail-passport">
        <h2>Характеристики</h2>
        <dl>{passportFields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{asText(value)}</dd></div>)}</dl>
      </aside>
    </section>

    {event && <section id="in-museum" className="detail-event" aria-label="Событие по теме предмета">
      <img src={imagePath(item.image)} alt={`Экспонат «${item.title}»`} loading="lazy" />
      <div className="detail-event-copy">
        <p className="detail-event-label">{event.type} «{event.title}»</p>
        <h2>{item.title}</h2>
        <p className="detail-event-line">{eventDescription}</p>
        <Link className="detail-button detail-book" href={`/events/${event.id}`}>Записаться <span aria-hidden="true">↗</span></Link>
      </div>
    </section>}

    {related.length > 0 && <section className="detail-related">
      <h2>Связанные предметы</h2>
      <div>{related.map((record) => <Link key={record.id} href={`/archive/${record.id}`}>
        <img src={imagePath(record.archiveImage || record.image)} alt="" />
        <span>{record.title} ↗</span>
      </Link>)}</div>
    </section>}

    <Lightbox open={lightboxIndex >= 0} close={() => setLightboxIndex(-1)} index={lightboxIndex} slides={slides} plugins={[Zoom]} on={{ view: ({ index }) => setActivePhoto(index) }} />
  </main>;
}
