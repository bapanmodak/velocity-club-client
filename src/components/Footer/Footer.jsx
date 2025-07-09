import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import logo from '../../assets/logo.png'; // Apnar logo-r sothik path din

const Footer = () => {
    return (
        <footer className="bg-gray-800 dark:bg-dark text-gray-300 ">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                {/* Footer-er mool content-er jonno grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-start">

                    {/* Column 1: Logo o Description */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2">
                            <img src={logo} alt="Velocity Club Logo" className="h-10" />
                            <span className="font-bold text-xl text-white font-display">Velocity Club</span>
                        </Link>
                        <p className="text-gray-400">
                            The ultimate destination for sports enthusiasts. Join our community and elevate your game.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="md:mx-auto">
                        <h3 className="text-white font-bold tracking-wider uppercase">Quick Links</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link to="/courts" className="hover:text-primary transition-colors">Our Courts</Link></li>
                            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                            <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div className="md:mx-auto">
                        <h3 className="text-white font-bold tracking-wider uppercase">Contact Info</h3>
                        <ul className="mt-4 space-y-2 text-gray-400">
                            <li>B.S. Road, Cooch Behar</li>
                            <li>West Bengal, 736101</li>
                            <li>+91 12345 67890</li>
                            <li>contact@velocityclub.com</li>
                        </ul>
                    </div>

                    {/* Column 4: Social Links */}
                    <div className="md:mx-auto">
                        <h3 className="text-white font-bold tracking-wider uppercase">Follow Us</h3>
                        <div className="flex mt-4 space-x-4 justify-center">
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><FaFacebookF size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><FaTwitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><FaInstagram size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><FaLinkedinIn size={20} /></a>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar: Copyright */}
                <div className="mt-12 pt-8 border-t border-gray-700 text-center">
                    <p className="text-gray-500">&copy; {new Date().getFullYear()} Velocity Club. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;