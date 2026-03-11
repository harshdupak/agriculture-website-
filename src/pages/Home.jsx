import Hero from "../component/Hero";
import AboutSection from "../component/AboutSection";
import Featured from "../component/Featured";
import LatestNews from "../component/LatestNews";

import serviceMain from "../assets/images/image2.png";

import icon1 from "../assets/images/icon1.png";
import icon2 from "../assets/images/icon2.png";
import icon3 from "../assets/images/icon3.png";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <Featured />

      {/* OUR SERVICES SECTION */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              Our Services
            </h2>

            <p className="text-black-500 mt-3 mb-8 text-sm sm:text-base lg:text-lg">
              Comprehensive services designed to support agriculture-related requirements
            </p>

            <div className="space-y-6">

              
              <div className="flex gap-4 items-start">
                <img src={icon1} className="w-10 h-10 sm:w-12 sm:h-12" />
                <div>
                  <h4 className="font-semibold text-base sm:text-lg">
                    Water Rights & Sources Analysis
                  </h4>
                  <p className="text-black-500 text-sm sm:text-base">
                    Lorem ipsum is simply dummy text of the printing.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <img src={icon2} className="w-10 h-10 sm:w-12 sm:h-12" />
                <div>
                  <h4 className="font-semibold text-base sm:text-lg">
                    Property Valuations
                  </h4>
                  <p className="text-gray-500 text-sm sm:text-base">
                    Lorem ipsum is simply dummy text of the printing.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <img src={icon3} className="w-10 h-10 sm:w-12 sm:h-12" />
                <div>
                  <h4 className="font-semibold text-base sm:text-lg">
                    Property Sales
                  </h4>
                  <p className="text-gray-500 text-sm sm:text-base">
                    Lorem ipsum is simply dummy text of the printing.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full">
            <img
              src={serviceMain}
              className="rounded-xl shadow-lg w-full h-[250px] sm:h-[350px] lg:h-[420px] object-cover"
            />
          </div>

        </div>
      </section>

      <LatestNews />
    </>
  );
}