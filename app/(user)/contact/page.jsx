'use client'
// // app/contact/page.jsx
// import { submitContactForm } from "./contact.action";

// export default function ContactPage() {
//   return (
//     <div>
//       <h1>Contact Us</h1>
//       <form action={submitContactForm}>
//         <div>
//           <label htmlFor="name">Name:</label>
//           <input
//             type="text"
//             id="name"
//             name="name"
//             required
//           />
//         </div>
//         <div>
//           <label htmlFor="email">Email:</label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             required
//           />
//         </div>
//         <div>
//           <label htmlFor="message">Message:</label>
//           <textarea
//             id="message"
//             name="message"
//             required
//           />
//         </div>
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }



import { submitContactForm } from './contact.action'
import { useActionState } from 'react'


export default function ContactPage() {
  
  const [state, formAction, isPending] = useActionState(submitContactForm, null );
  return (
    // <form action={submitContactForm} className=' flex flex-col gap-5 mt-20'>
    <form action={formAction} className=' flex flex-col gap-5 mt-20'>
      <input name="name" placeholder="Name" required  className=' border-2'/>
      <input name="email" type="email" placeholder="Email" required className=' border-2' />
      <textarea name="message" placeholder="Message" required  className=' border-2'/>
      <button type="submit"
      disabled={isPending} 
      className=' border-2'>
        {
          isPending ? <span> Loading...</span> : <span>Send Massage</span>
        
          
          
          
        }
      </button>
    </form>

  )
}
