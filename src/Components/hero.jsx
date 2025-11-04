import React from 'react';
import hero from '../assets/hero-img.png';
import bgim from '../assets/Decore.png';

export default function Hero() {
  return (
    <section className="relative overflow-hidden w-full">
    
      <img
        src={bgim}
        alt="Background decor"
        className="absolute top-[-50px] left-[25px] w-[] md:w-[720px] md:left-[60%] md:top-[-90px] -z-10"
      />

     
      <div className="flex flex-col md:flex-row-reverse  items-center justify-center max-w-7xl  mx-auto px-4 md:px-8 py-20 md:py-20 ">
      
        <div className="flex justify-center  md:justify-end lg:flex lg:justify-center  w-full md:w-1/2">
          <img
            src={hero}
            alt="Traveler"
            className="w-[90%] sm:w-[80%] md:w-[450px]   lg:w-[500px] xl:w-[600px]"
          />
        </div>

        {/* Text Content */}
        <div className="w-full  mt-10 md:mt-0 text-center md:text-left  md:w-[380px] xl:w-[550px]  space-y-4">
          <p className="text-[#DF6951] text-lg font-bold">
            Best Destinations around the world
          </p>

          <h1 className="text-4xl md:text-[43px] lg:text-5xl xl:text-7xl font-extrabold leading-snug text-[#181E4B]">
            Travel, enjoy and live a new and full life
          </h1>

          <p className="text-[#5E6282] text-base md:text-lg max-w-md mx-auto md:mx-0">
            Built Wicket longer admire do barton vanity itself do in it.
            Preferred to sportsmen it engrossed listening. Park gate sell they
            west hard for the.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap   justify-center md:justify-start items-center  pt-6">
            {/* Primary Button */}
            <button className="w-[170px] h-[53px] bg-yellow-400 text-white font-semibold rounded-md hover:bg-yellow-500 transition">
              Find out more
            </button>

            {/* Secondary Button */}
            <button className="w-[175px] h-[53px] flex items-center justify-center gap-3 text-gray-800 font-semibold hover:scale-105 transition">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-red-500 shadow-[0_0_10px_2px_rgba(255,0,0,0.5)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="white"
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              Play Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
