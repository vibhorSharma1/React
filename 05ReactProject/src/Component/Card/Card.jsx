import React from 'react'

function Card({ title, description, imageUrl }) {
  return (
    <div className='shadow-md rounded-lg overflow-hidden w-72 h-auto flex flex-col bg-white m-6 transition-transform hover:shadow-lg hover:scale-105'>
        <div className='w-full h-60'>
            <img 
                className='w-full h-full object-cover' 
                src={imageUrl || "https://via.placeholder.com/300x200"} 
                alt={title || "Card image"} 
            />
        </div>
        <div className='p-4 flex flex-col'>
            <h3 className='text-black text-lg font-semibold mb-2'>{title}</h3>
            <p className='text-gray-600 text-sm'>{description}</p>
        </div>
    </div>
  )
}

export default Card;