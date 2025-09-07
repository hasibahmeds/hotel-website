import React from "react";
const TasteUptown = () => {
  return (
    <div>
      <div className=" w-full h-screen homeimg">
            {/* Text content */}
            <div className="space-y-6 py-[65px] pl-[50px] pt-[250px]">
              <h1 className="text-4xl text-center md:text-6xl font-serif text-white leading-tight">
                Taste Georgian <br />
                cuisine together <br />
                with <span className="text-amber-500">Uptown</span>
              </h1>
              <div className="pl-[579px]">
              <button

                className=" border border-gray-600 text-white px-8 py-2 text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors duration-300"
              >
                <a href="#about" class="nav-link">Explore</a>
              </button>
              </div>
            </div>
      </div>
    </div>
  );
};

export default TasteUptown;
