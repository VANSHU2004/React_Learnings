// import React from 'react'
// import Header from './components/Header'
// import Footer from './components/Footer'
// import MainComponent from './components/MainComponent'
// import WelcomeMessage from './components/WelcomeMessage'
import { useState } from 'react'
import Greeting from './components/Greeting'
import Greetings from './components/Greetings'
import JSXRules from './components/JSXRules'
import Person from './components/Person'
import Product from './components/Product'
import ProductInfo from './components/ProductInfo'
import ProductList from './components/ProductList'
import UserList from './components/UserList'
import UserStatus from './components/UserStatus'
import Weather from './components/Weather'
import Counter from './components/Counter'
import RandomNumberGenerator from './components/RandomNumberGenerator'



const App = () => {

  const [counter , setCounter] = useState(0)

  return (
    <div className='h-screen w-screen text-2xl font-bold'>
      {/* <OTPLogin/> */}
      {/* Challenge 1 */}
      {/* <Header />
      <MainComponent/>
      <Footer /> */}

      {/* Challenge 2 */}
      {/* <WelcomeMessage /> */}

      {/* CHallenge 3- JSX rules */}
      {/* <JSXRules /> */}

      {/* Challenge-4 Using dynamic expressions */}
      {/* <Greetings />
      <ProductInfo /> */}

      {/* Challenge 5 - Rendering lists in React */}
      {/* <UserList />
      <ProductList /> */}

      {/* Challenge 6 - Props usage in React(with destructuring) */}
      {/* <Person
      name = "Atul"
      age = {25}      
      />

      <Product
      name="Laptop"
      price={100}
      /> */}

      {/* We can also dend props by manually closing the components Like 
      <Card>
        <h1> Hello card 1 </h1>
        <p> This is the content for card 1 </p>

      </Card>

      and in card component we can access it by just  using {children} and then just direnctly render it in the return 

      return (
        <main> {children} </main>
      )
      */}

      {/* Challenge 7- Conditional rendering */}

      {/* <Weather 
      temperature={23}
      />

      <UserStatus 
      isLoggedIn={true}
      isAdmin={false}
      />

      <Greeting
      timeOfDay= "night"
      /> */}

      {/* Challenge 8 - Counter using state and props */}
      {/* <Counter
      counter={counter}
      setCounter={setCounter}
      /> */}


      {/* Challenge 9 - Generating a random number using state */}
      <RandomNumberGenerator />
      
    </div>
  )
}

export default App



// import React, { use, useState } from 'react';
// import Card from './components/Card';


// function App(){
//   // const [val , setVal] = useState({name:'Atul', age:21});

//   const [val, setVal] = useState([
//     {name: 'Atul', age: 21},
//     { name: ' Saklani' , age:22}, 
//     {name: 'Ayush', age: 23},]);



  




//   return (

    // Array Addition II

    // <div className='p-10'>
    //   {val.map(item => 
    //   <div>
    //   <h1>{item.name}</h1>
    //   <h2>{item.age}</h2>
    //   </div>
    // )}

    //   <button onClick={() => setVal(()=> val.map(item => item.name === 'Atul' ? ({name:'Atul', age: 22}) : item  ))} 
    //   className='px-2 py-1 text-xs bg-blue-600 text-white rounded-md cursor-pointer'>
    //      click
    //   </button>

    // </div>

    // Array Addition I

    // <div>
    //   {val.map(item => <h1>{item}</h1>)}

    //   <button onClick={() => setVal([...val , 7])}
    //   className='px-2 py-1 cursor-pointer text-xs text-white bg-blue-500 rounded-md'>click</button>
    // </div>



    // <div>

    //   {val.map(item => 
    //     <h1>{item}</h1>
    //   )}

    //   <button onClick={() => setVal(()=> val.filter((item , index) => item%2 != 0))}
    //   className='px-2 py-1 text-xs bg-blue-600 text-white rounded-md cursor-pointer' >
    //     Click me

    //   </button>
    // </div>

    // <div>
    //   {val.map(item => 
    //   <h1>{item}</h1>

    //   )}


    //   <button onClick={() => setVal(()=>val.filter((item, index)=> index!= val.length-1)) }
    //   className='px-2 py-1 text-xs bg-blue-600 text-white rounded-md cursor-pointer' >
    //     click
    //   </button>
    // </div>

    // <div className='p-5'>
    //   {val.map(item => <h1>{item}</h1>
    //   )}

    //   <button onClick={()=>setVal(()=>{
    //     return val.filter((item , index) => index != val.length-1) 
    //   })} className='px-2 py-1 text-xs bg-blue-600 text-white rounded-md cursor-pointer'>click</button>

    // </div>

    

    // <div>
    //   <button onClick={()=> setVal({
    //     ...val , gender: 'Male'
    //     })}>Click</button>
    // </div>
    
    // Mastering useState() part II



    // Mastering useState()
    // <div className='p-4'>
    //   <h1>name: {val.name}</h1>
    //   <h2>Banned: {val.isBanned.toString()}</h2>
    //   <button onClick={ () => setVal( { ...val, isBanned: !val.isBanned })}
    //     className = {
    //       `px-2 py-1 text-xs text-white ${
    //         val.isBanned ? 'bg-blue-600': 'bg-red-600'
    //         } cursor-pointer rounded-md`}
    //         >
    //     click me
    //   </button>
    // </div>



    // useState(Advanced)
    // <div className='p-4'>
    //   <h1>name: {val.name}</h1>
    //   <h2>banned: {val.isBanned.toString()}</h2>
    //   <button onClick={()=>setVal({...val, isBanned: !val.isBanned})} className='px-2 py-1 rounded-md text-white text-xs cursor-pointer bg-blue-500  '> change </button>
    // </div>


    // useState(Intermediate)
    // <div className='p-4'>
    //   <h1>{val}</h1>
    //   <button onClick={()=>setVal(prev=>prev+1)}  className='px-2 py-1 rounded-md cursor-pointer bg-blue-400 text-xs'>Change kro</button>

    // </div>

    // Usestate(Basics)
    // <div className='p-4'>
    //   <h1>{banned.toString()}</h1>
    //   <button onClick={()=>setBanned(!banned)} className='px-2 py-1 bg-blue-400 rounded-md text-xs cursor-pointer'>Click me</button>     
//     // </div>
//   );
  
// }

// export default App; 




