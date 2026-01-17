
function App() {
  return (
   <div className="h-screen">
      <section className="relative mask-t-from-90% bg-[url('img/images.jpg')] bg-cover bg-center h-screen">
        <div className="absolute inset-0 bg-black/40"></div>
        <nav className="relative z-10 flex items-center justify-between px-30 py-6 text-white">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 border border-white rounded-full flex items-center justify-center font-bold ">
              <img src="img/logo.jpg" alt="" />
            </div>
          </div>
          <ul className="hidden md:flex space-x-8 text-sm ">
            <li className="cursor-pointer hover:scale-105">Home</li>
            <li className="cursor-pointer hover:scale-105">About</li>
            <li className="cursor-pointer hover:scale-105">Services</li>
            <li className="cursor-pointer hover:scale-105">Contact</li>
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

      <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-gray-900 mb-4">
            Our Services
          </h2>
          <div className="w-16 h-0.5 bg-green-900 mx-auto"></div>
        </div>
        <div className="grid gap-12 md:grid-cols-3">
          <div className="text-center">
            <div className="overflow-hidden">
              <img
                src="img/image4.jpg" alt="Web Design"
                className="w-full h-[420px] object-cover hover:scale-105 transition duration-500 rounded-xl"
              />
            </div>
            <h3 className="mt-6 text-xl font-medium text-gray-900">
              Web Design
            </h3>
            <p className="mt-2 text-gray-500 text-sm">
              Focus on how you can help and benefit <br />your user. Use simple words so that you <br />don't confuse people.
            </p>
          </div>
          <div className="text-center">
            <div className="overflow-hidden">
              <img
                src="img/images1.jpg"
                alt="Graphic Design"
                className="w-full h-[420px] object-cover hover:scale-105 transition duration-500 rounded-xl"
              />
            </div>
            <h3 className="mt-6 text-xl font-medium text-gray-900">
              Graphic Design
            </h3>
            <p className="mt-2 text-gray-500 text-sm">
              Focus on how you can help and benefit <br />your user  Use simple words so that you <br />don't confuse people.
            </p>
          </div>
          <div className="text-center">
            <div className="overflow-hidden">
              <img
                src="img/images 3.jpg"
                alt="Content Creation"
                className="w-full h-[420px] object-cover hover:scale-105 transition duration-500 rounded-xl"
              />
            </div>
            <h3 className="mt-6 text-xl font-medium text-gray-900">
              Content Creation
            </h3>
            <p className="mt-2 text-gray-500 text-sm">
              Focus on how you can help and benefit <br />your user  Use simple words so that you <br />don't confuse people.
            </p>
          </div>

        </div>
      </div>
    </section>

    <section className="py-24 bg-gray-100">
      <div className="px-24">
        <h1 className="text-3xl px-70 font-medium text-lime-200">“Original and with an innate understanding of their <br />customer’s needs, the team at Love Nature are <br />always a pleasure to work with.”</h1>
      <div className="px-140 py-4">
      <img className="w-15 rounded-full flex justify-center" src="img/image5.jpg" alt="" />
        <p className="text-sm text-gray-400 mt-2">Ousseynou Diop</p>
        </div>
        </div>
    </section>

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

    <section className="py-24 bg-[url('img/image2.jpg')] bg-cover bg-center h-screen">
      <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <div className="overflow-hidden">
             <h1 className="text-6xl mt-6 text-green-900">QUESTIONS?</h1>
             <p className="mt-6 text-green-900 text-xl ">Whether you’re curious about features, a free trial, or <br />even press, we’re here to answer any questions.</p>
            <button className="bg-yellow-300 hover:bg-yellow-500 text-black font-semibold mt-6 px-6 py-3 rounded-md transition">
            Let's Talk Now
          </button>
            </div>
          </div>
          <div className="text-center" >
           
      
        </div>
      </div>
    </section>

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
  )
}

export default App
