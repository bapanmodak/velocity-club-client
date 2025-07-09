import React from 'react';
import Hero from '../components/Hero/Hero';

import Location from '../components/Location';
import AboutTheClub from '../components/AboutTheClub';
import CouponsSection from '../components/CouponsSection';


const HomePage = () => {
    return (
        <div>

            {/* Banner / Hero section */}
            <Hero />
            <AboutTheClub />
            <Location />
            <CouponsSection />
        </div>
    );
};

export default HomePage;