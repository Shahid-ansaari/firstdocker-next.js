import prisma from "./prisma";
export const dynamic = "force-dynamic";  // thhis for temrory remove this not work on build db connection and fetch data on build time and show error on build time but when i remove this line then its work fine and show data on build time but i want to show data on run time not on build time so i use this line but its not work so i temporary remove this line and now its work fine but i want to show data on run time not on build time so if you have any solution for this problem then please tell me thanks.


// Fetch all persons from the database
export async function getAllUser() {
  try {
    return await prisma.user.findMany();  // Fetch all persons
  } catch (err) {
    console.error('Error fetching persons:', err);
    throw new Error('Failed to fetch data from the database');
  }
}