// import React from 'react';
// import { motion } from 'framer-motion';

// const fadeInUp = {
//     hidden: { opacity: 0, y: 40 },
//     visible: {
//         opacity: 1,
//         y: 0,
//         transition: { duration: 0.8, ease: 'easeOut' },
//     },
// };

// const staggerSection = {
//     hidden: {},
//     visible: {
//         transition: {
//             staggerChildren: 0.2,
//         },
//     },
// };

// const About = () => {
//     return (
//         <div className="bg-background dark:bg-gray-900 text-text">
//             {/* Hero Section */}
//             <div className="bg-primary text-white text-center py-20 md:py-32">
//                 <motion.h1
//                     initial={{ y: -50, opacity: 0 }}
//                     animate={{ y: 0, opacity: 1 }}
//                     transition={{ duration: 0.7 }}
//                     className="text-5xl md:text-7xl font-extrabold font-display"
//                 >
//                     About Velocity Club
//                 </motion.h1>
//                 <motion.p
//                     initial={{ y: 20, opacity: 0 }}
//                     animate={{ y: 0, opacity: 1 }}
//                     transition={{ duration: 0.7, delay: 0.2 }}
//                     className="mt-4 text-lg max-w-2xl mx-auto"
//                 >
//                     Powering passion, building community — discover our mission, values, and journey.
//                 </motion.p>
//             </div>

//             {/* Content Sections */}
//             <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
//                 <motion.div
//                     variants={staggerSection}
//                     initial="hidden"
//                     whileInView="visible"
//                     viewport={{ once: true }}
//                     className="space-y-12"
//                 >
//                     {/* Our Story */}
//                     <motion.div variants={fadeInUp} className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md">
//                         <h3 className="text-3xl font-semibold text-primary mb-4 border-b pb-2">Our Story</h3>
//                         <p className="text-lg text-text/80">
//                             Founded in 2010 by passionate athletes, Velocity Club began as a grassroots sports initiative. Over time, it evolved into a powerful management system for community-based sports — blending technology with team spirit.
//                         </p>
//                     </motion.div>

//                     {/* Our Mission */}
//                     <motion.div variants={fadeInUp} className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md">
//                         <h3 className="text-3xl font-semibold text-primary mb-4 border-b pb-2">Our Mission</h3>
//                         <p className="text-lg text-text/80">
//                             To equip sports clubs with intelligent tools that simplify operations, improve member experience, and ensure inclusivity and fairness for every player.
//                         </p>
//                     </motion.div>

//                     {/* Features */}
//                     <motion.div variants={fadeInUp} className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md">
//                         <h3 className="text-3xl font-semibold text-primary mb-4 border-b pb-2">What We Offer</h3>
//                         <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-text/70 list-disc pl-4">
//                             <li>Online member registration & profile management</li>
//                             <li>Event scheduling & automatic reminders</li>
//                             <li>Coach/staff assignment tools</li>
//                             <li>Performance tracking & statistics</li>
//                             <li>Facility & court booking</li>
//                             <li>Online payments & fee tracking</li>
//                             <li>Announcement & feedback modules</li>
//                             <li>Interactive dashboards & analytics</li>
//                         </ul>
//                     </motion.div>

//                     {/* Community */}
//                     <motion.div variants={fadeInUp} className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md">
//                         <h3 className="text-3xl font-semibold text-primary mb-4 border-b pb-2">Our Community</h3>
//                         <p className="text-lg text-text/80">
//                             Our members span from beginners to pros. Through regular tournaments, mentorship programs, and training drives — we foster growth, discipline, and passion across all levels.
//                         </p>
//                     </motion.div>

//                     {/* Vision */}
//                     <motion.div variants={fadeInUp} className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md">
//                         <h3 className="text-3xl font-semibold text-primary mb-4 border-b pb-2">Our Vision</h3>
//                         <p className="text-lg text-text/80">
//                             To become the #1 digital backbone for sports clubs nationwide — enabling effortless admin, scalable growth, and an empowered community.
//                         </p>
//                     </motion.div>
//                 </motion.div>
//             </section>
//         </div>
//     );
// };

// export default About;
