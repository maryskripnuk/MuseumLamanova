'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import useSWR from 'swr';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'yet-another-react-lightbox/styles.css';
import eventsData from '@/data/events.json';
import recordsData from '@/data/records.json';

type Item={id:string;title:string;category:string;image:string;period?:string;date?:string;desc?:string;detail?:string;source?:string;kind?:string;display?:string;photos?:[string,string][];themes?:string[];materials?:string[];techniques?:string[];[key:string]:unknown};
type EventItem={id:string;title:string;type:string;image:string;about?:string;dates:string[];demoPrice?:number;duration?:string};
const events=eventsData as EventItem[];
const imagePath=(src:string)=>/^https?:\/\//i.test(src)?src:`/${src.replace(/^\.?\/?/,'')}`;
function eventForItem(item:Item){
  const id=/Швейные машины|Приспособления для рукоделия/.test(item.category)?'tailors-table':item.category==='Утюги'?'jacket':'fashion-stories';
  return events.find(event=>event.id===id)||events[0];
}
const nextDate=(dates:string[])=>dates.find(date=>new Date(date)>=new Date());
const displayDate=(value:string)=>new Intl.DateTimeFormat('ru-RU',{dateStyle:'long',timeStyle:'short',timeZone:'Europe/Moscow'}).format(new Date(value));

export function RecordDetail({id,initialItem,backHref='/archive'}:{id:string;initialItem?:Item;backHref?:string}){
  const {data=[]}=useSWR<Item[]>('/api/records',{fallbackData:recordsData as unknown as Item[]});
  const item=data.find(r=>r.id===id)||initialItem;
  const [index,setIndex]=useState(-1);
  const [copied,setCopied]=useState(false);
  const [archiveHref,setArchiveHref]=useState(backHref);
  useEffect(()=>{
    setArchiveHref(`${backHref}${window.location.search}`);
  },[backHref]);
  const slides=useMemo(()=>item?[item.image,...(item.photos||[]).map(([src])=>src)].map(src=>({src:imagePath(src)})):[],[item]);
  if(!item)return <main className="wrap detail-spread"><p>Загружаем экспонат…</p></main>;
  const related=data.filter(record=>record.id!==item.id&&record.category===item.category).slice(0,3);
  const event=eventForItem(item);
  const date=nextDate(event.dates);
  const copyPageLink=async()=>{
    try{
      if(navigator.clipboard?.writeText) await navigator.clipboard.writeText(window.location.href);
      else {const input=document.createElement('textarea');input.value=window.location.href;input.style.position='fixed';input.style.opacity='0';document.body.append(input);input.select();document.execCommand('copy');input.remove();}
      setCopied(true);window.setTimeout(()=>setCopied(false),1800);
    }catch{setCopied(false)}
  };
  return <main className="wrap">
    <Link className="detail-back" href={archiveHref}>← Назад в архив</Link>
    <div className="detail-spread">
      <figure className="detail-figure">
        <div className="photo-stage"><button id="enlargePhoto" type="button" onClick={()=>setIndex(0)} aria-label="Открыть галерею предмета"><img src={imagePath(item.image)} alt={item.title}/><span aria-hidden="true">↗</span></button></div>
        {!!item.photos?.length&&<div className="photo-picks" aria-label="Фотографии предмета">{[item.image,...item.photos.map(([src])=>src)].map((src,i)=><button type="button" key={src} aria-label={`Открыть фото ${i+1}`} aria-pressed={i===0} onClick={()=>setIndex(i)}><img src={imagePath(src)} alt=""/></button>)}</div>}
      </figure>
      <div className="detail-copy"><p className="detail-category">{item.category}</p><div className="detail-title-row"><h1>{item.title}</h1><button className="copy-page-link" type="button" onClick={copyPageLink} aria-label={copied?'Ссылка скопирована':'Скопировать ссылку на предмет'} title={copied?'Ссылка скопирована':'Скопировать ссылку'}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.6"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v11A1.5 1.5 0 0 0 5.5 18H8" stroke="currentColor" strokeWidth="1.6"/></svg></button></div><p className="detail-date">{item.date||item.period||'Датировка не указана'}</p><p className="detail-description">{item.desc||item.detail||'Описание предмета из собрания музея.'}</p><span className="copy-status" aria-live="polite">{copied?'Ссылка скопирована':''}</span></div>
    </div>
    <section className="detail-research"><div className="detail-stories"><article className="detail-story"><h2>История предмета</h2><p>{item.detail||item.desc||'Материалы о предмете уточняются.'}</p></article>{(item.themes?.length||item.techniques?.length)&&<article className="detail-story"><h2>Контекст</h2><p>{[...(item.themes||[]),...(item.techniques||[])].join(' · ')}</p></article>}</div><aside className="detail-passport"><h2>Паспорт предмета</h2><dl><div><dt>Тип</dt><dd>{item.category}</dd></div><div><dt>Период</dt><dd>{item.period||item.date||'Не указан'}</dd></div><div><dt>Материал</dt><dd>{item.materials?.join(', ')||'Не указан'}</dd></div><div><dt>Техника</dt><dd>{item.techniques?.join(', ')||'Не указана'}</dd></div><div><dt>Экспонирование</dt><dd>{item.display||'Не подтверждено'}</dd></div><div><dt>Источник</dt><dd>{item.kind||'Музейный предмет'}</dd></div></dl></aside></section>
    {event&&<section className="detail-event" aria-label="Событие по теме предмета"><img src={imagePath(event.image)} alt={`Иллюстрация к событию «${event.title}»`}/><div className="detail-event-copy"><p className="detail-event-label">Событие по теме предмета</p><h2>{event.title}</h2><p className="detail-event-line">{event.about}</p>{date&&<p className="detail-event-line">Ближайшая дата: {displayDate(date)}</p>}<Link className="detail-button detail-book" href={`/events/${event.id}`}>Записаться <span aria-hidden="true">↗</span></Link></div></section>}
    {related.length>0&&<section className="detail-related"><h2>Похожие предметы</h2><div>{related.map(record=><Link key={record.id} href={`/archive/${record.id}`}><img src={imagePath(record.image)} alt=""/><span>{record.title} ↗</span></Link>)}</div></section>}
    <Lightbox open={index>=0} close={()=>setIndex(-1)} index={index} slides={slides} plugins={[Zoom]} on={{view:({index:i})=>setIndex(i)}}/>
  </main>;
}
