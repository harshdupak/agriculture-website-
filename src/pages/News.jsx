import CommonBanner from "../component/CommonBanner";
import { useNavigate } from "react-router-dom";

import news1 from "../assets/images/heading1.png";
import news2 from "../assets/images/heading2.png";
import news3 from "../assets/images/heading3.png";
import arrow from "../assets/images/arrow.png";

export default function News() {

  const navigate = useNavigate();

  const newsData = [
    { id: 1, img: news1 },
    { id: 2, img: news2 },
    { id: 3, img: news3 },
    { id: 4, img: news1 },
    { id: 5, img: news2 },
    { id: 6, img: news3 },
    { id: 7, img: news1 },
    { id: 8, img: news2 },
    { id: 9, img: news3 },
  ];

  return (
    <>
      <CommonBanner title="NEWS" />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">

            {newsData.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/news/${item.id}`)}
                className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden cursor-pointer w-full max-w-[465px]"
              >

                {/* IMAGE 465x359 main screen */}
                <img
                  src={item.img}
                  alt=""
                  className="
                    w-full
                    h-[220px] sm:h-[260px] md:h-[300px] lg:h-[359px]
                    object-cover
                  "
                />

                <div className="p-4">

                  {/* 14px main screen */}
                  <p className="text-gray-400
                                text-xs sm:text-sm lg:text-[14px]">
                    Heading | 24 MAR.2025
                  </p>

                  {/* 18px main screen */}
                  <h4 className="font-semibold mt-2
                                 text-base sm:text-lg lg:text-[18px]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing
                  </h4>

                  {/* VIEW MORE 16px main screen */}
                  <div className="flex items-center gap-2 mt-4 text-green-600">

                    <img
                      src={arrow}
                      alt=""
                      className="w-5 sm:w-6 lg:w-7 h-auto"
                    />

                    <span className="font-medium
                                     text-sm sm:text-base lg:text-[16px]">
                      VIEW MORE
                    </span>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>
    </>
  );
}