import React from "react";
import { useDrop } from "react-dnd";
import useBuilderStore from "../store/builderStore";
import ElementRenderer from "./ElementRenderer";

export default function Canvas() {
  const elements = useBuilderStore((s) => s.elements);
  const addElement = useBuilderStore((s) => s.addElement);
  const selectElement = useBuilderStore((s) => s.selectElement);
  const selectedId = useBuilderStore((s) => s.selectedId);
  const mode = useBuilderStore((s) => s.mode);
  const device = useBuilderStore((s) => s.device);
  const setMode = useBuilderStore((s) => s.setMode);
  const setDevice = useBuilderStore((s) => s.setDevice);

  const [{ isOver }, drop] = useDrop(
    () => ({
      accept: "element",
      drop: (item) => {
        addElement(item.type); // add at root level
        return { type: item.type, added: true };
      },
      collect: (monitor) => ({ isOver: !!monitor.isOver() }),
    }),
    [addElement]
  );

  const containerWidth =
    device === "desktop"
      ? "w-[1100px]"
      : device === "tablet"
      ? "w-[800px]"
      : "w-[420px]";

  return (
    <main className="flex-1 bg-gray-50 p-6 overflow-auto transition-all duration-300">
      {/* ---------- Top Bar ---------- */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMode(mode === "edit" ? "preview" : "edit")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              mode === "edit"
                ? "bg-indigo-600 text-white hover:bg-indigo-700"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {mode === "edit" ? "Switch to Preview" : "Back to Edit"}
          </button>

          {mode === "edit" && (
            <div className="flex items-center gap-2 ml-4">
              {["desktop", "tablet", "mobile"].map((d) => (
                <button
                  key={d}
                  onClick={() => setDevice(d)}
                  className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition ${
                    device === d
                      ? "bg-indigo-500 text-white"
                      : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          )}
        </div>

        <span className="text-xs text-gray-400 italic">
          {mode === "edit" ? "Editing Mode" : "Preview Mode"}
        </span>
      </div>

      {/* ---------- Canvas ---------- */}
      <div className="flex justify-center">
        <div
          className={`${containerWidth} bg-white rounded-2xl shadow-xl p-6 relative border border-gray-200 transition-all duration-300`}
        >
          {/* Header */}
          {mode === "edit" && (
            <div className="flex justify-between items-center mb-5 border-b pb-3">
              <div className="text-sm font-medium text-gray-500">Page Preview</div>
              <div className="text-xs text-gray-400 italic">www.yoursite.com/page</div>
            </div>
          )}

          {/* Drop Zone */}
          <div
            ref={mode === "edit" ? drop : null}
            className={`min-h-[480px] rounded-xl transition-all duration-300 ${
              mode === "edit"
                ? isOver
                  ? "border-2 border-dashed border-indigo-400 bg-indigo-50"
                  : "border-2 border-dashed border-gray-200"
                : ""
            } p-6`}
            onClick={() => mode === "edit" && selectElement(null)}
          >
            {elements.length === 0 ? (
              <div className="h-full flex items-center justify-center text-gray-400 text-sm font-medium">
                {mode === "edit"
                  ? "Drop or drag components here to build your page"
                  : "(No elements to preview)"}
              </div>
            ) : (
              <div className="space-y-4">
                {elements.map((el) => {
                  if (!el.props.visible[device]) return null; // device-specific visibility
                  return (
                    <div
                      key={el.id}
                      onClick={(e) => {
                        if (mode === "edit") {
                          e.stopPropagation();
                          selectElement(el.id);
                        }
                      }}
                      className={`transition-all duration-150 rounded-lg ${
                        mode === "edit" && selectedId === el.id
                          ? "ring-2 ring-indigo-500 ring-offset-2"
                          : mode === "edit"
                          ? "hover:ring-1 hover:ring-indigo-300"
                          : ""
                      }`}
                    >
                      <ElementRenderer element={el} onDrop={addElement} />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
