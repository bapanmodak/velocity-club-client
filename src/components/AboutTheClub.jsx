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

const AboutTheClub = () => {
    return (
        <section className="bg-gray-900 px-6 py-16 lg:px-24 text-white">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
                className="max-w-5xl mx-auto text-center"
            >
                <motion.h2
                    variants={fadeInUp}
                    className="text-4xl lg:text-5xl font-extrabold text-primary mb-4"
                >
                    About Velocity Club
                </motion.h2>

                <motion.p
                    variants={fadeInUp}
                    className="text-lg text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed"
                >
                    Velocity Club is your all-in-one sports club management system — helping teams organize, connect, and grow with smart digital tools.
                </motion.p>

                {/* History */}
                <motion.div variants={fadeInUp} className="bg-gray-800/60 p-6 rounded-2xl shadow-md mb-8">
                    <h3 className="text-2xl font-semibold text-primary mb-3">Our History</h3>
                    <p className="text-base text-gray-300 leading-relaxed">
                        Established in 2010, Velocity Club began as a local sports group and evolved into a digital platform dedicated to enhancing club operations and community sports engagement.
                    </p>
                </motion.div>

                {/* Mission */}
                <motion.div variants={fadeInUp} className="bg-gray-800/60 p-6 rounded-2xl shadow-md mb-8">
                    <h3 className="text-2xl font-semibold text-primary mb-3">Our Mission</h3>
                    <p className="text-base text-gray-300 leading-relaxed">
                        To simplify sports club operations while fostering an inclusive, passionate community for athletes and organizers alike.
                    </p>
                </motion.div>

                {/* Vision */}
                <motion.div variants={fadeInUp} className="bg-gray-800/60 p-6 rounded-2xl shadow-md">
                    <h3 className="text-2xl font-semibold text-primary mb-3">Our Vision</h3>
                    <p className="text-base text-gray-300 leading-relaxed">
                        To be the leading digital platform for sports clubs, enabling every member to thrive through technology, teamwork, and transparency.
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default AboutTheClub;
