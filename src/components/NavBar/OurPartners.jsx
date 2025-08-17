import React from "react";
import Marquee from "react-fast-marquee";

const OurPartners = () => {
    const partners = [
        { id: 1, name: "Reliance Jio", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSohZW0W9TJymIUxUO7wDwLLWzxdugPz5FiRw&s" },
        { id: 2, name: "Adani", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Adani_2012_logo.png" },
        { id: 3, name: "Nike", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" },
        { id: 4, name: "Coca Cola", logo: "https://cdn.mos.cms.futurecdn.net/8stH5QZQriowRdziYpK6SY-1200-80.jpg" },
        { id: 5, name: "Red Bull", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfCnPL1FSxMoGNAXw46Ooulp8vTrs3hhttvg&s" },
        { id: 6, name: "Pepsi", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Pepsi_2023.svg/1200px-Pepsi_2023.svg.png" },
        { id: 7, name: "Puma", logo: "https://e7.pngegg.com/pngimages/816/974/png-clipart-puma-logo-puma-logo-sneakers-clothing-brand-adidas-cat-like-mammal-carnivoran.png" },
    ];

    return (
        <section className="bg-gray-100 py-16 px-6">
            <div className="max-w-6xl mx-auto text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                    🤝 Our Partners
                </h2>
                <p className="text-gray-600">
                    We are proud to be associated with leading global brands & sponsors.
                </p>
            </div>

            <Marquee gradient={false} speed={50}>
                {partners.map((partner) => (
                    <div
                        key={partner.id}
                        className="flex items-center justify-center mx-10"
                    >
                        <img
                            src={partner.logo}
                            alt={partner.name}
                            className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition"
                        />
                    </div>
                ))}
            </Marquee>
        </section>
    );
};

export default OurPartners;
