import React from "react";

const SalesPromotion = () => {
    return (
        <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16 px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

                {/* Left Side - Text */}
                <div>
                    <h2 className="text-4xl font-bold mb-4">
                        ⚡ Summer Sports Festival Offer!
                    </h2>
                    <p className="mb-6 text-lg opacity-90">
                        Book your favorite courts now and get up to <span className="font-bold text-yellow-300">30% OFF</span>
                        on Football, Tennis, Badminton & Cricket bookings. Limited time only!
                    </p>
                    <button className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition">
                        Book Now
                    </button>
                </div>

                {/* Right Side - Promo Card */}
                <div className="bg-white text-gray-900 rounded-2xl shadow-xl p-8 text-center">
                    <h3 className="text-2xl font-bold mb-2">🔥 Special Deal</h3>
                    <p className="text-lg mb-4">Get <span className="text-pink-600 font-bold">30% Discount</span> on all weekend bookings.</p>
                    <p className="text-sm text-gray-600 mb-6">Offer valid till: <span className="font-semibold">31st August</span></p>
                    <button className="bg-pink-600 text-white px-5 py-2 rounded-lg hover:bg-pink-700 transition">
                        Grab Offer
                    </button>
                </div>
            </div>
        </section>
    );
};

export default SalesPromotion;
