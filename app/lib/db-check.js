// import { prisma } from './prisma';
// import { prisma } from './db';
// import { prisma } from './prisma';
import prisma from './prisma';

export async function checkDbConnection() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log('✅ Database connection successful');
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  }
}
