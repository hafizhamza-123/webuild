import { useState, useEffect } from "react";

export default function VideoElement({
  defaultSrc = "",
  controls = true,
  autoPlay = false,
  loop = false,
  rounded = true,
  onChange,
}) {
  const [src, setSrc] = useState(defaultSrc || "");
  const [fileName, setFileName] = useState("");

  // ✅ Always notify parent on changes
  useEffect(() => {
    if (onChange) onChange({ src, fileName });
  }, [src, fileName]);

  // ✅ Safe embed URL generator
  const getEmbedURL = (url) => {
    if (!url || typeof url !== "string") return "";
    if (url.includes("youtube.com/watch?v=")) {
      const videoId = url.split("v=")[1]?.split("&")[0];
      return `https://www.youtube.com/embed/${videoId}`;
    } else if (url.includes("youtu.be/")) {
      const videoId = url.split("youtu.be/")[1]?.split("?")[0];
      return `https://www.youtube.com/embed/${videoId}`;
    } else if (url.includes("vimeo.com/")) {
      const videoId = url.split("vimeo.com/")[1]?.split("?")[0];
      return `https://player.vimeo.com/video/${videoId}`;
    }
    return url; // mp4/blob URLs
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const videoURL = URL.createObjectURL(file);
      setSrc(videoURL);
      setFileName(file.name);
    }
  };

  const removeFile = () => {
    setSrc("");
    setFileName("");
  };

  const embedSrc = getEmbedURL(src);
  const isEmbed =
    typeof embedSrc === "string" &&
    (embedSrc.includes("youtube.com/embed") ||
      embedSrc.includes("player.vimeo.com"));

  const classNames = `w-full aspect-video ${rounded ? "rounded-lg" : ""} shadow-md`;

  return (
    <div className="flex flex-col space-y-3 w-full">
      {/* Upload options */}
      {!src && (
        <>
          <input
            type="text"
            placeholder="Paste YouTube, Vimeo, or MP4 video URL"
            value={src.startsWith("blob:") ? "" : src}
            onChange={(e) => setSrc(e.target.value)}
            className="border border-gray-300 p-2 rounded-md w-full text-sm focus:ring-2 focus:ring-blue-500"
          />

          <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-md p-4 cursor-pointer hover:border-blue-500 transition">
            <input
              type="file"
              accept="video/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <p className="text-sm text-gray-600">Click to upload a video file</p>
          </label>
        </>
      )}

      {src && (
        <button
          onClick={removeFile}
          className="text-sm text-red-600 hover:text-red-800 underline self-end"
        >
          Remove video
        </button>
      )}

      {embedSrc ? (
        isEmbed ? (
          <iframe
            src={embedSrc}
            title="Embedded Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className={classNames}
          />
        ) : (
          <video
            src={embedSrc}
            controls={controls}
            autoPlay={autoPlay}
            loop={loop}
            className={classNames}
          >
            Your browser does not support the video tag.
          </video>
        )
      ) : (
        <p className="text-gray-500 text-sm italic">No video selected</p>
      )}
    </div>
  );
}
