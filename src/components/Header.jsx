import React from 'react'

const Header = () => {
  return (
    <header className='flex justify-between items-center p-4 bg-gray-500 h-[10%]'>

        <h1>Welcome to my Website!</h1>
        <nav className='flex gap-15 items-center'>
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#" className='mr-8'>Contact</a>
        </nav>
      
    </header>
  )
}

export default Header
