
import React from 'react'

const page = async (props) => {
    const searchParams =  await props.searchParams
    const userName = await searchParams.name 

    const res = await fetch(`https://api.genderize.io/?name=${userName}`)
    const data = await res.json()
    console.log(data);


    /// i dont know how it use can remove 
    await new Promise((resolve) => {
        setTimeout(()=>{
            resolve()

        }, 3000)

    })
    
  return (
    <div>fetcha data page
        <h1> data fetching result is : <br /> {data.name}</h1>
        <h1> data fetching result : probability is :  {data.probability * 100}</h1>
    </div>
  )
}

export default page



// import React from 'react'
// import { useSearchParams } from 'next/navigation'


// const page =  (props) => {
//     const searchParams =   useSearchParams()
//     const userName =  searchParams.get('name')
//     console.log(userName);
    

//     // const res = await fetch(`https://api.genderize.io/?name=${userName}`)
//     // const data = await res.json()
//     // console.log(data);
    
//   return (
//     <div>fetcha data page
//         {/* <h1> data fetching result is : <br /> {data.name}</h1>
//         <h1> data fetching result : probability is :  {data.probability * 100}</h1> */}
//     </div>
//   )
// }

// export default page