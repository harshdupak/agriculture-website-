import { useState } from "react";
import CommonBanner from "../component/CommonBanner";

export default function Contact() {

  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);
  };

  return (
    <>
     
      <CommonBanner title="CONTACT US" />

      <section className="py-20 bg-white relative">

        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12">

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">

            <input placeholder="Name" className="border p-3 w-full rounded" />
            <input placeholder="Email" className="border p-3 w-full rounded" />
            <input placeholder="Phone Number" className="border p-3 w-full rounded" />

            <textarea
              placeholder="Write here..."
              className="border p-3 w-full rounded h-[120px]"
            ></textarea>

            <button
              type="submit"
              className="bg-[#6C8971] text-white px-10 py-3 rounded"
            >
              Submit
            </button>

          </form>

          {/* MAP */}
          <div className="rounded-xl overflow-hidden shadow">
            <iframe
              className="w-full h-full min-h-[350px]"
              src="https://maps.google.com/maps?q=india&t=&z=13&ie=UTF8&iwloc=&output=embed"
            />
          </div>

        </div>

        {/* POPUP */}
        {showPopup && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white p-8 rounded-xl text-center w-[320px]">

              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                ✅
              </div>

              <h3 className="text-xl font-semibold">Successfully</h3>

              <p className="text-gray-500 mt-2">
                Thank you! Your message has been submitted successfully.
              </p>

              <button
                onClick={() => setShowPopup(false)}
                className="mt-6 bg-[#6C8971] text-white px-10 py-2 rounded"
              >
                Ok
              </button>

            </div>

          </div>
        )}

      </section>

      
    </>
  );
}
