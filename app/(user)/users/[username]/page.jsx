import React from 'react'

const page =async  (props) => {
  let username = await props.params
  console.log(username);
  console.log(props);
  
  
  return (
    <div>  dynomic users page {username.username} </div>
  )
}

export default page