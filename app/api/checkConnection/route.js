// import { NextResponse } from 'next/server'; // Import NextResponse
// // import { testConnection } from '../../lib/db';
// import { getAllPersons } from '../../lib/db';

// export async function GET() {
//   // const connectionSuccessful = await testConnection();

//   if (connectionSuccessful) {
//     const persons = await getAllPersons();
//     console.log(persons);

//     return NextResponse.json({ message: 'Database connection is successful!',persons }, { status: 200 });
//   } else {
//     return NextResponse.json({ message: 'Failed to connect to the database' }, { status: 500 });
//   }

// }

import { NextResponse } from "next/server";
import { getAllPersons } from "@/app/lib/person";

export async function GET() {
  
  try {
    const persons = await getAllPersons();
    return NextResponse.json(persons);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch persons" },
      { status: 500 }
    );
  }
}
