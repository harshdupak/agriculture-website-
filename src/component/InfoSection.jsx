import infoImg from "../assets/images/panorama.png";

export default function InfoSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#f3f3f3]">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div>

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold mb-6">
            Title
          </h2>

          {/* Paragraph 1 */}
          <p className="text-sm sm:text-base lg:text-[18px] text-black-600 leading-relaxed mb-4">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </p>

          {/* Paragraph 2 */}
          <p className="text-sm sm:text-base lg:text-[18px] text-black-600 leading-relaxed">
           Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
          </p>

        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center relative overflow-hidden">

          <img
         src={infoImg}
         alt="info"
         className="w-full sm:max-w-[500px] md:max-w-[580px] lg:w-[642px]
             h-[280px] sm:h-[380px] md:h-[480px] lg:h-[615px]
             object-cover rounded-[10px] opacity-100"
/>

        </div>

      </div>

    </section>
  );
}