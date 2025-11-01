import React, { useState, useEffect } from "react";
import { Link as LinkIcon, Settings2, AlignLeft, AlignCenter, AlignRight, X, PaintBucket, Type } from "lucide-react";

export default function ButtonElement({
  label: initialLabel = "Click Me",
  link: initialLink = "#",
  bgColor: initialBgColor = "#2563eb",
  textColor: initialTextColor = "#ffffff",
  padding: initialPadding = "10px 20px",
  borderRadius: initialRadius = "8px",
  align: initialAlign = "center",
  onChange,
}) {
  const [label, setLabel] = useState(initialLabel);
  const [link, setLink] = useState(initialLink);
  const [bgColor, setBgColor] = useState(initialBgColor);
  const [textColor, setTextColor] = useState(initialTextColor);
  const [padding, setPadding] = useState(initialPadding);
  const [borderRadius, setBorderRadius] = useState(initialRadius);
  const [align, setAlign] = useState(initialAlign);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    if (onChange) onChange({ label, link, bgColor, textColor, padding, borderRadius, align });
  }, [label, link, bgColor, textColor, padding, borderRadius, align]);

  return (
    <div className="relative group" style={{ textAlign: align }} onClick={(e) => { e.stopPropagation(); setShowSettings(true); }}>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => setLabel(e.target.innerText)}
        className="inline-block transition-all duration-200 font-semibold focus:ring-2 focus:ring-blue-400 shadow-sm hover:shadow-md"
        style={{ backgroundColor: bgColor, color: textColor, padding, borderRadius, cursor: "pointer", textDecoration: "none" }}
      >
        {label}
      </a>

      {showSettings && (
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 bg-white shadow-xl border border-gray-200 rounded-lg px-4 py-2 flex items-center gap-3 z-40 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={() => setShowSettings(false)} className="text-gray-400 hover:text-gray-600 transition" title="Close"><X size={16} /></button>

          <div className="flex items-center gap-1">
            <Type size={16} className="text-gray-500" />
            <input type="text" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Button Label" className="border rounded px-2 py-1 text-sm w-24" />
          </div>

          <div className="flex items-center gap-1">
            <LinkIcon size={16} className="text-gray-500" />
            <input type="text" value={link} onChange={(e) => setLink(e.target.value)} placeholder="Link URL" className="border rounded px-2 py-1 text-sm w-28" />
          </div>

          <div className="flex items-center gap-2">
            <PaintBucket size={16} className="text-gray-500" />
            <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-6 h-6 cursor-pointer" title="Background Color" />
            <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-6 h-6 cursor-pointer" title="Text Color" />
          </div>

          <div className="flex items-center gap-1 border-l pl-3">
            <button onClick={() => setAlign("left")} className={`p-1 rounded hover:bg-gray-100 ${align === "left" ? "bg-gray-200" : ""}`} title="Align Left"><AlignLeft size={16} /></button>
            <button onClick={() => setAlign("center")} className={`p-1 rounded hover:bg-gray-100 ${align === "center" ? "bg-gray-200" : ""}`} title="Align Center"><AlignCenter size={16} /></button>
            <button onClick={() => setAlign("right")} className={`p-1 rounded hover:bg-gray-100 ${align === "right" ? "bg-gray-200" : ""}`} title="Align Right"><AlignRight size={16} /></button>
          </div>

          <input type="text" value={borderRadius} onChange={(e) => setBorderRadius(e.target.value)} placeholder="Radius" className="border rounded px-2 py-1 text-sm w-16" title="Border Radius" />
        </div>
      )}
    </div>
  );
}
