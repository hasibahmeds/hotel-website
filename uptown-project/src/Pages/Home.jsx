import React from 'react';
import TasteUptown from './Resturent/TasteUptown';
import AboutUs from './Resturent/AboutUs';
import OurDishes from './Resturent/OurDishes';
import Discount from './Resturent/Discount';
import ContactUs from './Resturent/ContactUs';
import Footer from './Resturent/Footer';
import Navbar from './Resturent/Navbar';

const Home = () => {
    return (
        <div>
                <Navbar/>
            <TasteUptown/>
            <AboutUs/>
            <OurDishes/>
            <Discount/>
            <ContactUs/>
            <Footer/>
        </div>
    );
};

export default Home;