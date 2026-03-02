import React from "react";
import Img from "../assets/harvoxx7.JPG";
import Img2 from "../assets/harvoxx8.JPG";
import Img3 from "../assets/service3.jpg";
import Img4 from "../assets/harvoxx2.jpg";
import Img5 from "../assets/harvoxx4.jpg";
import Img6 from "../assets/harvoxx6.jpeg";

function Services() {
  return (
    <section className="bg-[#f4f6f8] py-14 sm:py-20 px-4 sm:px-6 lg:px-20">
      
      <div className="max-w-5xl mx-auto text-center mb-12 sm:mb-16">
        <h2 className="text-gray-600 text-2xl sm:text-3xl md:text-4xl font-bold">
          OUR SERVICES
        </h2>

        <div className="relative flex justify-center mt-4 sm:mt-6">
          <div className="w-32 sm:w-40 md:w-48 h-[2px] bg-gray-300"></div>
          <div className="absolute w-10 sm:w-12 md:w-16 h-[4px] bg-yellow-500 top-1/2 -translate-y-1/2"></div>
        </div>

        <p className="text-gray-600 text-base sm:text-lg leading-7 sm:leading-8 mt-6">
          Our structure is designed to provide the following services
          professionally and efficiently. Our team (of programmers, Business
          developers, strategists, marketers, Angel investors, entrepreneurs,
          graphic designers) puts in their very best to ensure that our service
          delivery is top-notch.
        </p>
      </div>

      {/* SERVICE GRID BLOCKS */}
      {[ 
        [Img, Img2],
        [Img3, Img4],
        [Img5, Img6]
      ].map((pair, index) => (
        <div key={index} className="mb-24 sm:mb-32">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {pair.map((image, i) => (
              <div key={i} className="relative">
                <img
                  src={image}
                  alt="Service"
                  className="w-full h-[280px] sm:h-[350px] md:h-[420px] object-cover"
                />

                <div className="absolute left-1/2 -bottom-12 sm:-bottom-16 transform -translate-x-1/2 bg-white w-[92%] sm:w-[90%] p-6 sm:p-8 shadow-xl">
                  
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#213b52] text-center">
                    {i % 2 === 0
                      ? "Website and mobile App Design & Development"
                      : "Branding and Marketing"}
                  </h2>

                  <p className="text-gray-600 mt-4 text-center leading-6 sm:leading-7 text-sm sm:text-base">
                    It is no longer news that we have assembled the best hands to
                    provide our clients the best branding services.
                  </p>

                  {i % 2 === 0 && (
                    <p className="text-gray-400 mt-4 sm:mt-6 text-center font-semibold tracking-wide cursor-pointer hover:text-[#213b52] transition text-sm sm:text-base">
                      › READ MORE
                    </p>
                  )}
                </div>
              </div>
            ))}

          </div>
        </div>
      ))}

    </section>
  );
}

export default Services;