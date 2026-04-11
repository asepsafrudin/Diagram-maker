/**
 * Custom Hook: useDiagram
 * Wrapper untuk diagram operations dengan convenience methods
 * 
 * Design Philosophy: Enterprise Sophistication
 * - Encapsulate common diagram operations
 * - Provide clean API untuk komponen
 */

import { useCallback } from 'react';
import { useDiagramStore } from '@/stores/diagramStore';
import { DiagramNode, DiagramEdge, DiagramType } from '@/types/diagram';
import { nanoid } from 'nanoid';

export function useDiagram() {
  const store = useDiagramStore();

  /* ===== Node Helpers ===== */
  const createNode = useCallback(
    (data: Omit<DiagramNode, 'id'>) => {
      const node: DiagramNode = {
        ...data,
        id: nanoid(),
      };
      store.addNode(node);
      return node;
    },
    [store]
  );

  const deleteSelectedNode = useCallback(() => {
    if (store.selectedNodeId) {
      store.deleteNode(store.selectedNodeId);
    }
  }, [store]);

  /* ===== Edge Helpers ===== */
  const createEdge = useCallback(
    (source: string, target: string, label?: string) => {
      const edge: DiagramEdge = {
        id: nanoid(),
        source,
        target,
        label,
        type: 'smoothstep',
      };
      store.addEdge(edge);
      return edge;
    },
    [store]
  );

  const deleteSelectedEdge = useCallback(() => {
    if (store.selectedEdgeId) {
      store.deleteEdge(store.selectedEdgeId);
    }
  }, [store]);

  /* ===== Keyboard Shortcuts ===== */
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Ctrl+Z / Cmd+Z: Undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        store.undo();
      }
      // Ctrl+Shift+Z / Cmd+Shift+Z: Redo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && e.shiftKey) {
        e.preventDefault();
        store.redo();
      }
      // Delete: Delete selected node or edge
      if (e.key === 'Delete') {
        e.preventDefault();
        if (store.selectedNodeId) {
          deleteSelectedNode();
        } else if (store.selectedEdgeId) {
          deleteSelectedEdge();
        }
      }
      // Ctrl+K / Cmd+K: Toggle command palette
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        store.toggleCommandPalette();
      }
    },
    [store, deleteSelectedNode, deleteSelectedEdge]
  );

  return {
    /* ===== Store State ===== */
    nodes: store.nodes,
    edges: store.edges,
    diagramType: store.diagramType,
    diagramName: store.diagramName,
    selectedNodeId: store.selectedNodeId,
    selectedEdgeId: store.selectedEdgeId,
    isExporting: store.isExporting,
    canUndo: store.canUndo(),
    canRedo: store.canRedo(),

    /* ===== Node Operations ===== */
    createNode,
    updateNode: store.updateNode,
    deleteNode: store.deleteNode,
    deleteSelectedNode,
    setSelectedNode: store.setSelectedNode,

    /* ===== Edge Operations ===== */
    createEdge,
    updateEdge: store.updateEdge,
    deleteEdge: store.deleteEdge,
    deleteSelectedEdge,
    setSelectedEdge: store.setSelectedEdge,

    /* ===== Diagram Metadata ===== */
    setDiagramType: store.setDiagramType,
    setDiagramName: store.setDiagramName,

    /* ===== History ===== */
    undo: store.undo,
    redo: store.redo,

    /* ===== Export ===== */
    setIsExporting: store.setIsExporting,

    /* ===== Utilities ===== */
    handleKeyDown,
    reset: store.reset,
  };
}
