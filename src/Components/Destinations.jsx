import React from 'react'
import img1 from '../assets/dest1.jpg'
import img2 from '../assets/dest2.jpg'
import img3 from '../assets/dest3.jpg'
import spring from '../assets/shape.svg'

export default function Destinations() {

  const image = [
    { id: 1, pick: img1, coun: 'Rome, Italy', doller: '$5.24k', days: '12 Days Trip' },
    { id: 2, pick: img2, coun: 'London, UK', doller: '$3.24k', days: '14 Days Trip' },
    { id: 3, pick: img3, coun: 'Full Europe', doller: '$1.24k', days: '34 Days Trip', spr: spring },
  ]

  return (
    <section className=' flex flex-col overflow-hidden pb-11'>
      <div className=' w-max m-auto text-center'>
        <p className="text-2xl font-semibold text-gray-500">Top Selling</p>
        <h1 className="text-3xl font-extrabold mt-4 mb-10">Top Destinations</h1>
      </div>

      <div className='flex flex-wrap gap-6 justify-center '>
        {image.map((iteams) => (
          <div
            key={iteams.id}
            className='relative w-[90%] md:w-[250px] mt-12 lg:w-[330px] xl:w-[380px] p-4 rounded-lg shadow-2xl'
          >
            <div className='m-auto'>
              <img src={iteams.pick} alt={iteams.coun} className='rounded-lg relative w-[99%]' />

              
              {iteams.id === 3 && (
                <img
                  className='absolute top-1/2 right-[-39px] hidden -z-10 lg:block  transform -translate-y-1/2 w-[90px]'
                  src={iteams.spr}
                  alt=""
                />
              )}

            </div>

            <div className='flex justify-between mt-4'>
              <p>{iteams.coun}</p>
              <p>{iteams.doller}</p>
            </div>
            <p className='text-gray-500 mt-2'>{iteams.days}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
