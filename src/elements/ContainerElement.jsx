import React from "react";
import { useDrop } from "react-dnd";
import { useSortable, SortableContext, arrayMove, rectSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import ElementRenderer from "../components/ElementRenderer";

// ----- Sortable Wrapper for Child Elements -----
function SortableItem({ id, children }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
}

// ----- Container as Sub-Canvas -----
export default function ContainerElement({
  id,
  childElements = [],
  setChildren,
  onDrop, // callback from store (addElement)
  layout = "column",
  gap = "gap-4",
  padding = "p-6",
  background = "bg-white",
  border = "border border-gray-200",
  rounded = "rounded-xl",
  shadow = "shadow-md",
  align = "items-start",
  justify = "justify-start",
  gridCols = "grid-cols-3",
  fullWidth = false,
}) {
  const baseClasses = `${padding} ${background} ${border} ${rounded} ${shadow}`;
  const layoutClasses =
    layout === "row"
      ? `flex flex-row ${gap} ${align} ${justify}`
      : layout === "column"
      ? `flex flex-col ${gap} ${align} ${justify}`
      : `grid ${gridCols} ${gap}`;

  // ----- Handle sortable reorder within container -----
  const handleDragEnd = (activeId, overId) => {
    if (!overId || activeId === overId) return;
    const oldIndex = childElements.findIndex((c) => c.id === activeId);
    const newIndex = childElements.findIndex((c) => c.id === overId);
    if (oldIndex === -1 || newIndex === -1) return;
    setChildren(arrayMove(childElements, oldIndex, newIndex));
  };

  // ----- Handle drops from sidebar (react-dnd) -----
  const [{ isOver }, drop] = useDrop(
    () => ({
      accept: "element",
      drop: (item) => {
        if (onDrop) onDrop(item, id); // pass container id as parent
      },
      collect: (monitor) => ({ isOver: !!monitor.isOver() }),
    }),
    [onDrop]
  );

  return (
    <div
      ref={drop}
      id={id}
      className={`${baseClasses} ${layoutClasses} ${
        fullWidth ? "w-full" : "w-auto"
      } transition-all duration-300 hover:shadow-lg min-h-[100px] relative p-2 border-2 ${
        isOver ? "border-indigo-400 bg-indigo-50" : "border-dashed border-gray-200"
      }`}
    >
      {childElements.length > 0 ? (
        <SortableContext items={childElements.map((c) => c.id)} strategy={rectSortingStrategy}>
          {childElements.map((child) => (
            <SortableItem key={child.id} id={child.id}>
              <ElementRenderer element={child} onDrop={onDrop} />
            </SortableItem>
          ))}
        </SortableContext>
      ) : (
        <p className="text-gray-500 text-sm italic text-center py-4">Drop elements here</p>
      )}
    </div>
  );
}
