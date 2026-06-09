import React from 'react'
import ProductsList from './ProductsList';

const ProductPage = async  ( props) => {
     const searchParams = await props.searchParams
    console.log("outer serch ",   searchParams);

    const category = searchParams.category || "all"
    const price  = searchParams.price || "1rs"
    const id  = searchParams.id
    
  return (
    <div>
        <h1>
            <ProductsList/>
            serchparams :
            category:{category}, price:{price} and id : {id}
        </h1>
    </div>
  )
}

export default ProductPage