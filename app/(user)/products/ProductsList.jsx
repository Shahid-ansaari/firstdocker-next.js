"use client"
import React from 'react'
import { useSearchParams } from 'next/navigation'

const ProductsList = () => {
    const serchparams = useSearchParams();
    const page = serchparams.getAll("page")
    const category = serchparams.get("category")
    console.log( " inside productlist ", serchparams);
    console.log(page, category);
    
    
  return (
    <div>
        ProductsList
    </div>
  )
}

export default ProductsList