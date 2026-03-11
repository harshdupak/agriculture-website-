import banner from "../assets/images/banner.png";

export default function CommonBanner({ title }) {
  return (
    <section
      className="relative h-[300px] md:h-[380px] bg-cover bg-center"
      style={{ backgroundImage: `url(${banner})` }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative h-full flex items-center justify-center">
        <h1 className="text-white text-[36px] md:text-[48px] font-bold">
          {title}
        </h1>
      </div>
    </section>
  );
}
