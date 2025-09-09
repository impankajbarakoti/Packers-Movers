// ContactInfo.jsx
import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

const contactInfo = [
  {
    icon: <FaMapMarkerAlt size={30} />,
    title: "Our Office",
    text: ["Simpang Dewa Ruci ST.1760,", "VIC 8811, Denpasar, Bali"],
  },
  {
    icon: <FaPhoneAlt size={30} />,
    title: "Call Us",
    text: ["+(62) 800-567-8990", "1120-7789"],
  },
  {
    icon: <FaEnvelope size={30} />,
    title: "Email Us",
    text: ["moverie@domain.com", "support@domain.com"],
  },
  {
    icon: <FaClock size={30} />,
    title: "Work Hours",
    text: ["Mon - Sat 08:00 AM - 21:00 PM", "Sunday : Closed"],
  },
];

const ContactInfo = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 text-center">
      {/* Heading */}
      <p className="text-yellow-500 font-semibold uppercase mb-2">Contact Us</p>
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Get In Touch</h2>

      {/* Contact Info Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {contactInfo.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center group"
          >
            {/* Icon */}
            <div className="w-20 h-20 border-2 border-yellow-400 rounded-full flex items-center justify-center text-gray-800 mb-4 transition-all duration-300 group-hover:bg-yellow-400 group-hover:text-white">
              {item.icon}
            </div>
            {/* Title */}
            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
            {/* Text */}
            <div className="text-gray-600 text-sm space-y-1">
              {item.text.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ContactInfo;
