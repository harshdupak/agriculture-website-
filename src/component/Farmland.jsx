import React from "react";

const map1 =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee";

const Farmland = () => {
  return (
    <div className="my-12 space-y-6">

      {/* Title */}
      <div>
        <h2 className="text-[26px] sm:text-[30px] md:text-[34px] lg:text-[38px] font-bold">
          945.1 Acres – Open Farmland
        </h2>
        <p className="text-[18px] lg:text-[20px] font-medium">
          14300 Wildwood Road Wasco, CA 93280
        </p>
      </div>

      {/* Property Details */}
      <div className="bg-white rounded-[20px] shadow p-6">
        <h3 className="text-[22px] md:text-[26px] font-semibold mb-4">
          Property Details
        </h3>
        <hr className="mb-5" />

        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">

          <div>
            <strong>Address:</strong>
            <p>14300 Wildwood Road, Wasco, CA 93280</p>
          </div>

          <div>
            <strong>APN:</strong>
            <p>059-14-007, 009, 010, 011, 012, 035, 036</p>
          </div>

          <div>
            <strong>Acreage:</strong>
            <p>± 945.1 Gross Acres<br />± 885 Net Farmable Acres</p>
          </div>

        </div>
      </div>

      {/* Plantings */}
      <div className="bg-white rounded-[20px] shadow p-6">
        <h3 className="text-[22px] md:text-[26px] font-semibold mb-4">
          Plantings
        </h3>
        <hr className="mb-5" />

        <p>
          Almonds (210 Acres) + Open/Irrigated Crops (675 Acres)
        </p>
      </div>

      {/* Water */}
      <div className="bg-white rounded-[20px] shadow p-6">
        <h3 className="text-[22px] md:text-[26px] font-semibold mb-4">
          Surface Water
        </h3>
        <hr className="mb-5" />

        <p>
          Property receives surface water from Semitropic Water Storage District.
        </p>
      </div>

      {/* Maps */}
      <div className="bg-white rounded-[20px] shadow p-6">
        <h3 className="text-[22px] md:text-[26px] font-semibold mb-4">
          Maps
        </h3>
        <hr className="mb-5" />

        <div className="grid md:grid-cols-3 gap-4">

          {["PROPERTY MAP", "LOCATION MAP", "SOIL MAP"].map((item, i) => (
            <div key={i} className="relative">
              <img
                src={map1}
                className="w-full h-[280px] object-cover rounded-[20px]"
              />

              <div className="absolute top-3 left-3 bg-[#6C8971] text-white px-5 py-2 rounded-full">
                {item}
              </div>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
};

export default Farmland;
