import about1 from "../assets/images/about1.png";

export default function AboutSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

        {/* IMAGE */}
        {/* IMAGE */}
<div className="relative overflow-hidden flex justify-center">

  <img
    src={about1}
    alt="about"
    className="w-full max-w-full sm:max-w-[600px] md:max-w-[720px] lg:w-[842px] h-[250px] sm:h-[320px] md:h-[400px] lg:h-[478px] object-cover rounded-xl"
  />

</div>

        {/* CONTENT */}
        <div className="text-center lg:text-left">

          <p className="text-[#6C8971] font-semibold mb-2 text-base sm:text-lg">
            ABOUT US 
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold mb-4">
          Lorem Ipsum is simply dummy text of the printing and
          </h2>

          <p className="text-sm sm:text-base lg:text-[16px] text-BLACK-500 leading-relaxed mb-6">
           Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry'sLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry'sLorem Ipsum .
           </p>

        </div>

      </div>

    </section>
  );
}