import React from 'react'

const Product = ({name , price}) => {
  return (
    <section>
        <h1>name: {name}</h1>
        <p>price: ${price}</p>
    </section>
  )
}

export default Product
