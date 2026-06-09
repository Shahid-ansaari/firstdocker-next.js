"use client"
import React from 'react'
import { use } from 'react'

const PagePost =  (props) => {
  let username =  use (props.params)
  console.log(username);
  // console.log(props);
  
  
  return (
    <div>  dynomic users page  with user id = {username.postId} and username = {username.username} </div>
  )
}

export default PagePost