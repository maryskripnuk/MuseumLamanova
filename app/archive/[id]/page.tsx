import fs from 'node:fs';
import path from 'node:path';
import { getRecords, getRecord } from '@/lib/records';
import { RecordDetail } from '@/components/RecordDetail';
import { SiteHeader, SiteFooter } from '@/components/SiteShell';
import { notFound } from 'next/navigation';
export function generateStaticParams(){return getRecords().map((record)=>({id:record.id}));}
export async function generateMetadata({params}:{params:Promise<{id:string}>}){const {id}=await params;const item=await getRecord(id);return {title:item?.title?`${item.title} — Архив музея Ламановой`:'Экспонат'};}
export default async function ObjectPage({params}:{params:Promise<{id:string}>}){
  const {id}=await params;
  const item=await getRecord(id);
  if(!item)notFound();
    const css=fs.readFileSync(path.join(process.cwd(),'public','archive-detail.css'),'utf8')+`\n.detail-title-row{display:flex;align-items:flex-start;gap:12px}.detail-title-row h1{flex:1;min-width:0;overflow-wrap:anywhere}.copy-page-link{flex:none;width:28px;height:28px;display:grid;place-items:center;margin-top:9px;padding:0;border:0;background:transparent;color:var(--mint);cursor:pointer;opacity:.72}.copy-page-link svg{width:17px;height:17px}.copy-page-link:hover{color:var(--paper);opacity:1}.copy-status{display:block;min-height:1em;color:var(--mint);font-size:12px}.detail-back{display:inline-flex;margin:12px 0 18px;color:var(--mint);font:500 16px/1.3 var(--body);text-decoration:none}.detail-back:hover{color:var(--paper)}.detail-event .detail-event-copy .detail-book{display:inline-flex;align-items:center;gap:12px;margin-top:8px;padding:0;border:0;background:transparent;color:var(--mint);font:400 clamp(31px,4.4vw,48px)/1 var(--heading);text-transform:uppercase}.detail-event .detail-event-copy .detail-book:hover{background:transparent;color:var(--paper)}.detail-book span{font:400 .9em/1 var(--body)}\n`;
  return <><style dangerouslySetInnerHTML={{__html:css}}/><SiteHeader active="archive"/><RecordDetail id={id} initialItem={item} backHref="/archive"/><SiteFooter/></>;
}

