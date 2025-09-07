import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router';
import GoTop from './GoTop';
import { Utensils } from 'lucide-react';

const Footer = () => {
    return (
        <div id='footer' className='bg-stone-900 text-white'>
            
            <footer className="pt-[50px]">
      {/* Footer Top */}
      <div className="container max-w-screen-2xl mx-auto px-4 xl:px-28">
        <div className="grid grid-cols-1 gap-8 mb-10 md:grid-cols-4">
          {/* Company Info */}
          <div>
            <div className="flex gap-2 items-center pb-[30px]">
              <Utensils className="h-7 text-amber-500 w-7" />
              <span className="text-4xl font-medium">UPTOWN</span>
            </div>
 
            <div className="flex gap-6 items-center">
              <FaFacebook className="h-6 w-6 cursor-pointer hover:text-amber-500" />
              <FaTwitter className="h-6 w-6 cursor-pointer hover:text-amber-500" />
              <FaLinkedinIn className="h-6 w-6 cursor-pointer hover:text-amber-500" />
              <FaInstagram className="h-6 w-6 cursor-pointer hover:text-amber-500" />
            </div>
          </div>

          {/* Catalog */}
          <div className='pl-[50px]'>
            <h4 className="font-semibold mb-3 text-amber-500">CATALOG</h4>
            <div className="space-y-2">
              <Link href="#" className="text-sm block hover:text-amber-500">
              Grains
              </Link>
              <Link href="#" className="text-sm block hover:text-amber-500">
              Eggs
              </Link>
              <Link href="#" className="text-sm block hover:text-amber-500">
              Meat
              </Link>
              <Link href="#" className="text-sm block hover:text-amber-500">
              Fish 
              </Link>
              <Link href="#" className="text-sm block hover:text-amber-500">
              Vegetables
              </Link>
            </div>
          </div>

          {/* Customer Services */}
          <div className='pl-[50px]'>
            <h4 className="font-semibold mb-3 text-amber-500">CUSTOMER SERVICES</h4>
            <div className="space-y-2">
              <Link href="#" className="text-sm block hover:text-amber-500">
                Contact Us
              </Link>
              <Link href="#" className="text-sm block hover:text-amber-500">
                Track Your Order
              </Link>
              <Link href="#" className="text-sm block hover:text-amber-500">
                Product Care & Repair
              </Link>
              <Link href="#" className="text-sm block hover:text-amber-500">
                Order Food Pramber
              </Link>
              <Link href="#" className="text-sm block hover:text-amber-500">
                Shipping & Returns
              </Link>
            </div>
          </div>

          {/* About Us */}
          <div className='pl-[130px]'>
            <h4 className="font-semibold mb-3  text-amber-500">ABOUT US</h4>
            <div className="space-y-2">
              <Link href="#" className="text-sm block hover:text-amber-500">
                Our Producers
              </Link>
              <Link href="#" className="text-sm block hover:text-amber-500">
                Sitemap
              </Link>
              <Link href="#" className="text-sm block hover:text-amber-500">
                FAQ
              </Link>
              <Link href="#" className="text-sm block hover:text-amber-500">
                About Us
              </Link>
              <Link href="#" className="text-sm block hover:text-amber-500">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>

         {/* footer bottom */}
         <div className="flex bg-black justify-center items-center max-w-screen-2xl px-4 xl:px-28">
      <button className="flex bg-black justify-center rounded-sm text-white font-semibold gap-2 items-center px-6 py-2">
                <GoTop/>    Scroll To Up
                </button>
      </div>
    </footer>


        </div>
    );
};

export default Footer;