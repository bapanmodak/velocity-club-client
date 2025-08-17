import React from 'react';
import Hero from '../components/Hero/Hero';

import Location from '../components/Location';
import AboutTheClub from '../components/AboutTheClub';
import CouponsSection from '../components/CouponsSection';
import Review from '../components/NavBar/Review';
import Newsletter from '../components/NavBar/NewsLetter';
import SalesPromotion from '../components/NavBar/SalesPromotion';
import FeaturedCourts from '../components/NavBar/FeaturedCourts';
import Contact from '../components/NavBar/Contact';
import OurPartners from '../components/NavBar/OurPartners';


const HomePage = () => {
    return (
        <div>

            {/* Banner / Hero section */}
            <Hero />
            <AboutTheClub />
            <Location />
            <Review />
            <SalesPromotion />
            <FeaturedCourts />
            <CouponsSection />
            <Contact />
            <OurPartners />
            <Newsletter />
        </div>
    );
};

export default HomePage;