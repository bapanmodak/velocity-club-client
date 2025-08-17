import React from "react";

const FeaturedCourts = () => {
    const courts = [
        {
            id: 1,
            name: "Football Turf",
            img: "https://turftown.in/_next/image?url=https%3A%2F%2Fturftown.s3.ap-south-1.amazonaws.com%2Fsuper_admin%2Ftt-1724315703275.webp&w=3840&q=75",
            desc: "7v7 turf with night lighting and premium grass.",
        },
        {
            id: 2,
            name: "Tennis Court",
            img: "https://t3.ftcdn.net/jpg/02/32/88/30/360_F_232883099_h2q9uphANCzZ4FRYvULnIg95UyGYF27m.jpg",
            desc: "Clay & hard courts available with professional facilities.",
        },
        {
            id: 3,
            name: "Badminton Court",
            img: "https://turftown.in/_next/image?url=https%3A%2F%2Fturftown.s3.ap-south-1.amazonaws.com%2Fsuper_admin%2Ftt-1709216960975.webp&w=3840&q=75",
            desc: "Indoor AC badminton courts with synthetic flooring.",
        },
        {
            id: 4,
            name: "Cricket Ground",
            img: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d",
            desc: "Full-size cricket ground with practice nets.",
        },
    ];

    return (
        <section className="py-16 bg-gray-100">
            <div className="max-w-7xl mx-auto text-center mb-10">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">
                    🏅 Featured Courts
                </h2>
                <p className="text-gray-600">
                    Explore our top facilities where members love to play.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
                {courts.map((court) => (
                    <div
                        key={court.id}
                        className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden"
                    >
                        <img
                            src={court.img}
                            alt={court.name}
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-5 text-left">
                            <h3 className="text-xl font-semibold mb-2">{court.name}</h3>
                            <p className="text-gray-600 text-sm mb-4">{court.desc}</p>
                            <p className="bg-blue-600 inline-block text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                                Coming soon!
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FeaturedCourts;
