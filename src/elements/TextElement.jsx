import React, { useState, useEffect } from "react";
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  X,
} from "lucide-react";

export default function TextElement({
  text: initialText = "Edit me",
  fontSize: initialFontSize = "18px",
  color: initialColor = "#333333",
  textAlign: initialAlign = "left",
  onChange, // ✅ new prop
}) {
  const [text, setText] = useState(initialText);
  const [fontSize, setFontSize] = useState(initialFontSize);
  const [color, setColor] = useState(initialColor);
  const [textAlign, setTextAlign] = useState(initialAlign);
  const [fontWeight, setFontWeight] = useState("500");
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [lineHeight, setLineHeight] = useState("1.5");
  const [letterSpacing, setLetterSpacing] = useState("0px");
  const [showToolbar, setShowToolbar] = useState(false);
  const [tag, setTag] = useState("p"); // h1, h2, h3, p etc.

  const Tag = tag;

  const handleToolClick = (callback) => callback();

  // ✅ Call onChange whenever any text-related state changes
  useEffect(() => {
    if (onChange) {
      onChange({
        text,
        fontSize,
        color,
        textAlign,
        fontWeight,
        italic,
        underline,
        lineHeight,
        letterSpacing,
        tag,
      });
    }
  }, [text, fontSize, color, textAlign, fontWeight, italic, underline, lineHeight, letterSpacing, tag]);

  return (
    <div
      className="relative group"
      style={{ textAlign }}
      onClick={(e) => {
        e.stopPropagation();
        setShowToolbar(true);
      }}
    >
      {/* Editable text */}
      <Tag
        contentEditable
        suppressContentEditableWarning
        className="outline-none transition-all duration-200 cursor-text"
        style={{
          fontSize,
          color,
          fontWeight,
          fontStyle: italic ? "italic" : "normal",
          textDecoration: underline ? "underline" : "none",
          lineHeight,
          letterSpacing,
          fontFamily: "Inter, sans-serif",
        }}
        onBlur={(e) => setText(e.target.innerText)}
      >
        {text}
      </Tag>

      {/* Toolbar */}
      {showToolbar && (
        <div
          className="absolute -top-14 left-1/2 -translate-x-1/2 bg-white border border-gray-200 shadow-2xl rounded-full px-3 py-2 flex items-center gap-2 z-50 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Text Type Selector */}
          <select
            value={tag}
            onChange={(e) => handleToolClick(() => setTag(e.target.value))}
            className="text-xs border rounded px-2 py-0.5 bg-gray-50 focus:outline-none"
            title="Heading Type"
          >
            <option value="p">Paragraph</option>
            <option value="h1">H1</option>
            <option value="h2">H2</option>
            <option value="h3">H3</option>
            <option value="h4">H4</option>
            <option value="h5">H5</option>
            <option value="h6">H6</option>
          </select>

          <span className="w-px h-5 bg-gray-300 mx-1"></span>

          {/* Font Tools */}
          <button
            onClick={() =>
              handleToolClick(() =>
                setFontWeight(fontWeight === "700" ? "500" : "700")
              )
            }
            className={`p-1.5 rounded hover:bg-gray-100 transition ${fontWeight === "700" ? "bg-gray-200" : ""}`}
            title="Bold"
          >
            <Bold size={16} />
          </button>

          <button
            onClick={() => handleToolClick(() => setItalic(!italic))}
            className={`p-1.5 rounded hover:bg-gray-100 transition ${italic ? "bg-gray-200" : ""}`}
            title="Italic"
          >
            <Italic size={16} />
          </button>

          <button
            onClick={() => handleToolClick(() => setUnderline(!underline))}
            className={`p-1.5 rounded hover:bg-gray-100 transition ${underline ? "bg-gray-200" : ""}`}
            title="Underline"
          >
            <Underline size={16} />
          </button>

          <span className="w-px h-5 bg-gray-300 mx-1"></span>

          {/* Alignment */}
          {[{ align: "left", icon: <AlignLeft size={16} /> },
            { align: "center", icon: <AlignCenter size={16} /> },
            { align: "right", icon: <AlignRight size={16} /> },
            { align: "justify", icon: <AlignJustify size={16} /> }
          ].map(({ align, icon }) => (
            <button
              key={align}
              onClick={() => handleToolClick(() => setTextAlign(align))}
              className={`p-1.5 rounded hover:bg-gray-100 transition ${textAlign === align ? "bg-gray-200" : ""}`}
              title={`Align ${align}`}
            >
              {icon}
            </button>
          ))}

          <span className="w-px h-5 bg-gray-300 mx-1"></span>

          {/* Font Size */}
          <input
            type="number"
            min="10"
            max="100"
            value={parseInt(fontSize)}
            onChange={(e) => handleToolClick(() => setFontSize(`${e.target.value}px`))}
            className="w-14 text-xs border rounded px-1 py-0.5"
            title="Font Size"
          />

          {/* Text Color */}
          <input
            type="color"
            value={color}
            onChange={(e) => handleToolClick(() => setColor(e.target.value))}
            className="w-6 h-6 rounded-full border cursor-pointer"
            title="Text Color"
          />

          {/* Line Height */}
          <input
            type="number"
            step="0.1"
            min="1"
            max="3"
            value={lineHeight}
            onChange={(e) => handleToolClick(() => setLineHeight(e.target.value))}
            className="w-14 text-xs border rounded px-1 py-0.5"
            title="Line Height"
          />

          {/* Letter Spacing */}
          <input
            type="text"
            value={letterSpacing}
            onChange={(e) => handleToolClick(() => setLetterSpacing(e.target.value))}
            placeholder="0px"
            className="w-14 text-xs border rounded px-1 py-0.5"
            title="Letter Spacing"
          />

          {/* Close button */}
          <button
            onClick={() => setShowToolbar(false)}
            className="ml-2 text-gray-400 hover:text-gray-600 transition"
            title="Close Toolbar"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
