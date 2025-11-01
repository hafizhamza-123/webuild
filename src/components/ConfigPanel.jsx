// src/components/ConfigPanel.jsx
import React from "react";
import useBuilderStore from "../store/builderStore";
import LayersPanel from "./LayersPanel";
import ExportPanel from "./ExportPanel";
import { Settings2 } from "lucide-react";

export default function ConfigPanel() {
  const selectedId = useBuilderStore((s) => s.selectedId);
  const elements = useBuilderStore((s) => s.elements);
  const updateElement = useBuilderStore((s) => s.updateElement);
  const deleteElement = useBuilderStore((s) => s.deleteElement);
  const selected = elements.find((el) => el.id === selectedId);

  return (
    <aside className="w-80 bg-gray-950 text-gray-100 flex flex-col border-l border-gray-800">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 bg-gray-900/80 backdrop-blur">
        <div className="flex items-center gap-2">
          <Settings2 size={16} className="text-indigo-400" />
          <h3 className="font-semibold text-sm tracking-wide uppercase">
            Inspector
          </h3>
        </div>
      </div>

      {/* Scrollable Panel */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-gray-900">
        {/* Properties */}
        <section>
          <h4 className="text-xs uppercase text-gray-400 font-semibold mb-2">
            Element Properties
          </h4>

          {!selected ? (
            <p className="text-gray-500 text-sm">
              No element selected. Click an element to edit its settings.
            </p>
          ) : (
            <>
              <div className="space-y-3">
                {(selected.type === "text" || selected.type === "button") && (
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Text / Label
                    </label>
                    <input
                      className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm text-gray-100 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                      value={selected.props.text || selected.props.label || ""}
                      onChange={(e) =>
                        updateElement(selected.id, {
                          text: e.target.value,
                          label: e.target.value,
                        })
                      }
                    />
                  </div>
                )}

                {selected.type === "image" && (
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Image URL
                    </label>
                    <input
                      className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm text-gray-100 focus:border-indigo-500"
                      value={selected.props.src || ""}
                      onChange={(e) =>
                        updateElement(selected.id, { src: e.target.value })
                      }
                    />
                  </div>
                )}

                {selected.type === "video" && (
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Video URL
                    </label>
                    <input
                      className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm text-gray-100"
                      value={selected.props.src || ""}
                      onChange={(e) =>
                        updateElement(selected.id, { src: e.target.value })
                      }
                    />
                  </div>
                )}

                {selected.type === "tabs" && (
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Tabs JSON
                    </label>
                    <textarea
                      rows={6}
                      className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-xs text-gray-100"
                      value={JSON.stringify(selected.props.tabs || [], null, 2)}
                      onChange={(e) => {
                        try {
                          const val = JSON.parse(e.target.value);
                          updateElement(selected.id, { tabs: val });
                        } catch {}
                      }}
                    />
                  </div>
                )}
              </div>

              <button
                onClick={() => deleteElement(selected.id)}
                className="w-full bg-red-600 text-white py-1.5 mt-4 rounded hover:bg-red-700 text-sm transition"
              >
                Delete Element
              </button>
            </>
          )}
        </section>

        {/* Export Section */}
        <section>
          <ExportPanel />
        </section>

        {/* Layers Section */}
        <section>
          <h4 className="text-xs uppercase text-gray-400 font-semibold mb-2">
            Layers
          </h4>
          <LayersPanel />
        </section>
      </div>
    </aside>
  );
}
