import { useState } from "react";
import CommonBanner from "../component/CommonBanner";


export default function Faq() {

  const faqs = [
    "Lorem ipsum is dummy content and text",
    "Lorem ipsum is dummy content and text",
    "Lorem ipsum is dummy content and text",
    "Lorem ipsum is dummy content and text",
    "Lorem ipsum is dummy content and text",
    "Lorem ipsum is dummy content and text", 
    "Lorem ipsum is dummy content and text",
    "Lorem ipsum is dummy content and text",
  ];

  const [active, setActive] = useState(null);

  return (
    <>
      <CommonBanner title="FAQ's" />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-6">

          {faqs.map((item, i) => (

            <div
              key={i}
              className="bg-white shadow rounded border relative"
            >

              {/* GREEN LINE */}
              <span className="absolute left-0 top-0 h-full w-[5px] bg-[#6C8971]" />

              <button
                onClick={() => setActive(active === i ? null : i)}
                className="w-full flex justify-between items-center px-8 py-5 text-left font-semibold"
              >
                {item}

                <span className="text-xl">
                  {active === i ? "˄" : "˅"}
                </span>
              </button>

              {active === i && (
                <div className="px-8 pb-6 text-gray-500">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
                </div>
              )}

            </div>

          ))}

        </div>
      </section>

      
    </>
  );
}