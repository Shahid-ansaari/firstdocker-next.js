import { NextResponse } from 'next/server';
import { getAllPersons } from '@/app/lib/person';
// import { checkDbConnection } from '@/lib/db-check';
// import { checkDbConnection } from '@/app/lib/db-check';

export async function GET() {
  const data= await getAllPersons();
  console.log(data);
  
  return NextResponse.json(data);
}