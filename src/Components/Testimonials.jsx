import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Fred Rodriquez",
    role: "Project Manager",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "Sophia Turner",
    role: "Business Owner",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Phasellus facilisis malesuada blandit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.",
  },
  {
    name: "Michael Smith",
    role: "Logistics Head",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
    text: "Suspendisse potenti. Donec in volutpat ipsum. Ut vitae neque vel risus faucibus feugiat nec a est.",
  },
  {
    name: "Emma Wilson",
    role: "Customer",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    text: "Ut elementum, libero sed placerat gravida, ligula ex tristique ex, vel fermentum purus mi a justo.",
  },
];

const Testimonials = () => {
  return (
    <section
      className="relative bg-cover bg-center py-10 lg:py-16"
      style={{
        backgroundImage:
          "url('https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/white-wall-background.jpg')",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative">
        {/* Left Side Man Image */}
        <div className="flex justify-center lg:justify-start relative">
          <img
            src="https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/deliveryman-in-uniform-holds-carton-box-at-the-car-ZFTZSH2.png"
            alt="Delivery Man"
            className="w-[350px] lg:w-[450px] xl:w-[520px] relative -bottom-10 lg:-bottom-16"
          />
        </div>

        {/* Right Side Testimonials */}
        <div>
          {/* Heading */}
          <p className="text-sm font-semibold text-yellow-500 uppercase tracking-wide">
            Testimonials
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            What Our Client's Said
          </h2>

          {/* Features List */}
          <div className="grid grid-cols-2 gap-3 mb-8 text-sm text-gray-700">
            <p>✔ Your Requirement Is Our Wish</p>
            <p>✔ Save & Secure Move</p>
            <p>✔ Moving Is Quick & Easy</p>
            <p>✔ Delivery On Time</p>
            <p>✔ We Are Affordable</p>
            <p>✔ Transporting Goods</p>
          </div>

          {/* Testimonials Slider */}
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
          >
            {testimonials.map((t, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">{t.name}</h4>
                      <p className="text-sm text-gray-500">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"{t.text}"</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
