import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader, SiteFooter } from '@/components/SiteShell';
import { EventRegistrationForm } from '@/components/EventRegistrationForm';
import { getEvent, getEvents } from '@/lib/events';

const imagePath=(src:string)=>src.startsWith('/')?src:`/${src}`;
const formatDate=(value:string)=>new Intl.DateTimeFormat('ru-RU',{dateStyle:'long',timeStyle:'short',timeZone:'Europe/Moscow'}).format(new Date(value));
const audienceFor=(type:string)=>{
  if(type==='Мастер-класс') return 'Подойдёт тем, кто хочет познакомиться с техникой и попробовать её на практике.';
  if(type==='Экскурсия') return 'Для посетителей, которым интересны история костюма и музейное собрание.';
  if(type==='Лекция') return 'Для всех, кто хочет больше узнать об истории моды и костюма.';
  if(type==='Музейная программа') return 'Для посетителей, которым нравится узнавать историю через задания и обсуждение.';
  return 'Для посетителей музея, интересующихся историей моды и костюма.';
};

export function generateStaticParams(){return getEvents().map(event=>({id:event.id}));}
export async function generateMetadata({params}:{params:Promise<{id:string}>}){const {id}=await params;const event=getEvent(id);return {title:event?`${event.title} — События музея Ламановой`:'Событие'};}
export default async function EventPage({params}:{params:Promise<{id:string}>}){
  const {id}=await params;const event=getEvent(id);if(!event)notFound();
  const root=path.join(process.cwd(),'public');
    const css=(fs.readFileSync(path.join(root,'events.css'),'utf8')+fs.readFileSync(path.join(root,'event-photo.css'),'utf8')).replaceAll('url(assets/','url(/assets/')+`\n.event-gallery{display:grid;align-content:start;gap:12px}.event-gallery .photo{margin:0}.event-about{display:grid;gap:8px;margin-top:24px}.event-about h2{margin:14px 0 0;font:400 clamp(26px,3vw,38px)/1 var(--display)}.event-about ul{margin:0;padding-left:20px;color:var(--dim)}.event-about li{margin:5px 0}.booking-form,.payment-form{display:grid;gap:16px;align-content:start}.booking-form label,.payment-form label{display:grid;gap:7px}.booking-form input,.booking-form select,.payment-form input:not([type=checkbox]):not([type=radio]){width:100%;min-height:48px;padding:10px 12px;border:1px solid #536e64;border-radius:0;background:#0a100e;color:var(--paper)}.booking-form input:focus,.booking-form select:focus,.payment-form input:focus{outline:2px solid var(--teal-light);outline-offset:2px}.booking .action,.detail .action{display:inline-flex;align-items:center;gap:18px;width:max-content;max-width:100%;min-height:0;margin:20px 0 0;padding:0;border:0;background:transparent;color:var(--teal-light);font:400 clamp(34px,5vw,58px)/1 var(--display);letter-spacing:.015em;text-transform:uppercase;text-decoration:none}.booking .action:hover,.detail .action:hover{background:transparent;color:var(--paper);transform:translateY(-2px)}.booking .action:disabled{opacity:.42}.booking .action .link-arrow,.detail .action .link-arrow{font:400 .9em/1 var(--body);transition:transform .2s ease}.booking .action:hover .link-arrow,.detail .action:hover .link-arrow{transform:translate(4px,-4px)}.booking .field-error{display:block;color:#f0b5aa;font-size:13px}.booking .field-error:empty{display:none}.booking .payment-methods{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px;align-items:center}.booking .payment-choice{display:flex;flex-wrap:wrap;gap:12px 24px;margin:0;padding:12px 0;border:0;border-top:1px solid #536e64}.booking .payment-choice legend{padding-right:14px;color:var(--dim)}.booking .payment-choice label{display:flex;align-items:center;gap:8px}.booking .payment-choice input[type=radio]{width:16px;min-height:16px;margin:0;accent-color:var(--teal-light)}.booking .payment-card{display:grid;gap:12px}.booking .payment-fields{display:grid;grid-template-columns:1fr 1fr;gap:12px}.booking .payment-qr{margin:0;text-align:center;color:var(--dim);font-size:12px}.booking .payment-qr img{width:112px;height:112px;object-fit:contain;clip-path:none}.booking .payment-test{display:flex;align-items:center;gap:9px}.booking .payment-test input{width:16px;min-height:16px;accent-color:var(--teal-light)}.booking .payment-back{width:max-content;padding:0;border:0;background:none;color:var(--dim);text-align:left}.booking .payment-back:hover{color:var(--paper)}.booking .total{display:flex;justify-content:space-between;margin:8px 0 0}.booking .order-summary{margin:0;color:var(--paper);font-size:15px}.booking .payment-result{display:grid;gap:18px;align-content:start}.booking .payment-result p{max-width:48ch;color:var(--paper)}.booking .field-error:empty{display:none}@media(max-width:620px){.booking .payment-methods{grid-template-columns:1fr}.booking .payment-qr{justify-self:start}.booking .action{font-size:clamp(30px,9vw,44px)}}.booking .action{width:max-content;min-height:0;margin:12px 0 0;padding:0;border:0;background:transparent;color:var(--teal-light);font:400 clamp(23px,2.4vw,32px)/1 var(--display);letter-spacing:.015em;text-transform:uppercase}.booking .action:hover{border:0;background:transparent;color:var(--paper)}.booking .action .link-arrow{font:400 .9em/1 var(--body);color:var(--teal-light)}@media(max-width:620px){.booking .action{font-size:23px}}.booking form .action{display:inline-flex;justify-content:flex-start;width:max-content;max-width:100%;min-height:0;margin:12px 0 0;padding:0;border:0;background:transparent;color:var(--teal-light);font:400 clamp(23px,2.4vw,32px)/1 var(--display);letter-spacing:.015em;text-align:left;text-transform:uppercase;text-decoration:none;box-shadow:none}.booking form .action:hover,.booking form .action:active{border:0;background:transparent;color:var(--paper);text-decoration:none}.booking form .action:focus-visible{outline:0;text-decoration:underline;text-underline-offset:7px}.booking form .action .link-arrow{font:400 .9em/1 var(--body);color:var(--teal-light)}\n`;
  const pictures=[event.image,...(event.photos||[])];
  return <><style dangerouslySetInnerHTML={{__html:css}}/><SiteHeader active="events"/><main className="wrap">
    <Link className="crumb" href="/events">← Все события</Link>
    <article>
      <div className="detail">
        <div className="event-gallery">{pictures.map((src,index)=><figure className="photo" key={src}><img src={imagePath(src)} alt={`${event.title}, фото ${index+1}`} /></figure>)}</div>
        <div><p className="meta">{[event.type,event.duration].filter(Boolean).join(' · ')}</p><h1>{event.title}</h1><p>{event.about}</p>
          <section className="event-about"><h2>Что будет</h2><p>{event.about}</p><h2>Для кого</h2><p>{audienceFor(event.type)}</p>{event.dates.length>0&&<><h2>Даты</h2><ul>{event.dates.map(date=><li key={date}>{formatDate(date)}</li>)}</ul></>}</section>
        </div>
      </div>
      <EventRegistrationForm dates={event.dates} price={event.demoPrice}/>
    </article>
  </main><SiteFooter/></>;
}

