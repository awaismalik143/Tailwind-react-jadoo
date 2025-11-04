import React from 'react'
import img1 from '../assets/1 (2).png'
import img2 from '../assets/2 (1).png'
import img3 from '../assets/3 (1).png'
import img4 from '../assets/4 (1).png'
import img5 from '../assets/5 (1).png'
import spr  from "../assets/shape-bg1.png";
import spr2 from "../assets/shape-bg2.png";


import { FaPaperPlane } from "react-icons/fa";

export default function Seclast() {
  return (
    <div>
      <section className="sm:pt-16 sm:pb-16">

        {/* ====== Brand Logos Section ====== */}
        <div className="flex flex-wrap justify-around max-w-[1000px] m-auto gap-10 p-9">
          <div className="w-[115px]"><img src={img1} alt="" className="w-[99%]" /></div>
          <div className="w-[115px]"><img src={img2} alt="" className="w-[99%]" /></div>
          <div className="w-[115px]"><img src={img3} alt="" className="w-[99%]" /></div>
          <div className="w-[115px]"><img src={img4} alt="" className="w-[99%]" /></div>
          <div className="w-[115px]"><img src={img5} alt="" className="w-[99%]" /></div>
        </div>

        {/* ====== Subscribe Section ====== */}

            <div className='relative h-max w-[90%] m-auto'>

          <div className="h-[60px] w-[60px] bg-blue-500 rounded-full flex justify-center items-center absolute z-10 right-4 lg:right-6 top-[-11px] ">
            <FaPaperPlane className="text-white text-2xl" />
          </div>
            
        <div className="w-[90%]  mx-auto overflow-hidden bg-[#F9F6FD] rounded-r-3xl rounded-tl-[100px] py-12 px-6 flex flex-col items-center text-center relative">
           <img src={spr2} alt="" className='absolute hidden md:flex  top-[-30px] right-0 ' />

          <img src={spr} alt="" className='absolute  left-[-30px] bottem-0 ' />
          {/* Icon Circle */}

          {/* Text */}
          <p className="text-[#5E6282] text-lg sm:text-3xl sm:w-[85%] mt-8 mb-6 leading-relaxed">
            Subscribe to get information, latest news and other interesting offers about Jadoo
          </p>

          {/* Input + Button */}
          <div className="flex flex-col sm:flex-row z-10 gap-4 sm:gap-3 items-center justify-center w-full sm:w-auto">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-3 w-[90%] sm:w-[280px] rounded-lg border bg-white border-gray-300 outline-none"
            />
            <button className="bg-[#FF876A] px-6 py-3 text-white font-semibold rounded-xl hover:bg-[#ff6b4a] transition">
              Subscribe
            </button>
          </div>
        </div>
        </div>

      </section>
    </div>
  )
}
