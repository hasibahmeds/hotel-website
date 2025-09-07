import { Star } from 'lucide-react';
import React from 'react';

const OurDishes = () => {
    return (
        <div id='dishes'>
            
            <div className="bg-black h-[1040px] text-white px-4 py-16">
      {/* Dishes Section */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl text-center capitalize font-medium mb-[55px]">You may like one of our dishes</h2>

        {/* Filter tabs */}
        {/* <div className="flex gap-6 mb-8 pt-[20px]">
          <button className="text-amber-500 text-sm hover:text-white">ALL</button>
          <button className="text-gray-400 text-sm hover:text-white">LUNCH</button>
          <button className="text-gray-400 text-sm hover:text-white">DINNER</button>
          <button className="text-gray-400 text-sm hover:text-white">DRINKS</button>
        </div> */}

        {/* Dish Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 sm:grid-cols-2">
          {/* Dish 1 */}
          <div className="bg-zinc-900 rounded-lg overflow-hidden">
            <div className="cardimgone h-48">
            </div>
            <div className="p-4">
              <div className="flex mb-2">
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-gray-400 w-4" />
              </div>
              <h3 className="font-medium mb-1">NY Strip Steak</h3>
              <p className="text-amber-500 font-bold">$19.99</p>
            </div>
          </div>

          {/* Dish 2 */}
          <div className="bg-zinc-900 rounded-lg overflow-hidden">
            <div className="cardimgtow h-48">
            </div>
            <div className="p-4">
              <div className="flex mb-2">
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
              </div>
              <h3 className="font-medium mb-1">Fettuccine Alfredo</h3>
              <p className="text-amber-500 font-bold">$14.99</p>
            </div>
          </div>

          {/* Dish 3 */}
          <div className="bg-zinc-900 rounded-lg overflow-hidden">
            <div className="cardimgthree h-48">
            </div>
            <div className="p-4">
              <div className="flex items-center mb-2">
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-gray-400 w-4" />
              </div>
              <h3 className="font-medium mb-1">Grilled Salmon</h3>
              <p className="text-amber-500 font-bold">$17.99</p>
            </div>
          </div>

          {/* Dish 4 */}
          <div className="bg-zinc-900 rounded-lg overflow-hidden">
            <div className="cardimgfour h-48">
            </div>
            <div className="p-4">
              <div className="flex items-center mb-2">
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-gray-400 w-4" />
                <Star className="h-4 text-gray-400 w-4" />
              </div>
              <h3 className="font-medium mb-1">Caesar Salad</h3>
              <p className="text-amber-500 font-bold">$9.99</p>
            </div>
          </div>
        </div>
      </div>

      {/* Ingredients Section */}
      <div className="text-center max-w-4xl mt-20 mx-auto">
        <div className='mt-[10px]'>
        <h2 className="text-4xl font-medium mb-[45px] text-amber-500">The best ingredients</h2>
        </div>
        <p className="text-md text-gray-300 max-w-2xl mx-auto pb-[40px]">
          We use carefully selected fresh ingredients in all our dishes. Our meat is sourced from local farms, our
          vegetables are organic and fresh, and our herbs are grown in our own garden to ensure the highest quality.
        </p>

        {/* Ingredients Images */}
        <div className="flex justify-center items-center">
          <div className="h-[240px] w-[590px] ingrad hover:scale-110 duration-300 relative">
          </div>

        </div>


        
      </div>
    </div>



        </div>
    );
};

export default OurDishes;