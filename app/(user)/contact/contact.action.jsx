// // app/contact/actions.js
// 'use server'

//  // Import Prisma client
// import prisma from '../../lib/prisma';

// // Action function to handle form submission
// export async function submitContactForm(data) {
//   const { name, email, message } = data;

//   try {
//     // Save the contact form data into the database
//     const newContact = await prisma.Contact.create({
//       data: {
//         name,
//         email,
//         message,
//       },
//     });

//     return { status: 'success', newContact };
//   } catch (error) {
//     console.error(error);
//     return { status: 'error', message: 'Failed to save contact form data.' };
//   }
// }


// 'use server'

// // import { prisma } from '@/lib/prisma'
// import prisma from '@/app/lib/prisma'

// export async function submitContactForm(formData) {
//   const name = formData.get('name')
//   const email = formData.get('email')
//   const message = formData.get('message')

//   await prisma.contact.create({
//     data: {
//       name,
//       email,
//       message,
//     },
//   })
// }



'use server'

import prisma from '@/app/lib/prisma'
// import { redirect } from 'next/navigation'


export async function submitContactForm(prevState, formData) {
  
  const name = formData.get('name')
  const email = formData.get('email')
  const message = formData.get('message')

  await prisma.contact.create({
    data: {
      name,
      email,
      message,
    },
  })

  // redirect('/')
}
