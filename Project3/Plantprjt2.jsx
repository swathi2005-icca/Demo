import React from 'react'
import { BsDropletFill, BsYoutube } from "react-icons/bs";
import { PiSprayBottleBold } from "react-icons/pi";
import { GiBoltCutter } from "react-icons/gi";
import PlantLandPage2 from './PlantLandPage2';
import { FaInstagramSquare } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { FaFacebook } from "react-icons/fa";




function Plantprjt2() {
  return (
    <div className='bg-gray-300 min-h-screen'>
        <div>
            <p className='text-3xl text-green-900 text-center font-bold pt-12'>Steps to Start takeing care of your plants</p>
            <p className='text-[15px] text-black text-center font-medium mt-4'>The right soulation for the care of the green and smart plants</p>
        </div>
        <div className='flex gap-40 mt-20 ml-64'>
            <div className='mr-6'>
                <BsDropletFill size={40}/>
                <p className='text-2xl text-black font-bold'>Humidity Control</p>
                <p className='text-[15px] text-black'>Effective humidity control<br/>is essential for properly<br/>caring for plants, ensuring<br/>optimal growth and overall health</p>
            </div>
            <div>
                <PiSprayBottleBold size={40}/>
                <p className='text-2xl text-black font-bold'>Pest  Anticipation</p>
                <p className='text-[15px] text-black'>Implementing proactive<br/>pest anticipatin measure<br/>is essential to safeguard<br/>and nuture the well-being of plants</p>
            </div>
            <div className='mr-6'>
                <GiBoltCutter size={40}/>
                <p className='text-2xl text-black font-bold'>Pruning Weeds  </p>
                <p className='text-[15px] text-black '>Taking care of plants <br/>involves diligently managing<br/>unwanted growth<br/>to ensure their well-being</p>
            </div>
        </div>
        <div className='flex '>
            <div>
                <img src='/plant4.png'
                     alt='drak green leaf'
                     className='w-[20vw] h-[45vh] ml-64 mt-20'/>
            </div>
            <div className='mt-32 ml-28'>
                <p className='text- text-2xl font-medium mb-7'>Coming with us hoe to grow your<br/>plants to be better and healthier</p>
                <p className='text-[15px] mt-5'>Join us on ajourney to lear the art of growing healther and,<br/>more vibrantplants.we'r here to share tips and insights that<br/>will help you nature your garden to its fullest potentail.</p>
                <button className='bg-red-500 text-white font-semibold px-10 py-3 rounded-full hover:bg-red-600 transition mt-5 ml-10'>
                    Read More
                </button>
            </div>
        </div>
        
        <div>
            <p className='text-3xl text-green-900 text-center font-bold pt-12'>Follow us on Instagram</p>
                 <div className='flex ml-52'>
                    <PlantLandPage2 link='plant5.png'/>
                    <PlantLandPage2 link='plant6.png'/>
                    <PlantLandPage2 link='plant2.png'/>
                    <PlantLandPage2 link='plant3.png'/>
                </div>
        </div>
        <div className='bg-green-950 h-[70vh] mt-20'>
        <div>
            <p className='text-3xl text-white text-center font-bold pt-12'>Stay In The Loop With Special Offers,<br/> Plan Parenting Tips,& More</p>
        </div>
        <input
            type="email"
            placeholder="Email address"
            className="px-4 py-2  border border-black-300 bg-gray-500 mt-10 ml-[600px] w-80"></input>
                <button className='ml-10 border rounded-3xl bg-black text-white  w-30'>Subscribe</button>

        <div className='flex'>
            <div className='ml-20 mt-24'>
                <p className='text-white'> 123 Hello Street,CA <br/> 8034 ,LA</p>
                <p className='text-white mt-10'>+63976852918<br/>Plants.ave@gmail.com</p>
            </div>
                <div className='ml-28 mt-24'>
                    <p className='text-white ml-60 font-medium mb-5'>Plant Avenue</p>
                    <p className='text-white ml-36'> caring for plants enchances your space with life<br/> wheather it's a small herb garden or thinking jungle your plants<br/> rewards you with greenery and serenity</p>
                    <div className='flex gap-10 ml-48 mt-8'>
                        <FaInstagramSquare size={40} className='text-white'/>
                        <FaFacebook size={40} className='text-white'/>
                        <IoLogoYoutube size={40} className='text-white'/>
                    </div>
                </div>
                   
                <div>
                     <p className='text-white ml-60 font-medium mb-5 mt-24'>Pages</p>
                     <div className='text-white ml-60 '>
                         <p>Home</p>
                         <p>Shop</p>
                         <p>About</p>
                         <p>Blog</p>
                         <p>Contact</p>
                      </div>
             
                </div>
                </div>
                <div>
                    <p className='text-white text-center mt-10 mr-48'>@ 2023 PLANTS AVENUE l ALL RIGHTS RESERVED<br/>DESIGN BY LA </p>
                </div>
              </div>
    </div>
  )
}

export default Plantprjt2