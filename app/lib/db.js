// import { Pool } from "pg";
// import { PrismaClient } from '@prisma/client';
// const pool = new Pool({
//   user: 'postgres',
//   host: 'localhost',
//   database: 'persondb',
//   password: 'Shahid@#db123',
//   port: 5432,
// });


// /// Function to test the database connection
// export const testConnection = async () => {
//   try {
//     const res = await pool.query('SELECT NOW()');  // Simple query to check connection
//     console.log('Connection successful:', res.rows[0]);
//     return true;  // Connection successful
//   } catch (err) {
//     console.error('Error connecting to the database:', err);
//     return false;  // Connection failed
//   }
// };

// export const query = async (text, params) => {
//   const res = await pool.query(text, params);
//   return res;
// };

// const prisma = new PrismaClient();

// export const getAllPersons = async () => {
//   try {
//     const persons = await prisma.person.findMany();  // Fetch all persons
//     return persons;
//   } catch (err) {
//     console.error('Error fetching persons:', err);
//     throw new Error('Failed to fetch data from the database');
//   }
// };






// // import { PrismaClient } from '@prisma/client';

// // const prisma = new PrismaClient();

// // export const getAllPersons = async () => {
// //   try {
// //     const persons = await prisma.person.findMany();  // Fetch all persons
// //     return persons;
// //   } catch (err) {
// //     console.error('Error fetching persons:', err);
// //     throw new Error('Failed to fetch data from the database');
// //   }
// // };





// import { PrismaClient } from '@prisma/client';

// const globalForPrisma = globalThis;

// export const prisma =
//   globalForPrisma.prisma || new PrismaClient();

// if (process.env.NODE_ENV !== 'production') {
//   globalForPrisma.prisma = prisma;
// }