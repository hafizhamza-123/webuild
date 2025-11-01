import React, { useState, useEffect } from "react";

export default function ImageElement({
  alt = "Image",
  rounded = true,
  defaultWidth = "100%",
  defaultHeight = "auto",
  onChange,
}) {
  const [src, setSrc] = useState("");
  const [width, setWidth] = useState(defaultWidth);
  const [height, setHeight] = useState(defaultHeight);
  const [isRounded, setIsRounded] = useState(rounded);
  const [uploaded, setUploaded] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSrc(url);
      setUploaded(true);
    }
  };

  const confirmRemoveImage = () => {
    setSrc("");
    setUploaded(false);
    setShowPopup(false);
  };

  useEffect(() => {
    if (onChange) onChange({ src, width, height, isRounded });
  }, [src, width, height, isRounded]);

  return (
    <div className="flex flex-col gap-3 items-start w-full relative">
      <div className={`relative w-full flex justify-center items-center border-2 border-dashed rounded-lg p-4 ${src ? "border-transparent" : "border-gray-300"}`} style={{ width, height }}>
        {src ? (
          <>
            <img
              src={src}
              alt={alt}
              style={{ width, height }}
              className={`object-cover transition-all duration-300 cursor-pointer ${isRounded ? "rounded-lg" : ""} shadow-md hover:opacity-80`}
              title="Click to manage image"
              onClick={() => setShowPopup((prev) => !prev)}
            />
            {showPopup && (
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white shadow-lg border border-gray-200 rounded-lg p-4 z-10 animate-fadeIn">
                <p className="text-gray-800 font-medium mb-3 text-center">Image Options</p>
                <div className="flex justify-center gap-3">
                  <button onClick={() => setShowPopup(false)} className="px-3 py-1 text-sm bg-gray-100 rounded-md hover:bg-gray-200">Keep</button>
                  <button onClick={confirmRemoveImage} className="px-3 py-1 text-sm bg-red-500 text-white rounded-md hover:bg-red-600">Remove</button>
                </div>
              </div>
            )}
          </>
        ) : <span className="text-gray-400">No image selected</span>}
      </div>

      {!src && (
        <div className="flex flex-col gap-2 w-full animate-fadeIn">
          <div className="flex flex-col gap-2">
            <label className="font-medium text-gray-700">Upload Image:</label>
            <input type="file" accept="image/*" onChange={handleUpload} className="border p-2 rounded-md cursor-pointer" />

            {!uploaded && (
              <>
                <label className="font-medium text-gray-700">Or enter image URL:</label>
                <input type="text" value={src} onChange={(e) => setSrc(e.target.value)} className="border p-2 rounded-md" placeholder="https://example.com/image.jpg" />
              </>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-medium text-gray-700">Width:</label>
              <input type="text" value={width} onChange={(e) => setWidth(e.target.value)} className="border p-2 w-full rounded-md" placeholder="e.g. 100%, 400px" />
            </div>
            <div>
              <label className="font-medium text-gray-700">Height:</label>
              <input type="text" value={height} onChange={(e) => setHeight(e.target.value)} className="border p-2 w-full rounded-md" placeholder="e.g. auto, 300px" />
            </div>
          </div>

          <div className="flex items-center gap-2 mt-1">
            <input type="checkbox" checked={isRounded} onChange={(e) => setIsRounded(e.target.checked)} />
            <label className="text-gray-700">Rounded Corners</label>
          </div>
        </div>
      )}
    </div>
  );
}
