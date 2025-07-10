import React from 'react';
import { motion } from 'framer-motion';
import Slider from "react-slick";
import Button from '../Shared/Button';


import image1 from '../../assets/banner-image/image-1.png';
import image2 from '../../assets/banner-image/image-2.png';
import image3 from '../../assets/banner-image/image-3.png';
import { Link } from 'react-router';
// import image4 from '../../assets/banner-image/image-4.png';
// import image5 from '../../assets/banner-image/image-5.png';


const slideData = [
    {
        image: image1,
        kicker: "Welcome to Velocity Club",
        headline: "Elevate Your Game, Unleash Your Speed",
        subtext: "World-class facilities for tennis, badminton, squash, and more."
    },
    {
        image: image2,
        kicker: "State-of-the-art Courts",
        headline: "Play on Professional-Grade Surfaces",
        subtext: "Our courts are maintained to the highest standards for your best game."
    },
    {
        image: image3,
        kicker: "Expert Coaching",
        headline: "Train with Certified Professionals",
        subtext: "Unlock your potential with personalized coaching from our expert team."
    },

];

const Hero = () => {

    const settings = {
        dots: true,
        fade: true,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        cssEase: "ease-in-out",
        pauseOnHover: false,
        appendDots: dots => (
            <div style={{ bottom: "30px" }}>
                <ul style={{ margin: "0px" }}> {dots} </ul>
            </div>
        ),
    };


    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: 'easeOut' } },
    };

    return (
        <div className="relative">
            <Slider {...settings}>
                {slideData.map((slide, index) => (
                    // Prottek-ti slide
                    <div key={index} className="relative min-h-[80vh] md:min-h-screen">
                        {/* Background Image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        ></div>
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black opacity-60"></div>

                        {/* Content */}
                        <div className="relative z-10 h-[80vh] md:h-screen flex flex-col items-center justify-center text-center text-white p-4">
                            <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.3 } } }}>
                                <motion.p variants={itemVariants} className="text-lg md:text-xl font-semibold text-primary uppercase tracking-widest">
                                    {slide.kicker}
                                </motion.p>
                                <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl lg:text-7xl font-extrabold mt-4 mb-6 font-display">
                                    {slide.headline}
                                </motion.h1>
                                <motion.p variants={itemVariants} className="max-w-2xl mx-auto text-base md:text-lg text-gray-200">
                                    {slide.subtext}
                                </motion.p>
                                <motion.div variants={itemVariants} className="mt-8">
                                    <Link to="/courts">
                                        <Button variant="primary" size="lg" className="text-lg">
                                            Book a Court Now
                                        </Button>
                                    </Link>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default Hero;