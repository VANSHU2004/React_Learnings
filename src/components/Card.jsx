import React from 'react';

function Card(){

    // const data = [
    //     { image: "https://images.unsplash.com/photo-1633174524778-61a18ee54490?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGFtYXpvbnxlbnwwfHwwfHx8MA%3D%3D", name: "Amazon Basics", description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat dolores doloremque quis quo eius autem? Eum, autem quis. Officia, perspiciatis?", inStock: true },
    //     {image: "https://images.unsplash.com/photo-1627313433073-a98d074772e5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGFpbHklMjBvYmplY3RzfGVufDB8fDB8fHww" , name:" Daily Objects", description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat dolores doloremque quis quo eius autem? Eum, autem quis. Officia, perspiciatis?", inStock: true },
    //     {
    //         image:"https://images.unsplash.com/photo-1598649999298-3812df10c9ce?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXBwbGUlMjBkZXZpY2V8ZW58MHx8MHx8fDA%3D" , name: "Apple", description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat dolores doloremque quis quo eius autem? Eum, autem quis. Officia, perspiciatis?", inStock: false },
        
    // ]

    // return (
    //     <div className='w-full h-screen bg-blue-500 flex justify-center items-center gap-10'>
    //         {data.map((elem,index)=>(
    //             <div key={index} className='w-70 bg-blue-100 rounded-md overflow-hidden shadow-lg'>
    //             <div className='w-full h-32 bg-blue-300'>
    //                 <img className='w-full h-full object-cover' src={elem.image} alt="" />
    //             </div>
    //             <div className='w-full px-3 py-4'>
    //                 <h2 className='font-semibold'>{elem.name}</h2>
    //                 <p className='text-xs mt-4'>{elem.description}</p>
    //                 <button className = {`px-4 py-1 text-xs ${elem.inStock?'bg-sky-600': 'bg-red-500'} rounded-md text-zinc-100 mt-3 cursor-pointer`} >
    //                     {elem.inStock ? "In Stock": "Out of Stock"}
    //                 </button>
    //             </div>
                
    //         </div>

    //         ))}
    //     </div>
    
    // );

    // const data=[
    //     {
    //         name:'Kalank',
    //         description:"This song is sung by Arijit Singh"
    //     },
    //     {
    //         name:'Chahun mai ya na',
    //         description: "This song is from the movie Ashiqui 2"
    //     },
    //     {
    //         name:'Tujhe Sochta hun',
    //         description: "This song is sung by KK"
    //     }

    // ];

    // const handleClickDownload = ()=>{alert('Download started')};



    return (
        // <div className='w-full h-screen bg-zinc-300 flex flex-col items-center justify-center gap-4'>

        //     {/* {data.map((elem,index)=>(
        //         <div key={index} className='w-90 bg-zinc-100 px-3 py-2 rounded-md' >
        //         <h2 className='font-semibold'> {elem.name} </h2>
        //         <p className='text-xs mt-2'>{elem.description}</p>
        //         <button onClick={handleClickDownload} className='bg-sky-400 px-1 py-1 rounded-md text-xs text-zinc-100 mt-2 cursor-pointer'>Download Now</button>
        //     </div>

        //     ))} */}

            
            
        // </div>

        <div>
            Card Component
        </div>
    );
}

export default Card;