import { NextResponse } from 'next/server';

import { getAllUser } from '@/app/lib/user';
// import { checkDbConnection } from '@/lib/db-check';
// import { checkDbConnection } from '@/app/lib/db-check';

export async function GET() {
  const data= await getAllUser();
  console.log(data);
  
  return NextResponse.json(data);
}