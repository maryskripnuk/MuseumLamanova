import fs from 'node:fs';
import path from 'node:path';
import { Suspense } from 'react';
import { ArchiveClient } from '@/components/ArchiveClient';
import { SiteHeader, SiteFooter } from '@/components/SiteShell';

export const metadata = { title: 'Архив музея Ламановой', description: 'Цифровой архив одежды, инструментов и аксессуаров.' };

export default function ArchiveRoute() {
  const root = path.join(process.cwd(), 'public');
  const css = (fs.readFileSync(path.join(root, 'archive-page.css'), 'utf8') + fs.readFileSync(path.join(root, 'archive-detail.css'), 'utf8') + `
.facet-group{padding:16px 0;border-bottom:1px solid #ffffff24}.facet-title{display:block;margin:0 0 8px;color:var(--mint);font-size:15px;font-weight:600}.facet-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}.facet-option{display:flex;align-items:center;gap:10px;min-height:40px;color:var(--quiet);font-size:13px}.facet-option input{accent-color:var(--mint)}.checkbox-box{display:inline-block;width:17px;height:17px;border:1px solid #81968e;flex:none}.facet-option[data-selected=true] .checkbox-box{background:var(--mint);box-shadow:inset 0 0 0 3px #111512}
`).replaceAll('url(assets/', 'url(/assets/');
  return <>
    <style>{css}</style>
    <SiteHeader active="archive" />
    <main className="wrap">
      <section id="catalog" aria-labelledby="archiveTitle">
        <section className="archive-intro"><h1 id="archiveTitle">Архив</h1></section>
        <Suspense fallback={<p>Загружаем архив…</p>}><ArchiveClient /></Suspense>
      </section>
    </main>
    <SiteFooter />
  </>;
}
