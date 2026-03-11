import CommonBanner from "../component/CommonBanner";
import { useParams } from "react-router-dom";

import service1 from "../assets/images/waterrights.png";
import service2 from "../assets/images/property.png";
import service3 from "../assets/images/propertysales.png";

export default function ServiceDetails() {

  const { id } = useParams();

  const servicesData = {
    1: {
      title: "Water Rights & Sources Analysis",
      image: service1,
    },
    2: {
      title: "Property Valuations",
      image: service2,
    },
    3: {
      title: "Property Sales",
      image: service3,
    },
  };

  const service = servicesData[id];

  if (!service) {
    return (
      <div className="py-40 text-center text-3xl">
        Service Not Found
      </div>
    );
  }

  return (
    <>
      <CommonBanner title="DETAILS" />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          <img
            src={service.image}
            alt=""
            className="
              w-full
              h-[260px] sm:h-[400px] md:h-[520px] lg:h-[666px]
              object-cover rounded-xl
              lg:max-w-[1433px]
            "
          />
          <h2 className="mt-8 font-semibold
                         text-xl sm:text-2xl md:text-3xl lg:text-[28px]">
            {service.title}
          </h2>

         
          <p className="mt-4 text-black-600 leading-relaxed
                        text-sm sm:text-base lg:text-[16px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
          </p>

          <p className="mt-4 text-black-600 leading-relaxed
                        text-sm sm:text-base lg:text-[16px]">
           Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
          </p>

          <p className="mt-4 text-black-600 leading-relaxed
                        text-sm sm:text-base lg:text-[16px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
          </p>

          <p className="mt-4 text-black-600 leading-relaxed
                        text-sm sm:text-base lg:text-[16px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
          </p>

        </div>
      </section>z
    </>
  );
}