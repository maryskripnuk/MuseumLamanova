'use client';
import { SWRConfig } from 'swr';
export function SWRProvider({ children }: { children: React.ReactNode }) {
  return <SWRConfig value={{ fetcher: (url: string) => fetch(url).then((response) => { if (!response.ok) throw new Error('Не удалось загрузить данные'); return response.json(); }) }}>{children}</SWRConfig>;
}
