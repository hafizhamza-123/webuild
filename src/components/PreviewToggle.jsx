import React from "react";
import useBuilderStore from "../store/builderStore";
import { Edit3, Eye } from "lucide-react";

export default function PreviewToggle() {
  const mode = useBuilderStore((s) => s.mode);
  const setMode = useBuilderStore((s) => s.setMode);

  return (
    <div className="flex items-center bg-gray-100 rounded-lg overflow-hidden">
      <button
        onClick={() => setMode("edit")}
        className={`flex items-center gap-1 px-3 py-1 text-sm font-medium transition ${
          mode === "edit" ? "bg-indigo-600 text-white" : "text-gray-700 hover:text-indigo-600"
        }`}
      >
        <Edit3 size={14} /> Edit
      </button>
      <button
        onClick={() => setMode("preview")}
        className={`flex items-center gap-1 px-3 py-1 text-sm font-medium transition ${
          mode === "preview" ? "bg-indigo-600 text-white" : "text-gray-700 hover:text-indigo-600"
        }`}
      >
        <Eye size={14} /> Preview
      </button>
    </div>
  );
}
