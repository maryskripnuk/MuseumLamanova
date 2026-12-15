import { NextResponse } from 'next/server';
import { getRecords } from '@/lib/records';

export async function GET() {
  return NextResponse.json(getRecords(), { headers: { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' } });
}
