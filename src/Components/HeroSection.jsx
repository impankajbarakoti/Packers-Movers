


import { useEffect } from "react";

const HeroSection = () => {
  useEffect(() => {
    const typingTarget = document.getElementById("typing-text");
    const words = ["Fast & Easy"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentWord = words[wordIndex];
      const currentText = currentWord.substring(0, charIndex);
      typingTarget.textContent = currentText;

      if (!isDeleting && charIndex < currentWord.length) {
        charIndex++;
        setTimeout(type, 120);
      } else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(type, 60);
      } else {
        isDeleting = !isDeleting;
        setTimeout(type, isDeleting ? 1000 : 500);
      }
    }

    type();
  }, []);

  return (
    <div
      className="relative flex items-center h-[800px] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/work-of-delivery-service-staff.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl px-8 md:px-16 py-12 text-left">
        <p className="text-sm uppercase tracking-wide text-black mb-2">
          Provide Best Moving Service
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">
          We Make Moving
          <br />
          <span id="typing-text" className="text-yellow-400"></span>
        </h1>
        <p className="mt-4 text-black max-w-xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <button className="mt-6 bg-yellow-400 text-black px-6 py-3 rounded font-semibold hover:bg-yellow-500 transition">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
