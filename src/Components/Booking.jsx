import React from 'react'
import logo1 from '../assets/water-sport.svg'
import logo2 from '../assets/selection.svg'
import logo3 from '../assets/taxi.svg'
import girl from '../assets/booking-img.jpg'
import { IoPaperPlane } from "react-icons/io5";
import { FaLeaf } from "react-icons/fa";
import { LuFileSpreadsheet } from "react-icons/lu";
import { FaRegBuilding } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import circle from '../assets/bg.png'
import mos from '../assets/favorite-placeholder.png'
export default function Booking() {
  const steps = [
    {
      id: 1,
      icon: logo1,
      title: 'Choose Destination',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.',
    },
    {
      id: 2,
      icon: logo2,
      title: 'Make Payment',
      desc: 'Choose your preferred payment method and confirm your booking easily.',
    },
    {
      id: 3,
      icon: logo3,
      title: 'Reach Airport on Selected Date',
      desc: 'Get ready to travel! Reach the airport at your scheduled time with excitement.',
    },
  ]

  return (
    <section className=" bg-white overflow-hidden mt-12 mb-12">
      <div className="items-center">



        <div className='papa flex flex-wrap m-auto w-[90%]  md:justify-center lg:justify-between  '>



          <div className="mt-10 space-y-6 m-auto    md:w-[800px] lg:w-[490px] ">

            <p className="text-sm text-orange-500 font-semibold tracking-wide">Easy and Fast</p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl  w-full  font-extrabold text-gray-800 leading-snug">
              Book your next trip in 3 easy steps
            </h1>

            {steps.map((item) => (
              <div key={item.id} className="flex items-start gap-2 
                                              ">

                <div
                  className={` w-[54px] h-[57px] 
                     ${item.id === 1 ? 'bg-yellow-500' : ''} 
                     ${item.id === 2 ? 'bg-orange-900' : ''} 
                    ${item.id === 3 ? 'bg-blue-900' : ''}
                        
                     `}>
                  <img src={item.icon} alt={item.title} className=" w-[54px]" />
                </div>
                <div className='   w-[70%] sm:w-auto lg:w-[400px] '>
                  <h6 className="font-bold text-gray-800 text-lg">{item.title}</h6>
                  <p className="text-gray-500 text-md mt-1 lg:text-lg  ">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* --------------------------------------------------------------------------- */}

          <div className="mt-10 relative flex justify-center w-[99%] m-auto md:w-[810px] lg:w-[400px] items-center">
            {/* Background Circle Image */}
            <img
              src={circle}
              alt=""
              className="absolute top-[-120px] right-[-90px]"
            />

            {/* Foreground Trip Card */}
            <div className="bg-white rounded-3xl shadow-lg z-10  w-[85%]">
              <div className="p-4">
                <img
                  src={girl}
                  alt="Trip to Greece"
                  className="w-full object-cover rounded-2xl"
                />
              </div>

              <div className="p-5">
                <h6 className="font-bold text-gray-800 text-lg">Trip To Greece</h6>
                <p className="text-gray-500 text-sm mt-1">
                  14-29 June | by Robbin Joseph
                </p>

                {/* Icons Row */}
                <div className="flex items-center gap-3 mt-4 text-gray-600 text-xl">
                  <div className="p-2 bg-gray-100 rounded-full">
                    <IoPaperPlane />
                  </div>
                  <div className="p-2 bg-gray-100 rounded-full">
                    <FaLeaf />
                  </div>
                  <div className="p-2 bg-gray-100 rounded-full">
                    <LuFileSpreadsheet />
                  </div>
                </div>

                {/* Bottom Info Row */}
                <div className="flex items-center justify-between mt-5 relative">
                  <div className="flex items-center gap-2 text-gray-500">
                    <FaRegBuilding className="text-gray-700" />
                    <p className="text-sm">24 People Going</p>
                  </div>

                  {/* Heart Button (Hover Trigger) */}
                  <div className="relative group">
                    <div className="p-2 bg-pink-100 rounded-full text-pink-500 text-xl hover:bg-pink-200 cursor-pointer transition">
                      <CiHeart />
                    </div>

                    {/* Popup appears only when hovering heart */}
                    <div
                      className="absolute right-[-81px] top-[-130px] bg-white rounded-2xl shadow-lg 
             p-4 w-[290px] opacity-0 scale-90 pointer-events-none flex items-center gap-3
             group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto 
             transition-all duration-300 z-10"
                    >
                      {/* Left Image */}
                      <div className="">
                        <img
                          src={mos}
                          alt="Trip"
                          className="w-[55px] h-[55px] rounded-full object-cover"
                        />
                      </div>

                      {/* Right Text */}
                      <div className="flex-1">
                        <p className="text-sm text-pink-500 font-semibold">Ongoing</p>
                        <p className="text-gray-800 font-bold text-base">Trip to Rome</p>

                        <div className="mt-2">
                          <p className="text-gray-500 text-xs mb-1">40% Completed</p>
                          <input
                            type="range"
                            value="40"
                            className="w-full accent-pink-500 cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>





                  </div>
                </div>
              </div>
            </div>
          </div>


        </div>
      </div>

    </section>
  )
}
