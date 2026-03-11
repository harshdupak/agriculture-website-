import locationIcon from "../assets/images/location.png";

import img1 from "../assets/images/farmland.png";
import img2 from "../assets/images/growingplants.png";
import img3 from "../assets/images/almonds.png";
import img4 from "../assets/images/orange.png";

export default function Listing() {

  const listings = [
    { id: 1, img: img1, title: "945.1 Acres – Open Farmland", location: "Bakersfield" },
    { id: 2, img: img2, title: "Wine Grape Vineyard", location: "Paso Robles, CA" },
    { id: 3, img: img3, title: "Almond Ranch", location: "Pixley" },
    { id: 4, img: img4, title: "1,967 +/- Pistachios", location: "15 Corridor" },
    { id: 5, img: img2, title: "Wine Grape Vineyard", location: "Paso Robles, CA" },
    { id: 6, img: img3, title: "Almond Ranch", location: "Pixley" },
    { id: 7, img: img4, title: "1,967 +/- Pistachios", location: "15 Corridor" },
    { id: 8, img: img2, title: "Wine Grape Vineyard", location: "Paso Robles, CA" },
    { id: 9, img: img3, title: "Almond Ranch", location: "Pixley" },
  ];

  return (
    <>
      {/* PAGE TITLE */}
      <section className="py-12 sm:py-16 bg-white text-center">

        {/* 48px main screen */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-bold">
          Featured Listings
        </h2>

        {/* 18px main screen */}
        <p className="text-sm sm:text-base lg:text-[18px] text-gray-500 mt-2">
          Lorem ipsum dolor sit amet, dummy adipiscing elit.
        </p>

      </section>

      {/* GRID */}
      <section className="pb-16 sm:pb-20">

       <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">

            {listings.map((item) => (
              <div
                key={item.id}
                onClick={() => window.location.href = `/listing/${item.id}`}
                className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden w-full max-w-[455px] cursor-pointer"
              >

                {/* IMAGE 455x277 main screen */}
                <img
                  src={item.img}
                  alt=""
                  className="w-full 
                             h-[220px] sm:h-[240px] md:h-[260px] lg:h-[277px]
                             object-cover"
                />

                <div className="p-5">

                  {/* 25px main screen */}
                  <h3 className="font-semibold 
                                 text-base sm:text-lg md:text-xl lg:text-[25px]">
                    {item.title}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center gap-2 mt-2">

                    {/* 9x13 icon */}
                    <img
                      src={locationIcon}
                      className="w-[20px] h-[17 px]"
                      alt=""
                    />

                    {/* 18px main screen */}
                    <p className="text-green-600 
                                  text-sm sm:text-base lg:text-[18px]">
                      {item.location}
                    </p>

                  </div>

                  {/* Description 16px main screen */}
                  <p className="text-gray-500 
                                text-sm sm:text-base lg:text-[16px] 
                                mt-3 leading-relaxed">
                   Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>
    </>
  );
}