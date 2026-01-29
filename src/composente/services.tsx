import React from 'react'
export default function Services() {
    return (
        <div>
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
                            className="w-full h-105 object-cover hover:scale-105 transition duration-500 rounded-xl"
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
                            className="w-full h-105 object-cover hover:scale-105 transition duration-500 rounded-xl"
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
        </div>
    )
}