import CommonBanner from "../component/CommonBanner";
import { useNavigate } from "react-router-dom";

import s1 from "../assets/images/waterrights.png";
import s2 from "../assets/images/property.png";
import s3 from "../assets/images/propertysales.png";

export default function Services() {
  const navigate = useNavigate();

  const services = [
    { id: 1, img: s1, title: "Water Rights & Sources Analysis" },
    { id: 2, img: s2, title: "Property Valuations" },
    { id: 3, img: s3, title: "Property Sales" },
  ];

  return (
    <>
      <CommonBanner title="SERVICES" />

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">

          {services.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/service/${item.id}`)}
              className="bg-white rounded-xl shadow cursor-pointer hover:shadow-xl transition overflow-hidden w-full max-w-[438px]"
            >

              {/* IMAGE 438x260 main screen */}
              <img
                src={item.img}
                alt=""
                className="
                  w-full
                  h-[200px] sm:h-[220px] md:h-[240px] lg:h-[260px]
                  object-cover
                "
              />

              <div className="p-5">

                {/* TITLE 29px main screen */}
                <h3 className="font-semibold
                               text-lg sm:text-xl md:text-2xl lg:text-[29px]">
                  {item.title}
                </h3>

                {/* PARAGRAPH 14px main screen */}
                <p className="text-black-500 mt-2
                              text-sm sm:text-base lg:text-[14px]
                              leading-relaxed">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  Lorem Ipsum has been the industry's standard. Lorem Ipsum is simply dummy
                  text of the printing and typesetting industry. Lorem Ipsum has been the
                  industry's standard. Lorem Ipsum is simply dummy text of the printing and
                  type setting industry.
                </p>

              </div>

            </div>
          ))}

        </div>
      </section>
    </>
  );
}