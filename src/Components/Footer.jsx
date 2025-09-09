import { Mail, Phone, Clock, MapPin, ArrowUp } from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";
import { useEffect, useState } from "react";

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when user scrolls down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-[#0f1a24] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Logo & About */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/logo-moverie-e1618305088461.png"
              alt="Moverie Logo"
              className="w-40 "
            />
          </div>
          <p className="text-sm leading-relaxed mb-6">
            Duis dictum vestibulum ante vitae ullamcorper. Phasellus ullamcorper
            odio vitae eleifend ultricies lectus.
          </p>
          <div className="flex gap-2">
            <a
              href="#"
              className="bg-yellow-500 p-2 rounded-sm text-black hover:bg-yellow-400"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="bg-yellow-500 p-2 rounded-sm text-black hover:bg-yellow-400"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="bg-yellow-500 p-2 rounded-sm text-black hover:bg-yellow-400"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="#"
              className="bg-yellow-500 p-2 rounded-sm text-black hover:bg-yellow-400"
            >
              <FaYoutube />
            </a>
            <a
              href="#"
              className="bg-yellow-500 p-2 rounded-sm text-black hover:bg-yellow-400"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Support</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="/" className="hover:text-yellow-400">
                Home
              </a>
            </li>
            <li>
              <a href="./About" className="hover:text-yellow-400">
                About
              </a>
            </li>
            <li>
              <a href="./Contact" className="hover:text-yellow-400">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Our Services
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="/blogs" className="hover:text-yellow-400">
                Blogs
              </a>
            </li>
            <li>
              <a href="./blog/1" className="hover:text-yellow-400">
                Blog Details
              </a>
            </li>
          
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="text-yellow-500 w-5 h-5" />
              <span>Simpang Dewa Ruci ST.1760, VIC 8811, Denpasar, Bali</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-yellow-500 w-5 h-5" />
              <span>+(62) 800-567-8990</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-yellow-500 w-5 h-5" />
              <span>moverie@domain.com</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="text-yellow-500 w-5 h-5" />
              <span>08:00 AM - 21:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="bg-[#0c141c] text-center text-gray-400 text-sm py-4">
        Copyright © 2021. All rights reserved.
      </div>

      {/* Scroll to Top Button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-yellow-500 text-black p-3 rounded-full shadow-lg hover:bg-yellow-400 transition"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
