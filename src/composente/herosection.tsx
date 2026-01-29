import React from 'react'
import { menuListes } from '../data/data'




export default function herosection() {
  return (
    
    <div>
       <section className="relative mask-t-from-90% bg-[url('img/images.jpg')] bg-cover bg-center h-screen">
        <div className="absolute inset-0 bg-black/40"></div>
        <nav className="relative z-10 flex items-center justify-between px-30 py-6 text-white">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 border border-white rounded-full flex items-center justify-center font-bold ">
              <img src="img/logo.jpg" alt="" />
            </div>
          </div>
          <ul className="hidden md:flex space-x-8 text-sm ">
            {menuListes.map((aziz, index) =>
            (
              <li key={index}>
                <a href={aziz.link}>{aziz.title}</a>
              </li>
            )
            )}
           
          </ul>
          <div className="border border-white px-4 py-2 rounded-md text-sm">
            202-555-0188
          </div>
        </nav>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <p className=" font-bold text-5xl mb-2 ">
            we all love
          </p>

          <h1 className="font-bold text-8xl  textfont-light mb-4">
            nature
          </h1>

          <p className=" text-xl ">
            Look deep into nature, and you will
            <br/>
            understand everything better.
          </p>

          <button className="bg-yellow-300 hover:bg-yellow-500 text-black font-semibold px-6 py-3 mt-6 rounded-md transition">
            Get Started
          </button>
        </div>
      </section>
      </div>
  
  )
}
