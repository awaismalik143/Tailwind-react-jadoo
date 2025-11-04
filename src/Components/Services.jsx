import React, { useState } from "react";
import icon1 from "../assets/icon1.png";
import icon2 from "../assets/icon2.png";
import icon3 from "../assets/icon3.png";
import icon4 from "../assets/icon4.png";

export default function Services() {
    const [activeIndex, setActiveIndex] = useState(0);

    const handleClicked = (index) => {
        console.log(index);
        setActiveIndex(index);
    };

    const services = [
        { id: 1, icon: icon1, title: "Calculated Weather" },
        { id: 2, icon: icon2, title: "Best Flights" },
        { id: 3, icon: icon3, title: "Local Events" },
        { id: 4, icon: icon4, title: "Customization" },
    ];

    return (
        <section className="pb-[30px] pt-[30px] text-center ">
            <div>
                <p className="text-2xl font-semibold text-gray-500">CATEGORY</p>
                <h1 className="text-6xl font-extrabold mt-4 mb-10">We Offer Best Services</h1>
            </div>

            {/* Cards container */}
            


                <div className="flex flex-wrap   w-[99%] justify-center items-center">
                    {services.map((item, index) => (
                        <div
                            key={index}
                            className="relative   p-3 h-[300px] "
                        >
                            {/* boxes  */}
                            <div
                                onClick={() => handleClicked(index)}
                                className={`relative  rounded-4xl bg-white  sm:w-[500px]   md:w-[260px]  lg:w-[220px]  xl:w-[250px] pb-9  cursor-pointer transition-transform duration-300  
                                 ${activeIndex === index ? "shadow-[0_0_30px_rgba(215,101,78,0.5)]" : "shadow-md"}`}
                            >
                               {/* red div bottem vlik */}
                                <div
                                    className={`absolute w-[55px] h-[55px] bg-[#D7654E] z-[-1] rounded-tr-3xl rounded-tl-3xl 
                                         transition-all duration-500 ease-in-out 
                                          bottom-[-31px] left-[-17px]
                                      ${activeIndex === index
                                            ? "opacity-100 scale-100"
                                            : "opacity-0 scale-0"
                                        }`}
                                ></div>


                                <img className="m-auto" src={item.icon} alt={item.title} />
                                <h5 className="text-2xl font-extrabold mt-4">{item.title}</h5>
                                <p
                                    style={{ color: "rgb(94, 98, 130)" }}
                                    className="font-medium mt-3 w-[80%] lg:w-[200px] m-auto "
                                >
                                    Built Wicket longer admire do barton vanity itself do in it.
                                </p>
                            </div>

                        </div>
                    ))}
                </div>
            
        </section>
    );
}
