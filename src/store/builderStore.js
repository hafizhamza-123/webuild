import { create } from "zustand";
import { nanoid } from "nanoid";

function clone(arr) {
  return JSON.parse(JSON.stringify(arr || []));
}

// Recursive helper to find and update element by ID (for nested containers)
function updateNestedElement(elements, id, updater) {
  return elements.map((el) => {
    if (el.id === id) {
      return updater(el);
    } else if (el.children && el.children.length > 0) {
      return { ...el, children: updateNestedElement(el.children, id, updater) };
    }
    return el;
  });
}

// Recursive helper to find element by ID
function findElement(elements, id) {
  for (const el of elements) {
    if (el.id === id) return el;
    if (el.children && el.children.length > 0) {
      const found = findElement(el.children, id);
      if (found) return found;
    }
  }
  return null;
}

const useBuilderStore = create((set, get) => ({
  elements: [],
  selectedId: null,
  history: [],
  future: [],
  mode: "edit",
  device: "desktop",

  // ------------------ HISTORY ------------------
  pushHistory: () =>
    set((state) => ({
      history: [...state.history, clone(state.elements)],
      future: [],
    })),

  // ------------------ ADD ELEMENT ------------------
  addElement: (type, props = {}, parentId = null) => {
    const id = nanoid();
    const defaultProps = {
      style: {},
      visible: { desktop: true, tablet: true, mobile: true },
      children: [],
      ...props,
    };

    set((state) => {
      let newElements;

      if (parentId) {
        // Add element inside a container
        newElements = updateNestedElement(state.elements, parentId, (parent) => ({
          ...parent,
          children: [
            ...(parent.children || []),
            { id, type, props: defaultProps, children: [] },
          ],
        }));
      } else {
        // Add to root level
        newElements = [
          ...state.elements,
          { id, type, props: defaultProps, children: [] },
        ];
      }

      return {
        elements: newElements,
        history: [...state.history, clone(state.elements)],
        future: [],
      };
    });

    return id;
  },

  // ------------------ SELECT ELEMENT ------------------
  selectElement: (id) => set(() => ({ selectedId: id })),

  // ------------------ UPDATE ELEMENT ------------------
  updateElement: (id, newProps) =>
    set((state) => ({
      elements: updateNestedElement(state.elements, id, (el) => ({
        ...el,
        props: { ...el.props, ...newProps },
      })),
    })),

  // ------------------ CHANGE ELEMENT ------------------
  onChangeElement: (id, updatedProps) => {
    const { elements } = get();

    const updatedElements = updateNestedElement(elements, id, (el) => ({
      ...el,
      props: { ...el.props, ...updatedProps },
    }));

    set((state) => ({
      elements: updatedElements,
      history: [...state.history, clone(state.elements)],
      future: [],
    }));
  },

  // ------------------ DELETE ELEMENT ------------------
  deleteElement: (id) =>
    set((state) => {
      const removeElementRecursively = (elements) =>
        elements
          .filter((el) => el.id !== id)
          .map((el) => ({
            ...el,
            children: removeElementRecursively(el.children || []),
          }));

      const newElements = removeElementRecursively(state.elements);

      return {
        elements: newElements,
        selectedId: state.selectedId === id ? null : state.selectedId,
        history: [...state.history, clone(state.elements)],
        future: [],
      };
    }),

  // ------------------ MOVE ELEMENT ------------------
  moveElement: (id, direction = "up") =>
    set((state) => {
      const moveInArray = (arr, id, direction) => {
        const idx = arr.findIndex((e) => e.id === id);
        if (idx === -1) {
          return arr.map((e) => ({
            ...e,
            children: e.children ? moveInArray(e.children, id, direction) : e.children,
          }));
        }
        const newArr = [...arr];
        if (direction === "up" && idx > 0)
          [newArr[idx - 1], newArr[idx]] = [newArr[idx], newArr[idx - 1]];
        else if (direction === "down" && idx < arr.length - 1)
          [newArr[idx + 1], newArr[idx]] = [newArr[idx], newArr[idx + 1]];
        return newArr;
      };

      return {
        elements: moveInArray(state.elements, id, direction),
        history: [...state.history, clone(state.elements)],
        future: [],
      };
    }),

  // ------------------ NESTED DROP HANDLER ------------------
  onDrop: (active, targetContainerId) => {
    const type = active.data?.current?.type || "text";
    get().addElement(type, {}, targetContainerId);
  },

  // ------------------ UNDO / REDO ------------------
  undo: () =>
    set((state) => {
      if (state.history.length === 0) return {};
      const prev = state.history[state.history.length - 1];
      const nextHistory = state.history.slice(0, -1);
      return {
        elements: prev,
        history: nextHistory,
        future: [clone(state.elements), ...state.future],
        selectedId: null,
      };
    }),

  redo: () =>
    set((state) => {
      if (state.future.length === 0) return {};
      const [next, ...rest] = state.future;
      return {
        elements: next,
        history: [...state.history, clone(state.elements)],
        future: rest,
        selectedId: null,
      };
    }),

  // ------------------ CLEAR / MODE / DEVICE ------------------
  clear: () => set(() => ({ elements: [], selectedId: null, history: [], future: [] })),
  setMode: (mode) => set(() => ({ mode })),
  setDevice: (device) => set(() => ({ device })),
}));

export default useBuilderStore;
