import React, { useState } from "react";
import img1 from "../assets/author.png";
import img2 from "../assets/author2.png";
import img3 from "../assets/author3.png";


import { FaAngleUp } from "react-icons/fa6";
import { FaAngleDown } from "react-icons/fa6";


export default function Slider() {
  const testimonials = [
    {
      name: "Mike Taylor",
      location: "Lahore, Pakistan",
      text: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”",
      img: img1,
    },
    {
      name: "John Doe",
      location: "Karachi, Pakistan",
      text: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”",
      img: img2,
    },
        {
      name: "Kelly Willium",
      location: "Lahore, Pakistan",
      text: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”",
      img: img3,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <section className="pt-[70px] pb-[70px] flex justify-center items-center bg-[#f9f9f9]">

      <div className="flex flex-col  md:flex-row items-center justify-between md:gap-7  lg:w-[1000px] xl:w-[1100]   max-w-[1100px]">
        
        {/* Left Side */}
        <div className="lg:w-[400px] xl:w-[470px]  text-center md:text-left p-4 mb-7 ">
          <p className="text-[#5E6282] text-sm uppercase tracking-wide mb-2 md:ml-3 lg:ml-0">
            Testimonials
          </p>
          <h2 className="lg:text-5xl  md:text-4xl text-4xl md:ml-3 lg:ml-0 font-bold text-[#14183E] leading-snug mb-6">
            What people say  about Us.
          </h2>
          {/* Dots Section */}
          <div className="flex gap-3 w-max  m-auto">
            {testimonials.map((_, i) => (
              <div
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-[13px] w-[13px] rounded-full cursor-pointer transition-all duration-300 ${activeIndex === i ? "bg-black scale-110" : "bg-gray-400 hover:bg-gray-500"
                  }`}
              ></div>
            ))}
          </div>
        </div>



        

        {/* Right Side */}
        <div className="relative sm:flex w-[99%] md:w-max   items-center md:gap-4 lg:gap-8 p-2">
          {/* Cards Stack */}
          <div className="relative h-[280px] w-[90%] sm:w-[80%] md:w-[400px] lg:w-[480px]  m-auto xl:w-[500px]">

            {testimonials.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <div
                  key={index}
                  className={`absolute left-0 top-0 w-full bg-white shadow-lg rounded-2xl p-8   transition-all duration-500 ease-in-out ${isActive
                      ? "z-20 translate-y-0 scale-100 opacity-100  md:h-[300px]"
                      : "z-10 translate-y-8 scale-95 opacity-80  md:h-[340px]"
                    }`}
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-[60px] h-[60px] rounded-full mx-auto mb-4"
                  />
                  <p className="text-[#5E6282] italic mb-4 leading-relaxed">
                    {item.text}
                  </p>
                  <div className="mt-7">
                    <p className="font-bold text-[#14183E] text-lg">
                      {item.name}
                    </p>
                    <p className="text-[#5E6282] text-sm">{item.location}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <div className="flex sm:flex-col  md:justify-between w-[100px] sm:w-max md:w-max m-auto   md:gap-16 mt-40">
            <button
              onClick={handlePrev}
              className="p-3 bg-white shadow-md w-[41px] m-auto h-[41px] rounded-full hover:bg-[#14183E] hover:text-white transition"
            >
              <FaAngleUp />
            </button>
            <button
              onClick={handleNext}
              className="p-3 bg-white shadow-md w-[41px] h-[41px] m-auto rounded-full hover:bg-[#14183E] hover:text-white transition"
            >
              <FaAngleDown />
            </button>
          </div>
        </div>









      </div>
    </section>
  );
}
