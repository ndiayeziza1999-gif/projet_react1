import React from 'react'
import { BiSolidQuoteAltLeft } from 'react-icons/bi'
export default function About() {
    return (
        <div>
            <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="text-left">
            <div className="overflow-hidden">
              <p className="text-sm text-gray-400">ABOUT US</p>
              <h1 className="text-3xl text-green-900 mt-6 font-serif"> Tell website visitors who you <br />are and why they should <br />choose your business.</h1>
            <p className="text-xl text-gray-400 mt-6">Because when a visitor first lands on your website, <br />you're a stranger to them. They have to get to know <br />you in order to want to read your blog posts, subscribe <br />to your email newsletter, or buy what you're selling.</p>
           <button className="bg-white hover:bg-green-900 cursor-pointer mt-6 border-2 border-green-900 text-gray-400 font-semibold px-6 py-3 rounded-md transition">
            Find Out More
          </button>
            </div>
          </div>
          <div className="text-center">
            <div className="overflow-hidden">
              <img
                src="img/images1.jpg"
                alt="Graphic Design"
                className="w-full h-[420px] object-cover hover:scale-105 transition duration-500 rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
        </div>
    )}