const CallToAction = () => {
  return (
    <section className="relative bg-[#13202e]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between relative z-10 min-h-[350px] sm:min-h-[400px] lg:min-h-[450px]">
        {/* Left Content */}
        <div className="text-white max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Ready To Get Moving? Get Your Free Quote
          </h2>
          <p className="text-gray-300 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo
            consectetur adipiscing.
          </p>
          <p className="text-lg sm:text-xl font-semibold">
            Call Us :{" "}
            <span className="text-yellow-400">+(62) 800-567-8990</span>
          </p>
        </div>

        {/* Right Image with Yellow Background Shape */}
        <div className="relative w-full lg:w-1/1 flex justify-center lg:left-12 lg:justify-end h-full">
          {/* Yellow angled shape full height and full right */}
          <div
            className="absolute inset-y-0 right-0 w-full bg-yellow-500 -z-10"
            style={{
              clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0 100%)",
            }}
          ></div>

          {/* Man Image */}
          <img
            src="https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/deliveryman-in-uniform-holds-parcel-and-phone-GMNT8LD-4.png"
            alt="Delivery Man"
            className="relative h-full max-h-[450px] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
