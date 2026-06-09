import { NextResponse } from 'next/server';
// import { checkDbConnection } from '@/lib/db-check';
import { checkDbConnection } from '@/app/lib/db-check';

export async function GET() {
  await checkDbConnection();
  return NextResponse.json({ status: 'ok' });
}
