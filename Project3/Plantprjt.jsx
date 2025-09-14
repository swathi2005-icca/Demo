import React from 'react';
import { FcCloseUpMode } from "react-icons/fc";
import { FaHeart } from "react-icons/fa";
import { RiShoppingBag2Fill } from "react-icons/ri";
import { IoPerson } from "react-icons/io5";
import { HiArrowCircleRight } from "react-icons/hi";
import { TbTruckDelivery } from "react-icons/tb";
import { MdPayment } from "react-icons/md";
import { FaHandHoldingHeart } from "react-icons/fa";




const Plantprjt = () => {
  return (
    <>
    <div className='min-h-screen bg-green-900 text-white font-sans'>
      {/* Navbar */}
      <div className='h-20 flex items-center justify-between px-8'>
        <div className='flex items-center space-x-2'>
          <FcCloseUpMode size={50} className='text-white' />
          <p className='font-medium text-3xl text-white'>
            Plants <span className='font-normal'>Avenue</span>
          </p>
        </div>

        <ul className="flex space-x-10 font-semibold text-white">
          <li className="hover:text-gray-300 cursor-pointer">Home</li>
          <li className="hover:text-gray-300 cursor-pointer">Shop</li>
          <li className="hover:text-gray-300 cursor-pointer">About</li>
          <li className="hover:text-gray-300 cursor-pointer">Blog</li>
          <li className="hover:text-gray-300 cursor-pointer">Contact</li>
        </ul>

        <div className='flex gap-6 text-white'>
          <FaHeart size={30} />
          <RiShoppingBag2Fill size={30} />
          <IoPerson size={30} />
        </div>
      </div>

      {/* Hero Section */}
      <div className='flex justify-between items-center px-28 pt-24'>
        {/* Left Content */}
        <div>
          <p className='font-bold text-6xl italic leading-tight'>
            Bring The Nature <br /> Close To You
          </p>
          <p className='font-light text-2xl mt-6'>
            Enhance your space with our indoor and herb plants. <br />
            Experience the calming effect of greenery, right at home.
          </p>

          <div className='flex items-center space-x-4 mt-8'>
            <button className='bg-red-500 text-white font-semibold px-10 py-3 rounded-full hover:bg-red-600 transition'>
              Discover Now
            </button>
            <HiArrowCircleRight size={35} />
          </div>
        </div>

        {/* Right Image with Price */}
        <div className='relative ' >
          {/* Price Circle */}
           <div className="w-24 h-24 bg-green-900 rounded-full border-2 border-white absolute -left-15 top-1/2 transform -translate-y-1/2 flex flex-col items-center justify-center ">
                   <p className='text-white font-bold text-sm'>Price</p>
                   <p className='text-white font-bold text-xl'>$8</p>
               </div>

          {/* Plant Image */}
          <img
            src='/Plantimg.png'
            alt='green plant'
            className='w-[350px] h-[400px] object-cover '
          />
        </div>
       </div >
       <div class=" bg-green-950 h-[200px] flex gap-32">
         <div className='flex ml-16 gap-10'>
           <TbTruckDelivery size={50} className='mt-10'/>
          <p className='text-white font-medium mt-12'>Free Delivery <br/> Free shipping around the world <br/>for all orders over $120 </p> 
        </div>
        <div  className='flex ml-16 gap-10'>
          <MdPayment size={50} className='mt-10'/>
           <p className='text-white font-medium mt-12'>Safe Payment <br/> With our payment gateway <br/>Don't worry about information </p> 
        </div>
         <div  className='flex ml-16 gap-10'>
            <FaHandHoldingHeart size={50} className='mt-10'/>
            <p className='text-white font-medium mt-12'>Safe Payment <br/> With our payment gateway <br/>Don't worry about information </p>
         </div>
      </div>
    </div>
    <div className='bg-gray-300 h-[400px] flex gap-8 justify-center pt-20 '>
  <div className='h-[35vh] w-[30vw] b-box rounded-2xl'>
    {/* Small box left side text div */}
    <div className="bg-white rounded-xl shadow-md flex items-center px-10 py-6 ">
      {/* Left Side Text */}
      <div className="bg-white">
        <p className="text-green-900 font-semibold text-md">Big Sale Products</p>
        <h2 className="text-4xl font-bold text-black mt-2 leading-tight">Indoor<br />Plants</h2>
        <p className="text-orange-500 font-semibold mt-4 hover:underline cursor-pointer">SHOP NOW</p>
      </div>

      {/* Right Side Image */}
      <div>
        <img
          src="/plant1.png" // Replace with your image path
          alt="Indoor Plant"
          className="w-52 h-40 object-contain"
        />
      </div>
    </div>
  </div>

  <div className='h-[20vh] w-[30vw] b-box rounded-2xl'>
    <div className="bg-white rounded-xl shadow-md flex items-center px-10 py-6">
      <div className="bg-white">
        <p className="text-green-900 font-semibold text-md"> Top Products</p>
        <h2 className="text-4xl font-bold text-black mt-2 leading-tight">Herba<br />Plants</h2>
        <p className="text-orange-500 font-semibold mt-4 hover:underline cursor-pointer">SHOP NOW</p>
      </div>

      <div>
        <img
          src="/image2.png" // Replace with your image path
          alt="Indoor Plant"
          className="w-52 h-40 object-contain"
        />
      </div>
    </div>
  </div>
</div>






    </>
    
  );
};

export default Plantprjt;
