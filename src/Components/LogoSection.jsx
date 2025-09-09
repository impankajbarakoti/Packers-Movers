import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const logos = [
  "https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/PEYRAY.png",
  "https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/MQTL8L.png",
  "https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/HPHBLHQ.png",
  "https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/5Z6DUAR.png",
];

const LogoSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Content Section */}
        <div className="space-y-6 order-1 lg:order-1">
          <p className="text-sm font-semibold text-yellow-600 uppercase tracking-wide">
            Our Partners
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-snug">
            Over 150+ Partners <br /> Locations In The World
          </h2>
          <p className="text-gray-600 max-w-lg">
            Proin ullamcorper pretium orci. Donec nec scelerisque leo. Nam massa
            dolor imperdiet nec consequat quisque dapibus. Maecenas malesuada
            faucibus finibus. Donec vitae libero porttitor laoreet sapien
            ultrices.
          </p>

          {/* Logos Carousel */}
          <div className="mt-6">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={30}
              slidesPerView={3}
              loop={true}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                320: { slidesPerView: 2, spaceBetween: 20 },
                640: { slidesPerView: 3, spaceBetween: 30 },
              }}
            >
              {logos.map((logo, index) => (
                <SwiperSlide key={index}>
                  <div className="flex justify-center items-center">
                    <img
                      src={logo}
                      alt={`Logo ${index + 1}`}
                      className="h-14 sm:h-16 object-contain grayscale hover:grayscale-0 transition"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Right Image (World Map) */}
        <div className="relative order-2 lg:order-2">
          <img
            src="https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/world-map-KAKTEK5-1536x872.png"
            alt="World Map"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default LogoSection;
