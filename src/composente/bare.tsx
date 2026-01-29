import React from 'react'
import { BiSolidQuoteAltLeft } from 'react-icons/bi'
export default function Bare() {
    return (
        <div>
          <section className="relative bg-cover bg-center mask-t-from-90% ">
        <nav className="relative z-10 flex items-center justify-between px-40 py-6 text-green-900"> 
          <ul className="hidden md:flex space-x-8 text-sm  ">
            <li className="cursor-pointer  hover:scale-105">Home</li>
            <li className="cursor-pointer  hover:scale-105">About</li>
            <li className="cursor-pointer  hover:scale-105">Services</li>
            <li className="cursor-pointer  hover:scale-105">Contact</li>
          </ul>
           <div className="w-20 h-20 border border-white rounded-full flex items-center justify-center font-bold ">
              <img src="img/logo.jpg" alt="" />
            </div>
          <div className=" px-4 py-2 text-xl">
            Love Nature by Tyler Moore
          </div>
        </nav>
      </section>

        </div>
    )}