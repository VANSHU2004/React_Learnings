import React from 'react'

const Counter = ({counter , setCounter}) => {
  return (
    <div className='h-screen w-screen flex items-center justify-center'>

        <button onClick={()=> setCounter(counter+1)} className='border rounded-full p-2 mr-2'>
            +
        </button>
            {counter}
        <button disabled = {counter === 0 } onClick={()=> setCounter(counter-1)} className={`border rounded-full ${counter ===0 ? 'cursor-not-allowed':''} p-2 ml-2`}>
            -
        </button>
      
    </div>
  )
}

export default Counter
