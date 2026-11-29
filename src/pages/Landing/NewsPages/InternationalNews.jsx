import { internationalNews } from "../../../data/internationalNews ";

function InternationalNews({ id }) {
  return (
    (
      <section
        id={id}
        className="max-w-7xl mx-auto px-6 md:px-8 mt-20 scroll-mt-24"
      >
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
          🌍 আন্তর্জাতিক সংবাদ
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {/* LEFT BIG STORY */}
          <div className="md:col-span-2">
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <img
                src={internationalNews[0].image}
                className="w-full h-[350px] object-cover"
                alt=""
              />

              <div className="absolute bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
                <h2 className="text-xl font-bold">
                  {internationalNews[0].title}
                </h2>
                <p className="text-sm mt-2">
                  {internationalNews[0].description}
                </p>
                <p className="text-xs mt-2 text-slate-200">
                  {internationalNews[0].time}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT LIST */}
          <div className="space-y-4">
            {internationalNews.slice(1).map((news) => (
              <div
                key={news.id}
                className="flex gap-3 bg-white rounded-lg shadow-sm p-3 hover:shadow-md transition"
              >
                <img
                  src={news.image}
                  className="w-20 h-20 object-cover rounded-md"
                />

                <div>
                  <h3 className="text-sm font-semibold line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{news.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  );
}

export default InternationalNews;
