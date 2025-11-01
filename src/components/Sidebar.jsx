import React from "react";
import { useDrag } from "react-dnd";

const elements = [
  { type: "text", label: "Text" },
  { type: "button", label: "Button" },
  { type: "image", label: "Image" },
  { type: "video", label: "Video" },
  { type: "input", label: "Input" },
  { type: "container", label: "Container" },
  { type: "tabs", label: "Tabs" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r p-4 flex flex-col">
      <h2 className="text-indigo-600 font-bold text-lg mb-4">WeBuild</h2>
      <nav className="flex-1 space-y-2">
        {elements.map((el) => (
          <DraggableItem key={el.type} type={el.type} label={el.label} />
        ))}
      </nav>

      <div className="mt-4 text-sm text-gray-500">
        <p>Tip: Drag components to the canvas.</p>
      </div>
    </aside>
  );
}

function DraggableItem({ type, label }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "element",
    item: { type },
    collect: (monitor) => ({ isDragging: !!monitor.isDragging() }),
  }));

  return (
    <div
      ref={drag}
      className={`p-2 border rounded-md bg-gray-50 cursor-move flex items-center justify-between ${
        isDragging ? "opacity-50" : "opacity-100"
      }`}
    >
      <span className="text-sm font-medium text-gray-800">{label}</span>
      <span className="text-xs text-gray-400">{type}</span>
    </div>
  );
}
