'use client';

import { useMemo, useState, type CSSProperties, type PointerEvent } from 'react';
import Link from 'next/link';
import useSWR from 'swr';

type EventItem={id:string;title:string;type:string;image:string;about?:string;dates:string[];demoPrice?:number;duration?:string};
const EMPTY_EVENTS:EventItem[]=[];
const imagePath=(src:string)=>src.startsWith('/')?src:`/${src}`;
const dateLabel=(value:string)=>new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',timeZone:'Europe/Moscow'}).format(new Date(value));

export function EventsClient() {
  const {data,error,isLoading,mutate}=useSWR<EventItem[]>('/api/events');
  const events=data??EMPTY_EVENTS;
  const [type,setType]=useState('');
  const [period,setPeriod]=useState('upcoming');
  const [preview,setPreview]=useState<{src:string;x:number;y:number}|null>(null);
  const types=[...new Set(events.map(e=>e.type))].sort((a,b)=>a.localeCompare(b,'ru'));
  const visible=useMemo(()=>events.filter(e=>!type||e.type===type).filter(e=>period==='all'||e.dates.length===0||e.dates.some(d=>new Date(d)>=new Date())),[events,type,period]);
  const setPointerPreview=(event:PointerEvent<HTMLElement>,src:string)=>{
    if(event.pointerType==='touch')return;
    const width=Math.min(340,window.innerWidth*.25),height=224,margin=18;
    let x=event.clientX+22,y=event.clientY+18;
    if(x+width>window.innerWidth-margin)x=event.clientX-width-18;
    if(y+height>window.innerHeight-margin)y=event.clientY-height-18;
    setPreview({src:imagePath(src),x:Math.max(margin,Math.min(window.innerWidth-width-margin,x)),y:Math.max(margin,Math.min(window.innerHeight-height-margin,y))});
  };
  const reset=()=>{setType('');setPeriod('all')};
  return <>
    <Link className="crumb" href="/">← Главная</Link>
    <div className="heading"><h1>СОБЫТИЯ</h1><p>Экскурсии, мастер-классы и встречи в Музее Ламановой</p></div>
    <div className="filters">
      <details className="filter-group"><summary><span>Формат</span><strong>{type||'Все форматы'}</strong><i aria-hidden="true"/></summary><div className="filter-options" role="group" aria-label="Формат события">{['',...types].map(value=><button className="filter-option" type="button" aria-pressed={value===type} key={value||'all'} onClick={e=>{setType(value);e.currentTarget.closest('details')?.removeAttribute('open')}}>{value||'Все форматы'}</button>)}</div></details>
      <details className="filter-group"><summary><span>Период</span><strong>{period==='all'?'Все даты':'Ближайшие'}</strong><i aria-hidden="true"/></summary><div className="filter-options" role="group" aria-label="Период событий">{[['upcoming','Ближайшие'],['all','Все даты']].map(([value,label])=><button className="filter-option" type="button" aria-pressed={period===value} key={value} onClick={e=>{setPeriod(value);e.currentTarget.closest('details')?.removeAttribute('open')}}>{label}</button>)}</div></details>
      <p className="result" role="status">{isLoading&&!data?'Загружаем события…':error?'Не удалось загрузить события.':`Событий: ${visible.length}`}</p>
    </div>
    <div className="list">
      {isLoading&&!data&&<p className="empty" role="status">Загружаем события…</p>}
      {error&&<div className="empty" role="alert"><p>{events.length?'Показываем ранее загруженные события. Обновить список?':'Не удалось получить список событий. Проверьте соединение и попробуйте ещё раз.'}</p><button className="plain-link" type="button" onClick={()=>void mutate()}>Повторить ?</button></div>}
      {!isLoading&&!error&&data?.length===0&&<p className="empty" role="status">Событий пока нет.</p>}
      {data && data.length > 0 && visible.map(event=><article className="event-row" key={event.id} onPointerEnter={e=>setPointerPreview(e,event.image)} onPointerMove={e=>preview&&setPointerPreview(e,event.image)} onPointerLeave={()=>setPreview(null)}>
        <div className="event-row-layout">
          <div className="event-row-title"><h2>{event.title}</h2><p>{event.type}{event.duration?` · ${event.duration}`:''}</p></div>
          <div className="event-row-dates">{event.dates.slice(0,3).map(date=><time key={date} dateTime={date}>{dateLabel(date)}</time>)}{event.dates.length>3&&<span>Ещё сеансов: {event.dates.length-3}</span>}</div>
          <div className="event-row-end"><Link className="event-row-action" href={`/events/${event.id}`}>Записаться <span className="link-arrow" aria-hidden="true">↗</span></Link></div>
        </div>
      </article>)}
      {data && data.length > 0 && !visible.length && !error &&<p className="empty">На этот период событий выбранного формата нет. <button className="plain-link" type="button" onClick={reset}>Показать все события</button></p>}
    </div>
    {preview&&<figure className="event-cursor-preview cursor-photo is-visible" aria-hidden="true" style={{'--preview-x':`${preview.x}px`,'--preview-y':`${preview.y}px`} as CSSProperties}><img src={preview.src} alt=""/></figure>}
  </>;
}


