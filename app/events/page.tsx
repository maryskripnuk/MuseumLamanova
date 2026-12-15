import fs from 'node:fs';
import path from 'node:path';
import { SiteHeader, SiteFooter } from '@/components/SiteShell';
import { EventsClient } from '@/components/EventsClient';

export const metadata = { title: 'События — Музей Ламановой' };
export default function EventsPage() {
  const root = path.join(process.cwd(), 'public');
  const css = (fs.readFileSync(path.join(root, 'events.css'), 'utf8') + fs.readFileSync(path.join(root, 'event-photo.css'), 'utf8')).replaceAll('url(assets/', 'url(/assets/') + `
.event-row-action{color:var(--teal-text);font:500 18px/1.3 var(--display);letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;text-decoration:none}.event-row-action:hover{color:var(--paper)}.event-row-action .link-arrow{color:var(--teal-text)}.event-row-action:hover .link-arrow{transform:translate(4px,-4px)}
`;
  return <>
    <style dangerouslySetInnerHTML={{ __html: css }} />
    <SiteHeader active="events" />
    <main className="wrap" id="events"><EventsClient /></main>
    <SiteFooter />
  </>;
}
