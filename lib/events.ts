import events from '@/data/events.json';

export type EventItem = {
  id: string;
  title: string;
  type: string;
  image: string;
  photos?: string[];
  about?: string;
  dates: string[];
  demoPrice?: number;
  duration?: string;
  place?: string;
  [key: string]: unknown;
};

const items = events as EventItem[];
export function getEvents() { return items; }
export function getEvent(id: string) { return items.find((event) => event.id === id); }
