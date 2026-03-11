import news1 from "../assets/images/service1.png";
import news2 from "../assets/images/service2.png";
import news3 from "../assets/images/service3.png";
import arrow from "../assets/images/arrow.png";

export default function LatestNews() {

  const newsData = [
    {
      id: 1,
      img: news1,
      heading: "Heading | 24 MAR.2025",
      title: "Lorem ipsum dolor sit amet, consectetur adipiscing consectetur",
    },
    {
      id: 2,
      img: news2,
      heading: "Heading 2 | 24 MAR.2025",
      title: "Lorem ipsum dolor sit amet, consectetur adipiscing consectetur",
    },
    {
      id: 3,
      img: news3,
      heading: "Heading 3 | 24 MAR.2025",
      title: "Lorem ipsum dolor sit amet, consectetur adipiscing consectetur",
    },
  ];

  return (
    <section className="py-20 bg-[#2f3b4b]">

      <div className="container mx-auto ">

        <h2 className="text-3xl font-bold text-white text-[48px]">
          Latest News
        </h2>

        <p className="text-white/70 mt-2 text-[20px]">
          Lorem ipsum is simply dummy text of the printing and typesetting.
        </p>

        <div className="w-[100px] h-[4px] bg-white rounded-full mt-4"></div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">

          {newsData.map((item) => (
            <div
              key={item.id}
              className="rounded-xl overflow-hidden bg-[#2f3b4b]"
             >
              <img
               src={item.img}
               alt=""
               className="object-cover rounded-none w-[420px] h-[320px] mx-auto"
             />


              <div className="p-5">

                <p className="text-[14px] text-white/60">
                  {item.heading}
                </p>

                <h4 className="mt- font-semibold text-white text- [16px]">
                  {item.title}
                </h4>

                {/* VIEW MORE */}
                <div className="flex items-center gap-2 mt-4 text-green-500 cursor-pointer">

                  <img
                    src={arrow}
                    alt="arrow"
                    className="w-22px h-6"
                  />

                  <span className="text-[16px] font-medium">
                    VIEW MORE
                  </span>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
``