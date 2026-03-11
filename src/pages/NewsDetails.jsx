import CommonBanner from "../component/CommonBanner";
import { useParams } from "react-router-dom";

import news1 from "../assets/images/heading1.png";
import news2 from "../assets/images/heading2.png";
import news3 from "../assets/images/heading3.png";

export default function NewsDetails() {

  const { id } = useParams();

  const newsImages = [
    news1, news2, news3,
    news1, news2, news3,
    news1, news2, news3,
  ];

  const activeImage = newsImages[id - 1];

  return (
    <>
      <CommonBanner title="DETAILS" />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          {/* IMAGE + TEXT ROW */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

            
            <img
              src={activeImage}
              alt=""
              className="
                w-full
                h-[220px] sm:h-[260px] md:h-[280px] lg:h-[291px]
                lg:w-[489px]
                object-cover rounded-lg
              "
            />

            {/* TEXT RIGHT */}
            <div className="text-gray-600 leading-relaxed text-sm sm:text-base lg:text-[19px]">

              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dmmy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer 
              </p>

              <p className="mt-4">
               
              </p>

            </div>

          </div>

          {/* FULL WIDTH TEXT BELOW */}
          <div className="mt-10 text-gray-600 leading-relaxed space-y-4 text-sm sm:text-base lg:text-[19px]">

            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dmmy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not onlyfive centuries, Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply.
            </p>

          </div>

        </div>
      </section>
    </>
  );
}