import prisma from "@/app/lib/prisma";
import { cache } from "react";
export const dynamic = "force-dynamic";  // thhis for temrory remove this not work on build db connection and fetch data on build time and show error on build time but when i remove this line then its work fine and show data on build time but i want to show data on run time not on build time so i use this line but its not work so i temporary remove this line and now its work fine but i want to show data on run time not on build time so if you have any solution for this problem then please tell me thanks.


// Return a list of `params` to populate the [slug] dynamic segment
export async function generateStaticParams() {
  const persons = await prisma.person.findMany({
  select: {
    id: true, // Only select the 'id' field
  },
});
// const result = await prisma.person.findUnique({
//   where: {
//     id: params.id, // Replace 'params.id' with the actual ID you're passing
//   },
//   select: {
//     id: true, // Only select the 'id' field
//   },
// });
}
 
// Multiple versions of this page will be statically generated
// using the `params` returned by `generateStaticParams`
// export default async function Page({
//   params,
// }: {
//   params: Promise<{ slug: string }>
// }) {
//   const { slug } = await params
//   // ...
// }

export default async function HomePage() {
  // const persons = await prisma.person.findMany();
  const persons = await getAllp();
  // console.log("fetching fatched");

  // try {
  //   const data = await fetch("http://localhost:3000/api/getalluser")
  //   const cdata = data.json()
  //   console.log(cdata);

  // } catch (error) {
  //   console.log(error);

  // }

  return (
    <main style={{ padding: "20px" }}>
      <h1>Person List</h1>

      {persons.length === 0 ? (
        <p>No data found</p>
      ) : (
        <ul>
          {persons.map((person) => (
            <li key={person.id}>
              {person.name} — {person.email}
            </li>
          ))}
        </ul>
      )}
      <PersonList persons={persons} />
    </main>
  );
}

const PersonList = async () => {
  // const persons = await prisma.person.findMany();
  const persons = await getAllp();

  // console.log("Fetching fatched ");
  return (
    <>
      <h1>Person List2</h1>

      <ul>
        {persons.map((person) => (
          <li key={person.id}>
            {person.name} — {person.email}
          </li>
        ))}
      </ul>
    </>
  );
};

const getAllp = cache(async () => {
  const persons = await prisma.person.findMany();
  console.log("fetching");

  return persons;
});
