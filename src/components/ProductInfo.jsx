import React from 'react'

const ProductInfo = () => {

    const productInfo = {
        name: "Laptop",
        price: "$1200",
        availability: "In Stock"
    }
  return (
    <div>
        <h1>name: {productInfo.name}</h1>
        <h1>price: {productInfo.price}</h1>
        <h1>availability: {productInfo.availability}</h1>      
    </div>
  )
}

export default ProductInfo
