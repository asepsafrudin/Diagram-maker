/**
 * Diagram Store (Zustand)
 * Global state management untuk diagram editor
 * 
 * Design Philosophy: Enterprise Sophistication
 * - Centralized state untuk undo/redo
 * - Efficient updates dengan immutability
 */

import { create } from 'zustand';
import { DiagramNode, DiagramEdge, DiagramType, ExportFormat } from '@/types/diagram';

interface DiagramStoreState {
  /* ===== Diagram State ===== */
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  diagramType: DiagramType;
  diagramName: string;
  
  /* ===== History (Undo/Redo) ===== */
  history: Array<{ nodes: DiagramNode[]; edges: DiagramEdge[] }>;
  historyIndex: number;
  
  /* ===== UI State ===== */
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  isExporting: boolean;
  showCommandPalette: boolean;
  
  /* ===== Actions ===== */
  setNodes: (nodes: DiagramNode[]) => void;
  setEdges: (edges: DiagramEdge[]) => void;
  addNode: (node: DiagramNode) => void;
  updateNode: (id: string, updates: Partial<DiagramNode>) => void;
  deleteNode: (id: string) => void;
  
  addEdge: (edge: DiagramEdge) => void;
  updateEdge: (id: string, updates: Partial<DiagramEdge>) => void;
  deleteEdge: (id: string) => void;
  
  setSelectedNode: (id: string | null) => void;
  setSelectedEdge: (id: string | null) => void;
  
  setDiagramType: (type: DiagramType) => void;
  setDiagramName: (name: string) => void;
  
  /* ===== History ===== */
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  
  /* ===== Export ===== */
  setIsExporting: (isExporting: boolean) => void;
  
  /* ===== Command Palette ===== */
  toggleCommandPalette: () => void;
  
  /* ===== Reset ===== */
  reset: () => void;
}

const initialState = {
  nodes: [],
  edges: [],
  diagramType: 'flowchart' as DiagramType,
  diagramName: 'Untitled Diagram',
  history: [{ nodes: [], edges: [] }],
  historyIndex: 0,
  selectedNodeId: null,
  selectedEdgeId: null,
  isExporting: false,
  showCommandPalette: false,
};

export const useDiagramStore = create<DiagramStoreState>((set, get) => ({
  ...initialState,

  /* ===== Node Operations ===== */
  setNodes: (nodes) => {
    set((state) => {
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push({ nodes, edges: state.edges });
      return {
        nodes,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  addNode: (node) => {
    set((state) => {
      const newNodes = [...state.nodes, node];
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push({ nodes: newNodes, edges: state.edges });
      return {
        nodes: newNodes,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  updateNode: (id, updates) => {
    set((state) => {
      const newNodes = state.nodes.map((node) =>
        node.id === id ? { ...node, ...updates } : node
      );
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push({ nodes: newNodes, edges: state.edges });
      return {
        nodes: newNodes,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  deleteNode: (id) => {
    set((state) => {
      const newNodes = state.nodes.filter((node) => node.id !== id);
      const newEdges = state.edges.filter(
        (edge) => edge.source !== id && edge.target !== id
      );
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push({ nodes: newNodes, edges: newEdges });
      return {
        nodes: newNodes,
        edges: newEdges,
        selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  /* ===== Edge Operations ===== */
  setEdges: (edges) => {
    set((state) => {
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push({ nodes: state.nodes, edges });
      return {
        edges,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  addEdge: (edge) => {
    set((state) => {
      const newEdges = [...state.edges, edge];
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push({ nodes: state.nodes, edges: newEdges });
      return {
        edges: newEdges,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  updateEdge: (id, updates) => {
    set((state) => {
      const newEdges = state.edges.map((edge) =>
        edge.id === id ? { ...edge, ...updates } : edge
      );
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push({ nodes: state.nodes, edges: newEdges });
      return {
        edges: newEdges,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  deleteEdge: (id) => {
    set((state) => {
      const newEdges = state.edges.filter((edge) => edge.id !== id);
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push({ nodes: state.nodes, edges: newEdges });
      return {
        edges: newEdges,
        selectedEdgeId: state.selectedEdgeId === id ? null : state.selectedEdgeId,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  /* ===== Selection ===== */
  setSelectedNode: (id) => set({ selectedNodeId: id, selectedEdgeId: null }),
  setSelectedEdge: (id) => set({ selectedEdgeId: id, selectedNodeId: null }),

  /* ===== Diagram Metadata ===== */
  setDiagramType: (type) => set({ diagramType: type }),
  setDiagramName: (name) => set({ diagramName: name }),

  /* ===== History ===== */
  undo: () => {
    set((state) => {
      if (state.historyIndex > 0) {
        const newIndex = state.historyIndex - 1;
        const { nodes, edges } = state.history[newIndex];
        return {
          nodes,
          edges,
          historyIndex: newIndex,
          selectedNodeId: null,
          selectedEdgeId: null,
        };
      }
      return state;
    });
  },

  redo: () => {
    set((state) => {
      if (state.historyIndex < state.history.length - 1) {
        const newIndex = state.historyIndex + 1;
        const { nodes, edges } = state.history[newIndex];
        return {
          nodes,
          edges,
          historyIndex: newIndex,
          selectedNodeId: null,
          selectedEdgeId: null,
        };
      }
      return state;
    });
  },

  canUndo: () => {
    const state = get();
    return state.historyIndex > 0;
  },

  canRedo: () => {
    const state = get();
    return state.historyIndex < state.history.length - 1;
  },

  /* ===== Export ===== */
  setIsExporting: (isExporting) => set({ isExporting }),

  /* ===== Command Palette ===== */
  toggleCommandPalette: () => {
    set((state) => ({ showCommandPalette: !state.showCommandPalette }));
  },

  /* ===== Reset ===== */
  reset: () => set(initialState),
}));
