'use client';

import Link from 'next/link';
import { Dialog, DialogTrigger, Modal, Button, Checkbox, CheckboxGroup, Label, Input, SearchField } from 'react-aria-components';
import { parseAsArrayOf, parseAsString, useQueryStates } from 'nuqs';
import useSWR from 'swr';
import { useMemo, useState } from 'react';

type RecordItem = { id: string; title: string; category: string; period?: string; date?: string; image: string; archiveImage?: string; themes?: string[]; people?: string[]; materials?: string[]; techniques?: string[]; keywords?: string; desc?: string; kind?: string };
const EMPTY_RECORDS: RecordItem[] = [];
const facets = { category: 'Тип предмета', period: 'Период', themes: 'Тема', people: 'Связанные люди', materials: 'Материал', techniques: 'Техника' };
const keys = Object.keys(facets) as (keyof typeof facets)[];
const norm = (value: string) => value.toLocaleLowerCase('ru').replaceAll('ё', 'е');
const imagePath = (src: string) => /^https?:\/\//i.test(src) ? src : `/${src.replace(/^\.?\/?/, '')}`;

export function ArchiveClient() {
  const { data, error, isLoading, mutate } = useSWR<RecordItem[]>('/api/records');
  const records = data ?? EMPTY_RECORDS;
  const [query, setQuery] = useQueryStates({ q: parseAsString.withDefault(''), sort: parseAsString.withDefault('curated'), category: parseAsArrayOf(parseAsString).withDefault([]), period: parseAsArrayOf(parseAsString).withDefault([]), themes: parseAsArrayOf(parseAsString).withDefault([]), people: parseAsArrayOf(parseAsString).withDefault([]), materials: parseAsArrayOf(parseAsString).withDefault([]), techniques: parseAsArrayOf(parseAsString).withDefault([]) });
  const [open, setOpen] = useState(false);
  const results = useMemo(() => {
    const words = norm(query.q).trim().split(/\s+/).filter(Boolean);
    const filtered = records.filter((item) => {
      const text = norm([item.title,item.category,item.period,item.date,item.keywords,item.desc,...(item.themes||[]),...(item.people||[]),...(item.materials||[]),...(item.techniques||[])].filter(Boolean).join(' '));
      return words.every((word) => text.includes(word)) && keys.every((key) => !query[key].length || query[key].some((value) => (Array.isArray(item[key]) ? item[key] as string[] : [item[key] as string]).includes(value)));
    });
    if (query.sort === 'az') filtered.sort((a,b) => a.title.localeCompare(b.title,'ru'));
    if (query.sort === 'za') filtered.sort((a,b) => b.title.localeCompare(a.title,'ru'));
    return filtered;
  }, [records, query]);
  const activeCount = keys.reduce((count, key) => count + query[key].length, 0);
  const archiveItemHref = (id: string) => {
    const params = new URLSearchParams();
    if (query.q) params.set('q', query.q);
    if (query.sort !== 'curated') params.set('sort', query.sort);
    keys.forEach((key) => { if (query[key].length) params.set(key, query[key].join(',')); });
    const state = params.toString();
    return `/archive/${id}${state ? `?${state}` : ''}`;
  };
  const reset = () => setQuery({ q:'',sort:'curated',category:[],period:[],themes:[],people:[],materials:[],techniques:[] });
  const optionValues = (key: (typeof keys)[number]) => [...new Set(records.flatMap((item) => Array.isArray(item[key]) ? item[key] as string[] : item[key] ? [item[key] as string] : []))];

  return <section aria-label="Каталог предметов">
    <div className="catalog-controls">
      <SearchField className="search-form" aria-label="Поиск по архиву" value={query.q} onChange={(q) => setQuery({ q })}>
        <Label className="visually-hidden">Поиск по архиву</Label>
        <Input className="archive-search" placeholder="Название, человек или описание" />
        <Button type="button" aria-label="Найти в архиве"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.4" stroke="currentColor" strokeWidth="1.8"/><path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg></Button>
      </SearchField>
      <DialogTrigger isOpen={open} onOpenChange={setOpen}>
        <Button className="filter-open"><span>Фильтры</span><span className="filter-count" hidden={!activeCount}>{activeCount}</span><span className="arrow" aria-hidden="true">↗</span></Button>
        <Modal isDismissable className="filter-backdrop is-open">
          <Dialog className="filter-panel is-open" aria-labelledby="archive-filter-title">
            <div className="filter-panel-head"><h2 id="archive-filter-title">Фильтры</h2><Button className="filter-close" onPress={() => setOpen(false)} aria-label="Закрыть фильтры">×</Button></div>
            <div className="filter-actions"><Button className="reset-button" onPress={reset}>Сбросить всё</Button></div>
            <div id="facetGroups">
              {keys.map((key) => <CheckboxGroup key={key} className="facet-group" value={query[key]} onChange={(values) => setQuery({ [key]: values } as Partial<typeof query>)}>
                <Label className="facet-title">{facets[key]}</Label>
                <div className="facet-options">{optionValues(key).map((value) => <Checkbox key={value} value={value} className="facet-option"><span className="checkbox-box" aria-hidden="true"/>{value}</Checkbox>)}</div>
              </CheckboxGroup>)}
            </div>
            <div className="filter-panel-foot"><Button className="show-results" onPress={() => setOpen(false)}>Показать {results.length} предметов</Button></div>
          </Dialog>
        </Modal>
      </DialogTrigger>
      <label className="sort-wrap" htmlFor="sortSelect">Порядок<select id="sortSelect" value={query.sort} onChange={(e) => setQuery({ sort: e.target.value })}><option value="curated">По категориям</option><option value="az">По названию</option><option value="za">В обратном порядке</option></select></label>
    </div>
    
    <div className="search-examples" aria-label="Примеры поиска">
      <button type="button" onClick={() => setQuery({q:'зонт от солнца'})}>Зонт от солнца</button>
      <button type="button" onClick={() => setQuery({q:'одежда поверх сарафана'})}>Одежда поверх сарафана</button>
      <button type="button" onClick={() => setQuery({q:'машинка для детей'})}>Машинка для детей</button>
      <button type="button" onClick={() => setQuery({themes:['Народный костюм']})}>Народный костюм ↗</button>
      <button type="button" onClick={() => setQuery({themes:['Портновское дело']})}>Портновское дело ↗</button>
    </div>
    <div className="catalog-meta"><p aria-live="polite">{isLoading && !data ? 'Загружаем архив…' : error ? 'Не удалось загрузить архив.' : `${results.length} предметов`}</p><div className="selected-filters" aria-label="Выбранные фильтры">{keys.flatMap((key) => query[key].map((value) => <span className="selected-filter" key={`${key}-${value}`}>{value}<Button aria-label={`Убрать фильтр ${value}`} onPress={() => setQuery({ [key]: query[key].filter((v) => v !== value) } as Partial<typeof query>)}>×</Button></span>))}</div></div>
    {isLoading && !data && <p className="archive-note" role="status">Загружаем архив…</p>}
    {error && <div className="empty-state" role="alert"><h2>Не удалось загрузить архив</h2><p>{records.length ? 'Показываем ранее загруженные предметы. Проверьте соединение и повторите загрузку.' : 'Проверьте соединение и попробуйте ещё раз.'}</p><Button className="text-action" onPress={() => void mutate()}>Повторить <span>↻</span></Button></div>}
    {!isLoading && !error && data?.length === 0 && <div className="empty-state"><h2>Архив пока пуст</h2><p>Предметы появятся здесь после загрузки каталога.</p></div>}
    {!isLoading && data?.length && results.length > 0 && <div className="object-grid">{results.map((item, index) => <article className={`object-card${item.archiveImage ? ' accent' : ' photo'}`} key={item.id} data-object={item.id}>
      <Link href={archiveItemHref(item.id)} className="object-visual"><img src={imagePath(item.archiveImage||item.image)} alt={item.title} loading={index < 4 ? 'eager' : 'lazy'} /></Link>
      <div className="object-copy"><h2><Link href={archiveItemHref(item.id)}>{item.title}</Link></h2><p className="object-category">{item.category}</p><p className="object-year">{item.period || item.date}</p>{item.kind && <span className="object-kind">{item.kind}</span>}</div>
      <Link href={archiveItemHref(item.id)} className="object-link" aria-label={`Открыть предмет «${item.title}»`}>↗</Link>
    </article>)}</div>}
    {!isLoading && !error && data?.length && results.length === 0 && <div className="empty-state"><h2>По этому запросу ничего не нашлось</h2><p>Попробуйте изменить запрос или фильтры.</p><Button className="text-action" onPress={reset}>Сбросить поиск <span>↗</span></Button></div>}
    <p className="archive-note">Данные архива публикуются по материалам музея. Сведения о датировке, происхождении и атрибуции приводятся в том виде, в котором они указаны в описании предмета.</p>
  </section>;
}


