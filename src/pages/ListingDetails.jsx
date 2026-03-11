import { useState } from "react";
import banner from "../assets/images/banner.png";

import img1 from "../assets/images/farmland.png";
import img2 from "../assets/images/constructionsite.png";
import img3 from "../assets/images/heavymachinery.png";
import img4 from "../assets/images/farmland.png";

export default function ListingDetails() {

  const images = [img1, img2, img3, img4, img2, img3];
  const [active, setActive] = useState(0);

  return (
    <>
      {/* TOP BANNER */}
      <div
        className="h-[200px] sm:h-[250px] lg:h-[300px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <h1 className="text-white text-2xl sm:text-3xl lg:text-[40px] font-bold">
          DETAILS
        </h1>
      </div>

      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">

          {/* TITLE + ADDRESS */}
          <div className="mb-6">
            <h2 className="font-bold text-2xl sm:text-3xl lg:text-[38px]">
              945.1 Acres – Open Farmland
            </h2>

            <p className="text-black-500 mt-2 text-sm sm:text-base lg:text-[20px]">
              14300 Wildwood Road, Wasco, CA 93280
            </p>
          </div>

          {/* MAIN IMAGE */}
          <div className="relative overflow-hidden rounded-xl">

            <img
              src={images[active]}
              className="w-full h-[260px] sm:h-[400px] md:h-[520px] lg:h-[666px] object-cover lg:max-w-[1433px]"
            />

            <div className="absolute bottom-4 left-4 bg-[#6C8971] text-white px-4 py-2 rounded text-base sm:text-lg lg:text-[40px]">
              Purchase Price: $11,405,460
            </div>
          </div>

          {/* SLIDER */}
          <div className="flex items-center gap-4 mt-6">

            <button
              onClick={() => setActive(active === 0 ? images.length - 1 : active - 1)}
              className="w-10 h-10 bg-gray-200 rounded"
            >
              ‹
            </button>

            <div className="flex gap-3 overflow-hidden">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  onClick={() => setActive(i)}
                  className={`w-[70px] sm:w-[90px] h-[60px] sm:h-[70px] rounded cursor-pointer object-cover ${
                    active === i && "ring-2 ring-green-600"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setActive(active === images.length - 1 ? 0 : active + 1)}
              className="w-10 h-10 bg-[#6C8971] text-white rounded"
            >
              ›
            </button>

          </div>

          {/* PROPERTY DETAILS */}
          <Box title="Property Details">
            <div className="grid md:grid-cols-3 gap-6">
              <div><b>Address:</b><p>14300 Wildwood Road, Wasco, CA</p></div>
              <div><b>APN:</b><p>059-14-007, 009, 010, 011, 012, 035, 036</p></div>
              <div><b>Acreage:</b><p>±945.1 Gross Acres<br />±885 Net Acres</p></div>
            </div>
          </Box>

          {/* PLANTINGS */}
          <Box title="Plantings">
            <div className="grid md:grid-cols-2 gap-10 text-black-600">
              <div>
                <b>Almonds (210 Acres)</b>
                <p className="mt-2">+/- 60 Acres – Butte/Padre<br />+/- 75 Acres – Independence</p>
              </div>

              <div>
                <b>Open/Irrigated Field Crops (675 Acres)</b>
                <p className="mt-2">+/- 525 Acres – Sorghum</p>
              </div>
            </div>
          </Box>

          <Box title="Surface Water">
            <p className="text--60black0">
              The property is located with in and receives surface water from Semi tropic Water Storage District.755.81acreshave+/-2,645.34acre-feetofcontract water entitlement (3.5AF/Acre)that is delivered via six(6)turnouts(Turnout73A,75A,,87A,89A,&93A).The remaining 189.29 acres not have access to contract water but are designated as Intermittent Water Service Area and can receive non contract surface water when available(TurnoutJ41andJ41GW). In 2025 STWSD had two primary charges for contract water lands; a service chargeof $87per acre foot of entitlement, and a variable water chargeof $61 per acre foot delivered. Intermittent Service Area lands were assessed three primary charges; $168/$170/$172per acre foot (when available)and an ET charge if there was an overage on land owner's water budget. In2024/25,on behalf of the STWSD, the Kern County Tax Collector collected $139.40/acre with the 2024/25 property taxes for all parcels.
            </p>
          </Box>

          <Box title="Ground Water">
            <p className="text-v
          black-600">
              The property also has four active wells with one(1) 100HP Electric Turbine Motor and three(3) 125HP Electric Turbine Motors. The property is located within the Semitropic Water Storage District Groundwater Sustainability Agency(SWSDGSA). For more information, visit: http://www.semitropic.com
            </p>
          </Box>

          <Box title="Groundwater Disclosure">
            <p className="text-black-600">
              Sustainable Groundwater Management Act (SGMA) requires groundwater basins to be sustainable by 2040. SGMA requires a Groundwater Sustainability Plan (GSP) by 2020. Said plans may limit ground water pumping. For more information please visit: www.sgma.water.ca.gov/portal.
            </p>
          </Box>

          <Box title="Irrigation">
            <p className="text-black-600">
              The entire property is pipelined together and equipped for flood irrigation. The property has two tail water collection ponds equipped with lift pumps. The property also has a large +/- 1.5 acre reservoir located in the center of the ranch and utilized for irrigating the almond blocks. Two – 75 acre almond blocks are irrigated via fanjet/micro-sprinkler. One – 60 acre almond block is irrigated via dual-line drip. All almond blocks are connected to a sand media filtration system that is fed by 50hp booster pump connected to the reservoir.
            </p>
          </Box>

          <Box title="Remarks">
            <p className="text-black-600">
           Excellent opportunity to purchase a large contiguous property in the desirable growing region of Wasco with 80% of the property containing an SWP Contract for over 2,600 AF providing long term water security.
            </p>
          </Box>

          {/* MAPS */}
          <Box title="Maps">
            <div className="grid md:grid-cols-3 gap-6">
              {[img1, img2, img3].map((m, i) => (
                <img key={i} src={m} className="w-full h-[220px] object-cover rounded-xl" />
              ))}
            </div>
          </Box>

        </div>
      </section>
    </>
  );
}

function Box({ title, children }) {
  return (
    <div className="mt-10 bg-white rounded-xl shadow">

      {/* TITLE → 26px main screen */}
      <h3 className="text-xl sm:text-2xl lg:text-[26px] font-semibold border-b border-gray-300 p-6">
        {title}
      </h3>

      {/* CONTENT → 18px main screen */}
      <div className="p-6 text-sm sm:text-base lg:text-[18px] text-black-600 leading-relaxed">
        {children}
      </div>

    </div>
  );
}