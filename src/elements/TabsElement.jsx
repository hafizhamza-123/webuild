import React, { useState, useEffect } from "react";
import { Plus, X, Settings2, LayoutPanelTop, LayoutPanelLeft, PaintBucket } from "lucide-react";

export default function TabsElement({
  initialTabs = [
    { label: "Tab 1", content: "This is the first tab content." },
    { label: "Tab 2", content: "This is the second tab content." },
  ],
  initialActiveColor = "#4f46e5", // Indigo-600
  initialTextColor = "#374151", // Gray-700
  initialLayout = "horizontal",
  onChange, // ✅ new prop
}) {
  const [tabs, setTabs] = useState(initialTabs);
  const [activeTab, setActiveTab] = useState(0);
  const [activeColor, setActiveColor] = useState(initialActiveColor);
  const [textColor, setTextColor] = useState(initialTextColor);
  const [layout, setLayout] = useState(initialLayout);
  const [showSettings, setShowSettings] = useState(false);

  // ✅ Call onChange whenever tabs, colors, or layout change
  useEffect(() => {
    if (onChange) {
      onChange({ tabs, activeColor, textColor, layout, activeTab });
    }
  }, [tabs, activeColor, textColor, layout, activeTab]);

  const addTab = () =>
    setTabs([...tabs, { label: `Tab ${tabs.length + 1}`, content: "New tab content" }]);

  const removeTab = (index) => {
    if (tabs.length > 1) {
      const updated = tabs.filter((_, i) => i !== index);
      setTabs(updated);
      if (activeTab >= updated.length) setActiveTab(updated.length - 1);
    }
  };

  const updateLabel = (index, newLabel) => {
    const updated = [...tabs];
    updated[index].label = newLabel;
    setTabs(updated);
  };

  const updateContent = (index, newContent) => {
    const updated = [...tabs];
    updated[index].content = newContent;
    setTabs(updated);
  };

  return (
    <div className="relative bg-white p-4 rounded-lg shadow-sm border border-gray-200">
      {/* Settings Toolbar */}
      {showSettings && (
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 bg-white shadow-2xl border border-gray-200 rounded-lg px-4 py-2 flex items-center gap-3 z-50"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button onClick={() => setShowSettings(false)} className="text-gray-400 hover:text-gray-600">
            <X size={16} />
          </button>

          {/* Layout Toggle */}
          <button
            onClick={() => setLayout(layout === "horizontal" ? "vertical" : "horizontal")}
            className="p-1 rounded hover:bg-gray-100"
            title="Toggle layout"
          >
            {layout === "horizontal" ? <LayoutPanelLeft size={16} /> : <LayoutPanelTop size={16} />}
          </button>

          {/* Color pickers */}
          <div className="flex items-center gap-2">
            <PaintBucket size={16} className="text-gray-500" />
            <input
              type="color"
              value={activeColor}
              onChange={(e) => setActiveColor(e.target.value)}
              className="w-6 h-6 cursor-pointer"
              title="Active Tab Color"
            />
            <input
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="w-6 h-6 cursor-pointer"
              title="Text Color"
            />
          </div>

          {/* Add Tab */}
          <button
            onClick={addTab}
            className="flex items-center gap-1 text-sm px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
          >
            <Plus size={14} /> Add Tab
          </button>
        </div>
      )}

      {/* Header with Settings Icon */}
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold text-gray-700">Tabs</h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowSettings(!showSettings);
          }}
          className="p-1 rounded hover:bg-gray-100 transition"
        >
          <Settings2 size={18} className="text-gray-600" />
        </button>
      </div>

      {/* Tabs Header */}
      <div
        className={`flex ${layout === "vertical" ? "flex-col w-1/4 float-left border-r" : "flex-row border-b"} mb-3`}
      >
        {tabs.map((tab, i) => (
          <div key={i} className="relative flex items-center group">
            <button
              onClick={() => setActiveTab(i)}
              className={`px-4 py-2 font-medium border-b-2 transition-all duration-200 text-sm ${
                activeTab === i ? "border-current" : "border-transparent hover:bg-gray-50"
              }`}
              style={{
                color: activeTab === i ? activeColor : textColor,
                borderColor: activeTab === i ? activeColor : "transparent",
              }}
            >
              <input
                value={tab.label}
                onChange={(e) => updateLabel(i, e.target.value)}
                className="bg-transparent border-none outline-none text-center w-20"
              />
            </button>
            {tabs.length > 1 && (
              <button
                onClick={() => removeTab(i)}
                className="absolute -right-2 -top-2 bg-white border border-gray-300 rounded-full p-0.5 opacity-0 group-hover:opacity-100 hover:bg-gray-100 transition"
                title="Remove Tab"
              >
                <X size={12} />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Active Tab Content */}
      <div className={`text-gray-700 min-h-[80px] ${layout === "vertical" ? "ml-1/4 pl-4" : ""}`}>
        <div
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) => updateContent(activeTab, e.target.innerText)}
          className="outline-none border border-gray-200 rounded p-3 focus:ring-2 focus:ring-indigo-400"
        >
          {tabs[activeTab].content}
        </div>
      </div>
    </div>
  );
}
