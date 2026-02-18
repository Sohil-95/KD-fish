import { useState } from 'react'
import fishdata from '../data/fishdata'

const ThreeDImage = () => {
  const [selectedFish, setSelectedFish] = useState(null)

  return (
    <>
      <div className='w-full h-screen flex items-center justify-center p-4'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl'>
          {fishdata.map((fish) => (
            <img 
              key={fish.id}
              src={fish.image}
              alt={fish.name}
              className={`w-full h-64 object-cover rounded-2xl cursor-pointer transition-transform hover:scale-105 ${selectedFish === fish.id ? 'ring-4 ring-blue-500' : ''}`}
              onClick={() => setSelectedFish(fish.id)}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default ThreeDImage