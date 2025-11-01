import React from "react";
import useBuilderStore from "../store/builderStore";

export default function LayersPanel() {
  const elements = useBuilderStore((s) => s.elements);
  const selectElement = useBuilderStore((s) => s.selectElement);
  const moveElement = useBuilderStore((s) => s.moveElement);
  const deleteElement = useBuilderStore((s) => s.deleteElement);
  const selectedId = useBuilderStore((s) => s.selectedId);

  return (
    <div className="bg-gray-800 rounded-lg p-3">
      <h4 className="text-sm text-gray-300 mb-2 font-semibold">Layers</h4>
      <div className="space-y-2 max-h-64 overflow-auto">
        {elements.length === 0 ? (
          <p className="text-xs text-gray-500">No elements added yet.</p>
        ) : (
          elements.map((el, i) => (
            <div
              key={el.id}
              onClick={() => selectElement(el.id)}
              className={`flex items-center justify-between p-2 rounded cursor-pointer transition ${
                selectedId === el.id
                  ? "bg-indigo-700"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              <div className="flex flex-col">
                <span className="text-sm font-medium capitalize">{el.type}</span>
                <span className="text-xs text-gray-300 truncate">
                  {el.props.text || el.props.label || el.id.slice(0, 6)}
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    moveElement(el.id, "up");
                  }}
                  className="p-1 bg-gray-600 rounded hover:bg-gray-500"
                >
                  ▲
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    moveElement(el.id, "down");
                  }}
                  className="p-1 bg-gray-600 rounded hover:bg-gray-500"
                >
                  ▼
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteElement(el.id);
                  }}
                  className="p-1 bg-red-500 rounded hover:bg-red-600"
                >
                  ✕
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
