import { CalendarDays } from "lucide-react";

const news = [
  {
    img: "https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/delivery-man-with-box-e1618304414130.jpg",
    category: "Commercial Moving",
    title: "Load Boards Show Flat Demand & Higher Rates",
    date: "April 6, 2021",
    desc: "Duis dictum vestibulum ante vitae ullamcorper. Ristique phasellus ullamcorper, odio vitae eleifend ultricies lectus orci congue magna.",
  },
  {
    img: "https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/worker-putting-the-box-into-the-boxes-e1618304420185.jpg",
    category: "Householding Moving",
    title: "Packing Shortage Worsens In Every City Nowadays",
    date: "April 6, 2021",
    desc: "Duis dictum vestibulum ante vitae ullamcorper. Ristique phasellus ullamcorper, odio vitae eleifend ultricies lectus orci congue magna.",
  },
];

const sidebarNews = [
  {
    title: "Load Boards Show Flat Demand & Higher Rates",
    date: "April 6, 2021",
  },
  {
    title: "Packing Shortage Worsens In Every City Nowadays",
    date: "April 6, 2021",
  },
  {
    title: "Three Reasons Visibility Matters In Supply Chain",
    date: "April 6, 2021",
  },
  {
    title: "These Are The Voyages of The Starship Enterprise",
    date: "April 6, 2021",
  },
];

const LatestNews = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <div>
          <p className="text-sm font-semibold text-yellow-500 uppercase tracking-wide">
            Our News
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Latest News
          </h2>
        </div>
        <button className="px-6 py-2 bg-gray-900 text-white text-sm font-medium hover:bg-gray-700 transition">
          All News
        </button>
      </div>

      {/* News Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Big News */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {news.map((item, index) => (
            <div key={index} className="bg-white shadow-md">
              {/* Image */}
              <div className="relative">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-56 object-cover"
                />
                <span className="absolute bottom-2 left-2 bg-white text-gray-800 px-3 py-1 text-sm font-medium">
                  {item.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 hover:text-yellow-500 transition">
                  {item.title}
                </h3>
                <div className="flex items-center text-gray-500 text-sm mt-2">
                  <CalendarDays className="w-4 h-4 mr-1" />
                  {item.date}
                </div>
                <p className="text-gray-600 text-sm mt-3">{item.desc}</p>
                <a
                  href="#"
                  className="inline-block mt-4 text-sm font-semibold text-gray-900 hover:text-yellow-500 transition"
                >
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Right Sidebar News */}
        <div className="bg-gray-900 text-white p-6 relative">
          {sidebarNews.map((item, index) => (
            <div key={index} className="mb-6 last:mb-0">
              <h4 className="font-medium hover:text-yellow-500 transition">
                {item.title}
              </h4>
              <div className="flex items-center text-gray-400 text-sm mt-1">
                <CalendarDays className="w-4 h-4 mr-1" />
                {item.date}
              </div>
            </div>
          ))}
          {/* Yellow Shape bottom-right */}
          <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[80px] border-l-transparent border-t-[80px] border-t-yellow-500"></div>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
