import recordsJson from '@/data/records.json';

export type RecordItem = {
  id: string; title: string; category: string; period?: string; date?: string;
  image: string; source?: string; desc?: string; detail?: string; kind?: string;
  themes?: string[]; people?: string[]; materials?: string[]; techniques?: string[];
  photos?: [string, string][]; [key: string]: unknown;
};

export function getRecords() { return recordsJson as unknown as RecordItem[]; }
export async function getRecord(id: string) { return getRecords().find((record) => record.id === id); }
