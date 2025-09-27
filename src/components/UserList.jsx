import React from 'react'

const UserList = () => {

    const users = [
        {id:1, name:"Alice", age:25},
        {id:2, name:"Bob", age:30},
        {id:3, name:"Charlie", age:22},
    ]


    return (
        <main>
            {
                users.map(({id,name,age}) => (
                    <ul key={id} className='list-disc pl-5 mb-4'>
                        <li>{id}</li>
                        <li>{name}</li>
                        <li>{age}</li>
                    </ul>
                ))

            }
            
      
        </main>
    )
}

export default UserList
