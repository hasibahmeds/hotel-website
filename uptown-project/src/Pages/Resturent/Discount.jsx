import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import React from 'react';

const Discount = () => {
    return (
        <div id='discover' className='bg-black h-[858px]'>
            
            <div className="bg-black text-white">
      {/* Discover Section */}
      <div className="bg-center bg-cover h-[300px] text-center w-full discover py-[90px]">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-5xl text-amber-500 font-bold mb-4">Discover</h2>
          <p className="text-md text-gray-300">
            Welcome to our world of culinary delight where tradition meets innovation. Every dish tells a story, every
            meal creates a memory, and every visit leaves you wanting more.
          </p>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="px-4 py-16">
        <div className="max-w-6xl mx-auto">

          <div className="mb-12">
            <h2 className="text-3xl font-medium">What people say about us</h2>
            <br/>
            <p className='text-gray-300'>If you’re a foodie like me, you’ll love this place! The menu has a fantastic selection of dishes,
                 and we loved everything we tried. <br/> We only had good comments about the food. I can’t wait to come back again!</p>
          </div>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Testimonial 1 */}
            <div className="bg-zinc-900 h-[225px] p-6">
              <p className="font-medium mb-2">Tom Wilson</p>
              <div className="flex mb-3">
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
              </div>
              <p className="text-gray-300 text-sm mb-6">
                I enjoyed my meal here. The food was excellent and the service was prompt and friendly.
              </p>
              <div className="pl-[188px]">
                <div className="h-[150px] w-[200px] abcardone hover:rotate-180 duration-700">
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-zinc-900 h-[225px] p-6">
              <p className="font-medium mb-2">Jane Peters</p>
              <div className="flex mb-3">
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
              </div>
              <p className="text-gray-300 text-sm mb-6">
                Great atmosphere, delicious food, and attentive staff. Will definitely be coming back soon!
              </p>
              <div className="pl-[188px]">
                <div className="h-[152px] w-[200px] abcardtwo hover:rotate-180 duration-700">
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-zinc-900 h-[225px] p-6">
              <p className="font-medium mb-2">Sarah Miller</p>
              <div className="flex mb-3">
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
                <Star className="h-4 text-amber-500 w-4 fill-amber-500" />
              </div>
              <p className="text-gray-300 text-sm mb-6">
                I celebrated my birthday here and it was perfect. The chef's special was amazing!
              </p>
              <div className="pl-[188px]">
                <div className="h-[145px] w-[200px] abcardthree hover:rotate-180 duration-700">
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

        </div>
    );
};

export default Discount;