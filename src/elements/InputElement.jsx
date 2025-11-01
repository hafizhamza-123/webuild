import React, { useState, useEffect } from "react";
import { Settings2, X, Eye, EyeOff } from "lucide-react";

export default function InputElement({
  label: initialLabel = "Full Name",
  placeholder: initialPlaceholder = "Enter your name",
  type: initialType = "text",
  required: initialRequired = false,
  bgColor: initialBgColor = "#ffffff",
  textColor: initialTextColor = "#111827",
  borderColor: initialBorderColor = "#d1d5db",
  borderRadius: initialRadius = "8px",
  padding: initialPadding = "10px 14px",
  fontSize: initialFontSize = "16px",
  width: initialWidth = "100%",
  onChange, // ✅ new prop
}) {
  const [label, setLabel] = useState(initialLabel);
  const [placeholder, setPlaceholder] = useState(initialPlaceholder);
  const [type, setType] = useState(initialType);
  const [required, setRequired] = useState(initialRequired);
  const [bgColor, setBgColor] = useState(initialBgColor);
  const [textColor, setTextColor] = useState(initialTextColor);
  const [borderColor, setBorderColor] = useState(initialBorderColor);
  const [borderRadius, setBorderRadius] = useState(initialRadius);
  const [padding, setPadding] = useState(initialPadding);
  const [fontSize, setFontSize] = useState(initialFontSize);
  const [width, setWidth] = useState(initialWidth);
  const [showSettings, setShowSettings] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // ✅ Trigger onChange whenever any state changes
  useEffect(() => {
    if (onChange) {
      onChange({
        label,
        placeholder,
        type,
        required,
        bgColor,
        textColor,
        borderColor,
        borderRadius,
        padding,
        fontSize,
        width,
      });
    }
  }, [label, placeholder, type, required, bgColor, textColor, borderColor, borderRadius, padding, fontSize, width]);

  return (
    <div
      className="relative group"
      onClick={(e) => {
        e.stopPropagation();
        setShowSettings(true);
      }}
    >
      {/* Label */}
      <label
        className="block mb-1 font-medium"
        style={{ color: textColor, fontSize: "15px" }}
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => setLabel(e.target.innerText)}
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {/* Input Field */}
      <div className="relative">
        <input
          type={type === "password" && showPassword ? "text" : type}
          placeholder={placeholder}
          className="outline-none transition-all duration-200 w-full focus:ring-2 focus:ring-indigo-400"
          style={{
            backgroundColor: bgColor,
            color: textColor,
            borderColor,
            borderRadius,
            padding,
            fontSize,
            borderStyle: "solid",
            borderWidth: "1px",
            width,
          }}
        />

        {/* Password Toggle */}
        {type === "password" && (
          <button
            onClick={() => setShowPassword(!showPassword)}
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>

      {/* Floating Settings Panel */}
      {showSettings && (
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 bg-white shadow-2xl border border-gray-200 rounded-xl p-4 w-80 z-40 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-1">
              <Settings2 size={16} /> Input Field Settings
            </h4>
            <button
              onClick={() => setShowSettings(false)}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            {/* Field Type */}
            <label className="col-span-1">
              Type:
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full border rounded px-2 py-1 mt-1 text-sm"
              >
                <option value="text">Text</option>
                <option value="email">Email</option>
                <option value="password">Password</option>
                <option value="number">Number</option>
                <option value="date">Date</option>
              </select>
            </label>

            {/* Placeholder */}
            <label className="col-span-1">
              Placeholder:
              <input
                type="text"
                value={placeholder}
                onChange={(e) => setPlaceholder(e.target.value)}
                className="w-full border rounded px-2 py-1 mt-1 text-sm"
              />
            </label>

            {/* Required */}
            <label className="col-span-2 flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                checked={required}
                onChange={() => setRequired(!required)}
              />
              Required field
            </label>

            {/* Colors */}
            <label className="col-span-1">
              Text Color:
              <input
                type="color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="w-full h-8 mt-1 cursor-pointer"
              />
            </label>

            <label className="col-span-1">
              Background:
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-full h-8 mt-1 cursor-pointer"
              />
            </label>

            <label className="col-span-1">
              Border Color:
              <input
                type="color"
                value={borderColor}
                onChange={(e) => setBorderColor(e.target.value)}
                className="w-full h-8 mt-1 cursor-pointer"
              />
            </label>

            <label className="col-span-1">
              Border Radius:
              <input
                type="text"
                value={borderRadius}
                onChange={(e) => setBorderRadius(e.target.value)}
                placeholder="e.g. 8px"
                className="w-full border rounded px-2 py-1 mt-1 text-sm"
              />
            </label>

            {/* Spacing */}
            <label className="col-span-1">
              Padding:
              <input
                type="text"
                value={padding}
                onChange={(e) => setPadding(e.target.value)}
                placeholder="10px 14px"
                className="w-full border rounded px-2 py-1 mt-1 text-sm"
              />
            </label>

            <label className="col-span-1">
              Font Size:
              <input
                type="number"
                value={parseInt(fontSize)}
                onChange={(e) => setFontSize(`${e.target.value}px`)}
                min="10"
                max="40"
                className="w-full border rounded px-2 py-1 mt-1 text-sm"
              />
            </label>

            <label className="col-span-2">
              Width:
              <input
                type="text"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                placeholder="e.g. 100% or 300px"
                className="w-full border rounded px-2 py-1 mt-1 text-sm"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
