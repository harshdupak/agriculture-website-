import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useRef } from "react";

import "swiper/css";

import Card from "./Card";

export default function Featured() {

  const swiperRef = useRef(null);

  const data = [
    {
      title: "1,967 +/- Pistachios",
      location: "15 Corridor",        
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    },
    {
      title: "Wine Grape Vineyard",
      location: "Paso Robles, CA",
      image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    },
    {
      title: "Almond Ranch",
      location: "Pixley",
      image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399", 
    },
    {
      title: "1,967 +/- Pistachios",
      location: "15 Corridor",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    },
    {
      title: "Wine Grape Vineyard",
      location: "Paso Robles, CA",
      image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    },
    {
      title: "Almond Ranch",
      location: "Pixley",
      image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399",
    },
  ];

  return (
    <section className="bg-[#5b735f] py-20">

      <div className="container mx-auto px-16">

        {/* Header + Arrows */}
        <div className="flex justify-between items-center">

          <div> 
            <h2 className="text-white text-[48px] font-bold">
              Featured Listings
            </h2>

            <p className="text-white/70 text-[18px] mt-2">
              Lorem ipsum dolor sit amet, dummy adipiscing elit.
            </p>

            <div className="w-[80px] h-[4px] bg-white rounded mt-4"></div>
          </div>

          {/* Custom Arrows */}
          <div className="flex gap-3">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-10 h-10 rounded-full bg-white/30 text-white flex items-center justify-center hover:bg-white/50 transition"
            >
              ←
            </button>

            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="w-10 h-10 rounded-full bg-white text-[#5b735f] flex items-center justify-center hover:bg-gray-200 transition"
            >
              →
            </button>
          </div>

        </div>

        {/* Slider */}
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          spaceBetween={25}
          slidesPerView={3}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="mt-10"
        >
          {data.map((item, i) => (
            <SwiperSlide key={i}>
              <Card {...item} />
            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </section>
  );
}
