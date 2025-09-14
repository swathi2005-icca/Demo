import React from 'react'

function PlantLandPage(props) {
  return (
     <div className='h-[40vh] w-[15vw] b-box rounded-xl shadow-md bg-white mt-10 ml-10 hover:scale-110 transition '>
            <img className='rounded 3*1 w-60 h-56 object-contain' src={props.link} ></img>
            <p className='italic text-[20px] ml-3 text-amber-700'>{props.title}<br></br>${props.price}</p>
        </div>
  )
}

export default PlantLandPage