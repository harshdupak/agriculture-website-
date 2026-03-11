import locationIcon from "../assets/images/location.png";

export default function Card({ title, location, image }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow">

      {/* IMAGE */}
      <img
        src={image}
        alt=""
        className="w-full h-[220px] sm:h-[240px] md:h-[260px] lg:h-[277px] object-cover"
      />

      <div className="p-4">

        {/* TITLE */}
        <h4 className="font-semibold text-base sm:text-lg">
          {title}
        </h4>

        {/* LOCATION */}
        <div className="flex items-center gap-2 mt-1">

          {/* RESPONSIVE ICON */}
          <img
  src={locationIcon}
  alt=""
  className="
    w-[10px] h-[12px]
    sm:w-[12px] sm:h-[14px]
    md:w-[14px] md:h-[16px]
    lg:w-[16px] lg:h-[18px]
  "
/>  

          {/* RESPONSIVE TEXT */}
          <span className="text-sm sm:text-base text-gray-500">
            {location}
          </span>

        </div>

        {/* DESCRIPTION */}
        <p className="text-sm sm:text-base lg:text-[16px] text-gray-600 mt-3 leading-relaxed">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
        </p>

      </div>

    </div>
  );
}