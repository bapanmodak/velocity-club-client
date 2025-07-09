import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi'; // react-icons theke icon
import Button from './Shared/Button';

const Location = () => {
    // Apnar club-er location-er latitude o longitude
    // Ami Cooch Behar-er ekta sample location bebohar korchi
    const position = [26.3275, 89.4545];
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${position[0]},${position[1]}`;

    return (
        <div className="py-16 md:py-24 bg-base-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-extrabold font-display text-text">
                        Find Us Here
                    </h2>
                    <p className="mt-4 text-lg text-text/80">
                        Visit us for a tour of our state-of-the-art facilities.
                    </p>
                </motion.div>

                {/* Duti column-er jonno container */}
                <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">

                    {/* Bam Diker Column: Thikana o Details */}
                    <motion.div
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6 text-lg"
                    >
                        <div className="flex items-start gap-4">
                            <FiMapPin className="text-primary text-3xl mt-1" />
                            <div>
                                <h3 className="font-bold text-text">Our Address</h3>
                                <p className="text-text/80">
                                    B.S. Road, Near Main Post Office, <br />
                                    Cooch Behar, West Bengal, 736101
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <FiPhone className="text-primary text-2xl" />
                            <div>
                                <h3 className="font-bold text-text">Call Us</h3>
                                <p className="text-text/80">+91 12345 67890</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <FiMail className="text-primary text-2xl" />
                            <div>
                                <h3 className="font-bold text-text">Email Us</h3>
                                <p className="text-text/80">contact@velocityclub.com</p>
                            </div>
                        </div>

                        {/* Google Map Navigation Button */}
                        <div className="pt-4">
                            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                                <Button size="lg" className="w-full md:w-auto">
                                    Get Directions
                                </Button>
                            </a>
                        </div>
                    </motion.div>

                    {/* Dan Diker Column: Interactive Map */}
                    <motion.div
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="mt-12 lg:mt-0 h-96 w-full rounded-lg shadow-2xl overflow-hidden"
                    >
                        <MapContainer center={position} zoom={15} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <Marker position={position}>
                                <Popup>
                                    Velocity Club <br /> Come visit us!
                                </Popup>
                            </Marker>
                        </MapContainer>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Location;