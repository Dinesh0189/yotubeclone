import { useNavigate } from "react-router-dom";

function VideoCard({ video }) {
  const navigate = useNavigate();

  const handleClick = () => {
    try {
      const stored = JSON.parse(localStorage.getItem("history")) || [];
      const filtered = stored.filter((v) => v.id !== video.id);
      const entry = {
        id: video.id,
        title: video.title,
        thumbnail: video.thumbnail,
        channel: video.channel,
      };
      const newHistory = [entry, ...filtered].slice(0, 50);
      localStorage.setItem("history", JSON.stringify(newHistory));
    } catch (err) {
      console.error("Failed to update history", err);
    }

    navigate(`/watch/${video.id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-gray-900 rounded-lg overflow-hidden hover:scale-105 transition duration-300 cursor-pointer"
    >
      <div className="w-full aspect-video bg-gray-800">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-3">
        <h3 className="font-semibold text-sm line-clamp-2">
          {video.title}
        </h3>
        <p className="text-white-400 text-xs mt-1">
          {video.channel}
        </p>
      </div>
    </div>
  );
}

export default VideoCard;
