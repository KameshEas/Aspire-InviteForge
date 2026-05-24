import { create } from 'zustand';

export type NodeType = {
  id: string;
  type: string;
  props?: Record<string, any>;
  style?: Record<string, any>;
  children?: NodeType[];
};

type State = {
  tree: NodeType | null;
  selectedId: string | null;
  history: NodeType[];
  future: NodeType[];
  setTree: (t: NodeType) => void;
  selectNode: (id: string | null) => void;
  updateNodeProps: (id: string, patch: Record<string, any>) => void;
  pushHistory: () => void;
  undo: () => void;
  redo: () => void;
};

function deepClone<T>(v: T) {
  return JSON.parse(JSON.stringify(v)) as T;
}

function updateNodeById(node: NodeType, id: string, updater: (n: NodeType) => void): boolean {
  if (node.id === id) {
    updater(node);
    return true;
  }
  if (!node.children) return false;
  for (const child of node.children) {
    if (updateNodeById(child, id, updater)) return true;
  }
  return false;
}

export const useBuilderStore = create<State>((set, get) => ({
  tree: null,
  selectedId: null,
  history: [],
  future: [],
  setTree: (t) => set(() => ({ tree: deepClone(t) })),
  selectNode: (id) => set(() => ({ selectedId: id })),
  updateNodeProps: (id, patch) => {
    const tree = get().tree;
    if (!tree) return;
    const clone = deepClone(tree);
    updateNodeById(clone, id, (n) => {
      n.props = { ...(n.props || {}), ...patch };
    });
    set(() => ({ tree: clone }));
  },
  pushHistory: () => {
    const tree = get().tree;
    if (!tree) return;
    set((s) => ({ history: [...s.history, deepClone(tree)], future: [] }));
  },
  undo: () => {
    const s = get();
    const { history, tree } = s;
    if (history.length === 0 || !tree) return;
    const prev = history[history.length - 1];
    const newHistory = history.slice(0, history.length - 1);
    set(() => ({ tree: deepClone(prev), history: newHistory, future: [deepClone(tree), ...s.future] }));
  },
  redo: () => {
    const s = get();
    const { future, tree } = s;
    if (future.length === 0 || !tree) return;
    const next = future[0];
    const newFuture = future.slice(1);
    set(() => ({ tree: deepClone(next), future: newFuture, history: [...s.history, deepClone(tree)] }));
  },
}));
