import React, { useState } from "react";
import emailjs from "emailjs-com";


const ContactUs = () => {


  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });


  const SERVICE_ID = "service_hasib";
  const TEMPLATE_ID = "template_m1nzsd3";
  const PUBLIC_KEY = "FZ8GjZhpHV6XIlGQf";

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, e.target, PUBLIC_KEY)
      .then((result) => {
        alert("Message Sent!");
        setFormData({name: "", email: "", message: ""})
      })
      .catch(() => alert("Oops! Something went wrong. Please try again."));
  };




    return (
        <div id='contact'>
            <div className="bg-stone-950 p-4 text-white lg:p-12 md:p-8 min-h-screen">
      <div className="grid grid-cols-1 gap-8 max-w-6xl md:grid-cols-2 mx-auto">
        {/* Left Column */}
        <div className="relative">
            <div className='mt-[20px]'>
          <h2 className="text-5xl font-bold mb-3 text-amber-500">Uptown Store</h2> <br/>
          <p className="text-gray-300 text-sm max-w-md mb-6">
            Visit our flagship store located in the heart of the city. Experience exceptional dining in an elegant
            atmosphere.
          </p>
          <p className="text-gray-300 text-sm max-w-md mb-8">
            Pre-booked reservations will allow you the best table for the evening. We look forward to serving you.
          </p> <br/>

          <button className="bg-transparent border border-gray-600 text-sm text-white rounded-sm hover:bg-amber-500 mb-[160px] px-7 py-3">
          <a href="#dishes" class="nav-link">Pay now</a></button>
          </div>



          {/* Contact Form */}

          <div className="px-4 w-150">
  <h2 className="text-4xl text-amber-500 font-bold mb-[29px]">Get in touch</h2>
  <form className="space-y-4" onSubmit={handleSubmit}>
    <div className="mb-4">
      <label className="text-white text-xs block mb-1">Email</label>
      <input
        type="email"
        id="email"
        name="email"
        required
        value={formData.email}
        className="bg-zinc-900 border border-zinc-800 p-2 text-sm w-full"
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
    </div>

    <div className="mb-4">
      <label className="text-white text-xs block mb-1">
        Your phone number
      </label>
      <input
        type="tel"
        id="phone"
        name="phone"
        value={formData.phone}
        className="bg-zinc-900 border border-zinc-800 p-2 text-sm w-full"
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
      />
    </div>

    <div className="mb-4">
      <label className="text-white text-xs block mb-1">
        Enter message
      </label>
      <textarea
        id="message"
        name="message"
        required
        rows={5}
        value={formData.message}
        className="bg-zinc-900 border border-zinc-800 h-32 p-2 text-sm w-full"
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
      ></textarea>
    </div>

    <button
      type="submit"
      className="bg-transparent border border-gray-600 text-white py-1 px-3 rounded font-medium transition duration-500 hover:bg-amber-600"
    >
      Send Message
    </button>

    <p className="text-white text-xs mt-2">
      "Submitting this form means you agree to our terms of service" 
    </p>
  </form>
</div>


          {/* Decorative Plant */}
          <div className="h-24 w-24 absolute bottom-0 left-0">
            {/* <Image
              src="/placeholder.svg?height=100&width=100"
              alt="Decorative plant"
              width={96}
              height={96}
              className="object-contain"
            /> */}
          </div>
        </div>

        {/* Right Column */}
        <div className="relative">
          {/* Framed Restaurant Image */}
          <div className="mb-[165px] pl-[125px] relative">
              <div className="h-[310px] w-[360px] relative resimg">
              </div>
          </div>

          {/* Contact Information */}

          <div className="mb-8 pl-[135px]">
            <h3 className="text-4xl font-bold mb-6">Contact to us</h3>
                <br/>
            <div className="mb-4">
              <p className="text-amber-500 text-sm mb-1">Email us at</p>
              <p className="text-white">contact@uptownrestaurant.com</p>
            </div>

            <div className="mb-4">
              <p className="text-amber-500 text-sm mb-1">Phone</p>
              <p className="text-white">(+880) 17820-92023</p>
            </div>

            <div className="mb-8">
              <p className="text-amber-500 text-sm mb-1">Working hours</p>
              <p className="text-white">10:00 AM - 12:00 PM</p>
            </div>
                <br/>
{/* Replace "/reserve-table" with the actual path of your page */}
                <button id="dishes" className="bg-transparent rounded font-medium transition duration-500 border border-gray-600 text-sm text-white hover:bg-amber-600 px-6 py-2">
                <a href="#dishes" class="nav-link">Reserve a table</a>
                </button>

          </div>

          {/* Food Image */}
          <div className="h-40 w-40 absolute bottom-0 right-0">
            {/* <Image
              src="/placeholder.svg?height=200&width=200"
              alt="Food dish"
              width={160}
              height={160}
              className="rounded-full object-contain"
            /> */}
          </div>
        </div>
      </div>
    </div>

        </div>
    );
};

export default ContactUs;