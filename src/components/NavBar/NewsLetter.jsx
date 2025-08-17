import React, { useState } from "react";

const Newsletter = () => {
    const [email, setEmail] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email) return;

        console.log("Subscribed Email:", email);

        setSuccess(true);
        setEmail("");

        // 3 sec পর success message auto hide
        setTimeout(() => setSuccess(false), 3000);
    };

    return (
        <section className="bg-gradient-to-r bg-gray-500 py-16 ">
            <div className="max-w-7xl mx-auto text-center text-white">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Subscribe to our Newsletter
                </h2>
                <p className="mb-6 text-lg opacity-90">
                    Get the latest updates about new courts, upcoming events, and exclusive offers!
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col md:flex-row items-center justify-center gap-4"
                >
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full md:w-2/3 px-4 py-3 rounded-xl focus:outline-none border-black border"
                        required
                    />
                    <button
                        type="submit"
                        className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition"
                    >
                        Subscribe
                    </button>
                </form>

                {success && (
                    <p className="mt-4 text-green-300 font-medium">
                        ✅ Thanks for subscribing!
                    </p>
                )}
            </div>
        </section>
    );
};

export default Newsletter;
