import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import playstore from "../assets/Play Store.png";
import appstore from "../assets/Google Play.png";

export default function Footer() {
  return (
    <footer className="bg-[#f9f9f9] py-16 px-6 md:px-20">
      <div className="max-w-[1100px] mx-auto flex flex-col gap-10">




        <div className="flex flex-col sm:flex-row sm:flex-wrap md:grid md:grid-cols-2 lg:flex lg:flex-row justify-between gap-10">
         
          <div className="flex-1 min-w-[200px]">
            <h2 className="text-3xl font-bold text-[#2F2F2F]">Jadoo.</h2>
            <p className="text-gray-600 mt-2 text-sm w-[250px]">
              Book your trip in minutes, get full control for much longer.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-lg mb-3 text-[#2F2F2F]">Company</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>About</li>
              <li>Careers</li>
              <li>Mobile</li>
              <li>Affiliate</li>
            </ul>
          </div>

          {/* Contact Links */}
          <div>
            <h3 className="font-semibold text-lg mb-3 text-[#2F2F2F]">Contact</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>Help/FAQ</li>
              <li>Press</li>
              <li>Airline</li>
              <li>Low fare tips</li>
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="font-semibold text-lg mb-3 text-[#2F2F2F]">More</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>Airlinefees</li>
              <li>Airline</li>
              <li>Low fare tips</li>
            </ul>
          </div>
        </div>

       
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 border-t pt-6">
         
          <div className="flex gap-4 text-gray-700 text-lg justify-center sm:justify-start">
            <div className="p-3 bg-white shadow-md rounded-full hover:bg-[#F1F1F1] cursor-pointer">
              <FaFacebookF />
            </div>
            <div className="p-3 bg-white shadow-md rounded-full hover:bg-[#F1F1F1] cursor-pointer">
              <FaInstagram />
            </div>
            <div className="p-3 bg-white shadow-md rounded-full hover:bg-[#F1F1F1] cursor-pointer">
              <FaTwitter />
            </div>
          </div>

          {/* App Store */}
          <div className="text-center sm:text-right">
            <p className="text-gray-700 text-sm mb-2">Discover our app</p>
            <div className="flex gap-4 justify-center sm:justify-end">
              <img
                src={playstore}
                alt="Play Store"
                className="w-[120px] cursor-pointer"
              />
              <img
                src={appstore}
                alt="App Store"
                className="w-[120px] cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom Text */}
      <div className="mt-10 text-center text-gray-500 text-sm">
        All rights reserved © Jadoo.co
      </div>
    </footer>
  );
}
