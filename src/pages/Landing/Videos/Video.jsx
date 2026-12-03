import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HiArrowLeft, HiSparkles } from "react-icons/hi";
import VideoCard from "./VideoCard";
import useVideos from "../../../hooks/useVideos";
import sunstarLogo from "../../../assets/SunStarLogo.png";

const Video = () => {
  const { getVideos } = useVideos();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true);
      const res = await getVideos({ page: 1, limit: 50 });
      if (res.success) {
        setVideos(res.data || []);
      }
      setLoading(false);
    };
    fetchVideos();
  }, []);

  return (
    <div className="min-h-screen bg-[#0c0d10] text-slate-100">
      {/* Header */}
      <section className="border-b border-[#282c35] bg-[#0f1013]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <Link
              to="/#videos-section"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-[#f3c26b] transition"
            >
              <HiArrowLeft /> Back to Storefront
            </Link>

            <Link to="/" className="flex items-center gap-2">
              <img
                src={sunstarLogo}
                alt="Sunstar Logo"
                className="h-8 w-auto object-contain"
              />
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold text-[#f3c26b] uppercase tracking-widest bg-[#f3c26b]/10 px-3 py-1 rounded-full border border-[#f3c26b]/20 mb-3">
                <HiSparkles /> Official Video Gallery
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Product Videos & Demos
              </h1>
              <p className="text-slate-400 text-sm mt-2 max-w-2xl">
                Watch real-world beam tests, charging guides, and demonstrations of Sunstar rechargeable flashlights, searchlights, and headlamps.
              </p>
            </div>

            <div className="bg-[#16181d] border border-[#282c35] text-[#f3c26b] px-5 py-3 rounded-xl font-bold text-sm shadow-sm self-start lg:self-auto">
              Total Videos: {videos.length}
            </div>
          </div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading ? (
          <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="animate-pulse bg-[#16181d] rounded-2xl h-64 border border-[#282c35]"
              />
            ))}
          </div>
        ) : videos.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <div className="bg-[#16181d] rounded-2xl shadow-sm border border-[#282c35] p-16 text-center">
            <div className="text-5xl mb-4">🎥</div>
            <h2 className="text-xl font-bold text-white">No Videos Published Yet</h2>
            <p className="text-sm text-slate-400 mt-1">
              Check back soon for product demonstrations and reviews.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Video;
