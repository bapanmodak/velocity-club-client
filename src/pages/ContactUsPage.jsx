// import React from 'react';
// import { motion } from 'framer-motion';
// import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import 'leaflet/dist/leaflet.css'; // Don't forget to import this in your main app file
// import { useForm } from 'react-hook-form';
// import Swal from 'sweetalert2';
// import Button from '../components/Shared/Button';

// const ContactPage = () => {
//     // Apnar club-er location-er latitude o longitude
//     const position = [26.3275, 89.4545]; // Sample Cooch Behar coordinates
//     const { register, handleSubmit, reset, formState: { errors } } = useForm();

//     const onSubmit = (data) => {
//         console.log("Form Data:", data);
//         // Ekhane backend-e data pathanor logic thakbe
//         Swal.fire({
//             title: 'Message Sent!',
//             text: 'Thank you for contacting us. We will get back to you shortly.',
//             icon: 'success',
//         });
//         reset(); // Form porishkar kora
//     };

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
//                     Get In Touch
//                 </motion.h1>
//                 <motion.p
//                     initial={{ y: 20, opacity: 0 }}
//                     animate={{ y: 0, opacity: 1 }}
//                     transition={{ duration: 0.7, delay: 0.2 }}
//                     className="mt-4 text-lg max-w-2xl mx-auto"
//                 >
//                     We're here to help and answer any question you might have. We look forward to hearing from you.
//                 </motion.p>
//             </div>

//             {/* Contact Info & Map Section */}
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
//                 <div className="grid md:grid-cols-2 gap-12 items-center">
//                     {/* Left: Contact Details */}
//                     <motion.div
//                         initial={{ x: -100, opacity: 0 }}
//                         whileInView={{ x: 0, opacity: 1 }}
//                         viewport={{ once: true }}
//                         transition={{ duration: 0.8 }}
//                         className="space-y-8"
//                     >
//                         <div className="flex items-start gap-4">
//                             <FiMapPin className="text-primary text-4xl" />
//                             <div>
//                                 <h3 className="text-2xl font-bold font-display">Our Address</h3>
//                                 <p className="text-lg text-text/80 mt-1">B.S. Road, Near Main Post Office, Cooch Behar, West Bengal, 736101</p>
//                             </div>
//                         </div>
//                         <div className="flex items-start gap-4">
//                             <FiPhone className="text-primary text-4xl" />
//                             <div>
//                                 <h3 className="text-2xl font-bold font-display">Call Us</h3>
//                                 <p className="text-lg text-text/80 mt-1">+91 12345 67890</p>
//                             </div>
//                         </div>
//                         <div className="flex items-start gap-4">
//                             <FiMail className="text-primary text-4xl" />
//                             <div>
//                                 <h3 className="text-2xl font-bold font-display">Email Us</h3>
//                                 <p className="text-lg text-text/80 mt-1">contact@velocityclub.com</p>
//                             </div>
//                         </div>
//                     </motion.div>

//                     {/* Right: Map */}
//                     <motion.div
//                         initial={{ x: 100, opacity: 0 }}
//                         whileInView={{ x: 0, opacity: 1 }}
//                         viewport={{ once: true }}
//                         transition={{ duration: 0.8 }}
//                         className="h-96 w-full rounded-lg shadow-2xl overflow-hidden border-4 border-white dark:border-gray-800"
//                     >
//                         <MapContainer center={position} zoom={15} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
//                             <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
//                             <Marker position={position}><Popup>Velocity Club</Popup></Marker>
//                         </MapContainer>
//                     </motion.div>
//                 </div>
//             </div>

//             {/* Contact Form Section */}
//             <div className="bg-background dark:bg-gray-800/50 py-16 md:py-24">
//                 <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
//                         <h2 className="text-4xl font-bold font-display text-center mb-8">Send Us a Message</h2>
//                         <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 p-6 bg-white shadow-lg rounded-2xl">

//                             <div className="grid md:grid-cols-2 gap-6">
//                                 {/* Name Field */}
//                                 <div>
//                                     <label className="block mb-1 font-medium text-gray-700">Name</label>
//                                     <input
//                                         {...register("name", { required: "Name is required" })}
//                                         placeholder="Enter your name"
//                                         className="w-full input input-bordered focus:ring-2 focus:ring-indigo-500 focus:outline-none rounded-xl"
//                                     />
//                                     {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
//                                 </div>

//                                 {/* Email Field */}
//                                 <div>
//                                     <label className="block mb-1 font-medium text-gray-700">Email</label>
//                                     <input
//                                         {...register("email", { required: "A valid email is required" })}
//                                         type="email"
//                                         placeholder="Enter your email"
//                                         className="w-full input input-bordered focus:ring-2 focus:ring-indigo-500 focus:outline-none rounded-xl"
//                                     />
//                                     {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
//                                 </div>
//                             </div>

//                             {/* Subject Field */}
//                             <div>
//                                 <label className="block mb-1 font-medium text-gray-700">Subject</label>
//                                 <input
//                                     {...register("subject")}
//                                     placeholder="Enter subject (optional)"
//                                     className="w-full input input-bordered focus:ring-2 focus:ring-indigo-500 focus:outline-none rounded-xl"
//                                 />
//                             </div>

//                             {/* Message Field */}
//                             <div>
//                                 <label className="block mb-1 font-medium text-gray-700">Message</label>
//                                 <textarea
//                                     {...register("message", { required: "Message cannot be empty" })}
//                                     placeholder="Write your message..."
//                                     className="w-full textarea textarea-bordered h-40 focus:ring-2 focus:ring-indigo-500 focus:outline-none rounded-xl"
//                                 ></textarea>
//                                 {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
//                             </div>

//                             {/* Submit Button */}
//                             <div className="text-center">
//                                 <Button type="submit" size="lg" className="rounded-xl px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white transition-all duration-300">
//                                     Send Message
//                                 </Button>
//                             </div>

//                         </form>

//                     </motion.div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ContactPage;
