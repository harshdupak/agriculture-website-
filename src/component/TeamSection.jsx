import team1 from "../assets/images/member1.png";
import team2 from "../assets/images/member2.png";
import team3 from "../assets/images/member3.png";
import team4 from "../assets/images/member4.png";

export default function TeamSection() {
  const team = [
    { img: team1, name: "Team Members Name", post: "Member Post" },
    { img: team2, name: "Team Members Name", post: "Member Post" },
    { img: team3, name: "Team Members Name", post: "Member Post" },
    { img: team4, name: "Team Members Name", post: "Member Post" },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#2f3b4b]">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-bold">
            Our Team Members
          </h2>

          <div className="w-[70px] h-[3px] bg-white mx-auto mt-4"></div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">

          {team.map((item, i) => (
            <div key={i} className="text-center">

              <img
                src={item.img}
                alt=""
                className="w-full sm:w-[280px] md:w-[300px] lg:w-[335px] 
                           h-[240px] sm:h-[280px] md:h-[300px] lg:h-[341px] 
                           object-cover rounded-lg"
              />

              <h4 className="text-white mt-4 font-semibold 
                             text-base sm:text-lg md:text-xl lg:text-[25px]">
                {item.name}
              </h4>

              <p className="text-white/60 
                            text-sm sm:text-base lg:text-[18px]">
                {item.post}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}