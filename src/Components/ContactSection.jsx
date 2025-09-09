// ContactSection.jsx
import React from "react";

const ContactSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
      {/* Left Side - Google Map */}
      <div className="w-full h-[400px] lg:h-[500px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.3644815086143!2d115.16628577485463!3d-8.779283191249347!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd246bd8b84be3d%3A0x2d748e3ae63dc67f!2sJl.%20Raya%20Taman%20Jimbaran%20No.1%2C%20Jimbaran%2C%20Kec.%20Kuta%20Sel.%2C%20Kabupaten%20Badung%2C%20Bali%2080361%2C%20Indonesia!5e0!3m2!1sen!2sin!4v1704792134247!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          className="rounded-lg shadow-lg"
        ></iframe>
      </div>

      {/* Right Side - Contact Form */}
      <div className="bg-white shadow-lg rounded-lg p-8">
        <p className="text-yellow-500 font-semibold uppercase mb-2">
          Message Us
        </p>
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Send A Message</h2>
        <p className="text-gray-600 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod
          tempor incididunt labore dolore.
        </p>

        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 border rounded focus:ring-2 focus:ring-yellow-400 outline-none"
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full px-4 py-3 border rounded focus:ring-2 focus:ring-yellow-400 outline-none"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 border rounded focus:ring-2 focus:ring-yellow-400 outline-none"
            />
            <input
              type="text"
              placeholder="Your Phone"
              className="w-full px-4 py-3 border rounded focus:ring-2 focus:ring-yellow-400 outline-none"
            />
          </div>
          <textarea
            rows="5"
            placeholder="Your Comment"
            className="w-full px-4 py-3 border rounded focus:ring-2 focus:ring-yellow-400 outline-none"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-yellow-400 text-black font-semibold py-3 rounded hover:bg-yellow-500 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
