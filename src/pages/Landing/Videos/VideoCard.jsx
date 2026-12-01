import { FaPlayCircle } from "react-icons/fa";
import { getYoutubeThumbnail } from "../../../utils/youtube";

const VideoCard = ({ video }) => {
  return (
    <a
      href={video.youtubeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-2xl border border-[#282c35] bg-[#16181d] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#f3c26b]/60 hover:shadow-xl hover:shadow-[#f3c26b]/10"
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden bg-[#0f1013]">
        <img
          src={getYoutubeThumbnail(video.youtubeUrl)}
          alt={video.title}
          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="rounded-full bg-[#f3c26b]/20 p-3 backdrop-blur-md border border-[#f3c26b]/40 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#f3c26b]/30">
            <FaPlayCircle className="text-5xl text-[#f3c26b] drop-shadow-lg" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3 p-5">
        <h2 className="line-clamp-2 text-base font-bold leading-6 text-white transition-colors duration-300 group-hover:text-[#f3c26b]">
          {video.title}
        </h2>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#282c35] pt-3">
          <span className="text-xs font-bold text-[#f3c26b] flex items-center gap-1.5">
            ▶ Watch on YouTube
          </span>

          {video.createdAt && (
            <span className="text-xs text-slate-400">
              {new Date(video.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          )}
        </div>
      </div>
    </a>
  );
};

export default VideoCard;
