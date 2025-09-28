import React, { useState } from 'react'

const RandomNumberGenerator = () => {



    const [number , setNumber]  = useState(() => Math.floor(Math.random() * 100) )

    const handleClick = () => {
        const newNumber = Math.floor(Math.random() * 100)

        setNumber(newNumber)
    }
  return (
    <div className='h-full flex flex-col items-center justify-center gap-5 '>
        <h1> Generated Number: {number}</h1>
        <button onClick={handleClick} className='border font-semibold p-2 rounded-md'>Generate Random Number</button>   
    </div>
  )
}

export default RandomNumberGenerator
