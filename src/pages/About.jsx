import React from 'react';
import { motion } from 'framer-motion';

const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: 'easeOut' },
    },
};

const staggerSection = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.3,
        },
    },
};

const About = () => {
    return (
        <section className="min-h-screen bg-gray-500 px-6 py-20 lg:px-24 text-white">
            <motion.div
                variants={staggerSection}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="max-w-7xl mx-auto"
            >
                <motion.h2
                    variants={fadeInUp}
                    className="text-5xl lg:text-6xl font-extrabold text-center text-primary mb-6 tracking-tight"
                >
                    About Velocity Club
                </motion.h2>

                <motion.p
                    variants={fadeInUp}
                    className="text-xl text-gray-300 text-center mb-16 max-w-3xl mx-auto leading-relaxed"
                >
                    The ultimate digital companion for modern sports club management. Powering passion, building community.
                </motion.p>

                {/* Our Story */}
                <motion.div variants={fadeInUp} className="mb-16 bg-gray-800/60 backdrop-blur-sm p-6 rounded-2xl shadow-md">
                    <h3 className="text-3xl font-semibold text-primary mb-4 border-b border-gray-600 pb-2">Our Story</h3>
                    <p className="text-lg text-gray-300 leading-relaxed">
                        Founded in 2010 by passionate athletes, Velocity Club began as a grassroots sports initiative. Over time, it has transformed into a full-featured management system that supports community-driven sports activities with ease, speed, and modern tools.
                    </p>
                </motion.div>

                {/* Mission */}
                <motion.div variants={fadeInUp} className="mb-16 bg-gray-800/60 backdrop-blur-sm p-6 rounded-2xl shadow-md">
                    <h3 className="text-3xl font-semibold text-primary mb-4 border-b border-gray-600 pb-2">Our Mission</h3>
                    <p className="text-lg text-gray-300 leading-relaxed">
                        To equip sports clubs with intelligent tools that streamline operations, enhance member experience, and promote fair play and inclusivity in every community.
                    </p>
                </motion.div>

                {/* Features */}
                <motion.div variants={fadeInUp} className="mb-16 bg-gray-800/60 backdrop-blur-sm p-6 rounded-2xl shadow-md">
                    <h3 className="text-3xl font-semibold text-primary mb-4 border-b border-gray-600 pb-2">What We Offer</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-300 list-inside list-disc pl-4">
                        <li>Online member registration & profile management</li>
                        <li>Automated event scheduling & reminders</li>
                        <li>Coach & staff assignment & communication</li>
                        <li>Performance tracking & match statistics</li>
                        <li>Facility & equipment booking system</li>
                        <li>Fee tracking & digital payment support</li>
                        <li>Noticeboard, announcements & feedback</li>
                        <li>Interactive dashboards & analytics</li>
                    </ul>
                </motion.div>

                {/* Community */}
                <motion.div variants={fadeInUp} className="mb-16 bg-gray-800/60 backdrop-blur-sm p-6 rounded-2xl shadow-md">
                    <h3 className="text-3xl font-semibold text-primary mb-4 border-b border-gray-600 pb-2">Community & Growth</h3>
                    <p className="text-lg text-gray-300 leading-relaxed">
                        At the heart of Velocity Club is its vibrant and inclusive community. We host regular tournaments, fitness drives, and leadership programs to engage members of all ages and skill levels. Our focus is on mentorship, discipline, and team-building through sport.
                    </p>
                </motion.div>

                {/* Vision */}
                <motion.div variants={fadeInUp} className="bg-gray-800/60 backdrop-blur-sm p-6 rounded-2xl shadow-md">
                    <h3 className="text-3xl font-semibold text-primary mb-4 border-b border-gray-600 pb-2">Our Vision</h3>
                    <p className="text-lg text-gray-300 leading-relaxed">
                        To become the leading digital infrastructure for sports clubs nationwide — where administration becomes effortless, talent is nurtured, and every athlete feels empowered.
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default About;