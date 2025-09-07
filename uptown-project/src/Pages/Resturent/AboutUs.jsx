import { BadgePercent, Truck, Utensils } from 'lucide-react';
import React from 'react';

const AboutUs = () => {
    return (
        <div id='about'>
            
            <div className="flex bg-zinc-950 h-screen justify-center w-full items-center">
      <div className="flex flex-col w-full gap-0 max-w-5xl md:flex-row">
        {/* image */}
        <div className="h-[300px] rounded-md w-full about md:h-[400px] md:w-3/5 overflow-hidden">
        </div>

        {/*About us*/}
        <div className="bg-zinc-900 p-[45px] rounded-sm w-full md:w-2/5">
          <h2 className="text-2xl text-amber-400 font-semibold mb-4">About us</h2>
          <br/>
          <p className="text-sm text-white mb-4">
            Our elegant restaurant is a perfect blend of modern cuisine and traditional flavors. We pride ourselves on
            creating a warm and inviting atmosphere for all our guests.
          </p>
          <br/>
          <p className="text-sm text-white mb-6">
            Every dish is crafted with care using the finest ingredients sourced locally whenever possible.
          </p>
          <br/>
            <span className="text-white text-xs">SINCE 2010</span>
        </div>
      </div>
    </div>




    {/* Why choose us section */}
    <div className="bg-zinc-950 text-center w-full pb-[80px]">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-4xl text-white font-bold mb-2">Why choose us?</h2>
          <p className="text-gray-400 text-sm mb-12">We're the ultimate choice for your dining experience</p>

          <div className="flex flex-cols-1 gap-8 md:flex-cols-3">
            {/* Fresh Food */}
            <div className="text-center">
              <div className="flex bg-amber-600/20 h-16 justify-center rounded-full w-16 items-center mb-4 mx-auto">
                <Utensils className="h-9 text-amber-500 w-9" />
              </div>
              <h3 className="text-white font-medium mb-2">Fresh food</h3>
              <p className="text-gray-400 text-sm">We serve the freshest food daily for the best taste experience</p>
            </div>

            {/* Best Offer */}
            <div className="text-center">
              <div className="flex bg-amber-600/20 h-16 justify-center rounded-full w-16 items-center mb-4 mx-auto">
                <BadgePercent className="h-9 text-amber-500 w-9" />
              </div>
              <h3 className="text-white font-medium mb-2">Best offer</h3>
              <p className="text-gray-400 text-sm">We provide the best prices with special deals and discounts</p>
            </div>

            {/* Fast Delivery */}
            <div className="text-center">
              <div className="flex bg-amber-600/20 h-16 justify-center rounded-full w-16 items-center mb-4 mx-auto">
                <Truck className="h-9 text-amber-500 w-9" />
              </div>
              <h3 className="text-white font-medium mb-2">Fast delivery</h3>
              <p className="text-gray-400 text-sm">We ensure your food arrives hot and fresh at your doorstep</p>
            </div>
          </div>
        </div>
      </div>

      

        </div>
    );
};

export default AboutUs;