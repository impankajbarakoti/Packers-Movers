import BlogData from "./BlogData";

import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";



const Blogs = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const prevCard = useRef(null);

  useEffect(() => {
    prevCard.current = hoveredCard;
  }, [hoveredCard]);

  return (
    <div className="bg-stone-100 py-16 px-4">
      <div className="max-w-screen-xl mx-auto">
        <h1 className="text-4xl font-semibold mb-12 text-indigo-950 text-center">
          Our Blog
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {BlogData.map((blog, idx) => (
            <motion.div
              key={blog.id}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative p-6 bg-white rounded-xl border border-orange-300 cursor-pointer transition-transform duration-300 ease-in-out shadow-md
                ${hoveredCard === idx ? "scale-105 shadow-xl" : "scale-100"}
              `}
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="object-cover w-full h-44 rounded-lg mb-4 transition-transform duration-300"
              />
              <div className="relative z-10">
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  {blog.title}
                </h2>
                <p className="text-gray-600 mb-4">{blog.excerpt}</p>
                <Link
                  to={`/blog/${blog.id}`}
                  state={blog}
                  className="text-blue-600 hover:text-blue-800 font-medium transition"
                >
                  Read More →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
