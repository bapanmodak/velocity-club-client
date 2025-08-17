import React from "react";
import Swal from "sweetalert2";

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();


        Swal.fire({
            title: "Message Sent!",
            text: "We have received your message. We'll get back to you soon.",
            icon: "success",
            confirmButtonColor: "#2563eb",
        });
    };

    return (
        <section className="bg-gray-100 py-16 px-6">
            <div className="max-w-4xl mx-auto text-center mb-10">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">📩 Contact Us</h2>
                <p className="text-gray-600">
                    Have questions or want to book a court? Send us a message and we’ll get back to you soon!
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="max-w-7xl mx-auto bg-white p-8 rounded-xl shadow-lg space-y-6"
            >
                <div className="flex flex-col md:flex-row gap-6">
                    <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                    <input
                        type="email"
                        placeholder="Your Email"
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <textarea
                    placeholder="Your Message"
                    rows="5"
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                ></textarea>

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition w-full md:w-auto"
                >
                    Send Message
                </button>
            </form>
        </section>
    );
};

export default Contact;
