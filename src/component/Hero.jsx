import banner from "../assets/images/firstbanner.png";

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] md:min-h-[85vh] flex items-center">

      {/* IMAGE */}
      <img
        src={banner}
        className="absolute inset-0 w-full h-full object-cover"
        alt=""
      />

      {/* IMAGE SHADOW */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* CONTENT */}
      <div className="relative container mx-auto px-4 sm:px-8 lg:px-12 z-10">

        <div className="text-white max-w-xl text-center md:text-left">

          <span className="inline-block bg-white text-black px-4 py-1 rounded-[26px] text-[15px] mb-4">
            Organic Agricultural Foods
          </span>

          <h1 className="text-[30px] sm:text-[40px] md:text-[45px] lg:text-[50px] xl:text-[54px] font-bold leading-tight">
            Agirculture Listings and Information, All in One Place
          </h1>

          <p className="mt-5 text-[20px] text-white/90">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <button className="mt-6 bg-green-700 hover:bg-green-800 transition px-6 py-3 rounded text-[18px]">
            Browse Listings
          </button>

        </div>

      </div>

    </section>
  );
}