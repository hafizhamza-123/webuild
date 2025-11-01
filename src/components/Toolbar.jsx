import React from "react";
import PreviewToggle from "./PreviewToggle";
import useBuilderStore from "../store/builderStore";
import { Monitor, Tablet, Smartphone, Undo2, Redo2, Trash2, Save } from "lucide-react";

export default function Toolbar() {
  const undo = useBuilderStore((s) => s.undo);
  const redo = useBuilderStore((s) => s.redo);
  const clear = useBuilderStore((s) => s.clear);
  const device = useBuilderStore((s) => s.device);
  const setDevice = useBuilderStore((s) => s.setDevice);

  return (
    <header className="h-14 bg-white border-b flex items-center justify-between px-5 shadow-sm">
      {/* Left side */}
      <div className="flex items-center gap-3">
        <div className="text-indigo-600 font-bold text-lg">WeBuild</div>
        <div className="text-sm text-gray-400">/ Product Page</div>
      </div>

      {/* Center - Device Preview */}
      <div className="flex items-center gap-3 bg-gray-100 rounded-lg px-3 py-1">
        <button
          onClick={() => setDevice("desktop")}
          className={`p-1.5 rounded ${device === "desktop" ? "bg-indigo-600 text-white" : "text-gray-700 hover:text-indigo-600"}`}
          title="Desktop View"
        >
          <Monitor size={18} />
        </button>
        <button
          onClick={() => setDevice("tablet")}
          className={`p-1.5 rounded ${device === "tablet" ? "bg-indigo-600 text-white" : "text-gray-700 hover:text-indigo-600"}`}
          title="Tablet View"
        >
          <Tablet size={18} />
        </button>
        <button
          onClick={() => setDevice("mobile")}
          className={`p-1.5 rounded ${device === "mobile" ? "bg-indigo-600 text-white" : "text-gray-700 hover:text-indigo-600"}`}
          title="Mobile View"
        >
          <Smartphone size={18} />
        </button>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <button onClick={undo} className="p-1.5 rounded bg-gray-100 hover:bg-gray-200" title="Undo">
          <Undo2 size={16} />
        </button>
        <button onClick={redo} className="p-1.5 rounded bg-gray-100 hover:bg-gray-200" title="Redo">
          <Redo2 size={16} />
        </button>
        <button onClick={clear} className="p-1.5 rounded bg-red-100 text-red-600 hover:bg-red-200" title="Clear Canvas">
          <Trash2 size={16} />
        </button>

        <PreviewToggle />
        <button className="flex items-center gap-1 px-3 py-1 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
          <Save size={16} /> Save
        </button>
      </div>
    </header>
  );
}
