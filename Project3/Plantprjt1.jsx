import React from 'react'
import PlantLandPage from './PlantLandPage'

function Plantprjt1() {
  return (
    <div className='bg-gray-300 min-h-screen '>
        <p className='text-green-900 text-4xl text-center hover:underline cursor-pointer font-bold'> Our Products</p>
        <div className='flex gap-20 ml-52'> 
        <div className="bg-green-950 text-white text-center hover:scale-105 hover:shadow-2xl animate-fade-in text-lg font-semibold py-2 px-4 rounded-full animate-slide-in-down w-[200px] h-10 mt-10">
            <h1 className='font-semibold'>WHAT'S NEW </h1>
        </div>
        
        <div
            className="bg-green-950 text-white text-center hover:scale-105 hover:shadow-2xl animate-fade-in text-lg font-semibold py-2 px-4 rounded-full animate-slide-in-down w-[170px] h-10 mt-10">
            <h1 className='font-semibold'>BEST SELLERS  </h1>
        </div>
        <div
            className="bg-green-950 text-white text-center hover:scale-105 hover:shadow-2xl animate-fade-in text-lg font-semibold py-2 px-4 rounded-full animate-slide-in-down w-[300px] h-10 mt-10">
            <h1 className='font-semibold'>CUSTOMERS SELLERS NEW </h1>
        </div>
        </div>
        <div className='grid grid-cols-3 justify-around ml-52'>
            <PlantLandPage link='plant2.png'title='Homalomena Rubescens'price='4.00 '/>
            <PlantLandPage link='plant1.png'title='Licuala Grandis'price='10.0'/>
            <PlantLandPage link='plant1.png'title='Fiddle Leaf Fig'price='100'/>
            <PlantLandPage link='plant2.png'title='Homalomena Rubescens'price='100'/>
            <PlantLandPage link='plant1.png'title='Licuala Grandis'price='100'/>
            <PlantLandPage link='plant2.png'title='Fiddle Leaf Fig tour'price='100'/>
         </div>

        <div className='bg-green-950 h-[370px] flex gap-40 mt-24'>
           
            <div>
                 <p className='text-4xl text-white font-bold ml-20 pt-20 '>Grow Plant For <br/>Better life</p>
            </div>
            <div>
                <img 
                     src="plant1.png" 
                     alt="Profile"
                    class="w-60 h-64 rounded-full object-cover mt-20"/> 
            </div>

            <div>
                <p className='text-white mt-20 text-2xl font-medium'>Cultivating plants enhances well-being<br/> and contributes to a healthier environment,<br/>fostering a more fulfilling life</p>
                <button className='bg-red-500 text-white font-semibold px-10 py-3 rounded-full hover:bg-red-600 transition mt-11 ml-10'>
                    Read More
                </button>
            </div>
                
        </div>
        
    </div>

  
  )
}

export default Plantprjt1