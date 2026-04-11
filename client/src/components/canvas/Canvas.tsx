/**
 * Canvas Component
 * Area utama untuk menggambar diagram dengan React Flow
 * 
 * Design: Enterprise Sophistication
 * - Canvas grid dengan subtle background
 * - Responsive dan smooth interactions
 * - Keyboard shortcuts support
 */

import { useCallback } from 'react';
import ReactFlow, {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  MiniMap,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useDiagramStore } from '@/stores/diagramStore';
import { cn } from '@/lib/utils';

interface CanvasProps {
  className?: string;
}

export default function Canvas({ className }: CanvasProps) {
  const nodes = useDiagramStore((state) => state.nodes);
  const edges = useDiagramStore((state) => state.edges);
  const setNodes = useDiagramStore((state) => state.setNodes);
  const setEdges = useDiagramStore((state) => state.setEdges);
  const setSelectedNode = useDiagramStore((state) => state.setSelectedNode);
  const setSelectedEdge = useDiagramStore((state) => state.setSelectedEdge);

  const [rfNodes, setRfNodes, onNodesChange] = useNodesState(nodes);
  const [rfEdges, setRfEdges, onEdgesChange] = useEdgesState(edges);

  // Handle edge connection
  const onConnect = useCallback(
    (connection: Connection) => {
      const newEdges = addEdge(connection, rfEdges);
      setRfEdges(newEdges);
      setEdges(newEdges);
    },
    [rfEdges, setRfEdges, setEdges]
  );

  // Handle node click untuk selection
  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: any) => {
      setSelectedNode(node.id);
    },
    [setSelectedNode]
  );

  // Handle edge click untuk selection
  const onEdgeClick = useCallback(
    (_event: React.MouseEvent, edge: any) => {
      setSelectedEdge(edge.id);
    },
    [setSelectedEdge]
  );

  // Handle pane click untuk deselect
  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    setSelectedEdge(null);
  }, [setSelectedNode, setSelectedEdge]);

  // Update React Flow nodes/edges ketika store berubah
  const handleNodesChange = useCallback(
    (changes: any) => {
      onNodesChange(changes);
      setNodes(rfNodes);
    },
    [onNodesChange, rfNodes, setNodes]
  );

  const handleEdgesChange = useCallback(
    (changes: any) => {
      onEdgesChange(changes);
      setEdges(rfEdges);
    },
    [onEdgesChange, rfEdges, setEdges]
  );

  return (
    <div
      className={cn(
        'flex-1 h-full relative bg-gradient-to-br from-slate-50 to-slate-100',
        'dark:from-slate-950 dark:to-slate-900',
        'overflow-hidden',
        className
      )}
    >
      <ReactFlow
        nodes={rfNodes}
        edges={rfEdges}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onEdgeClick={onEdgeClick}
        onPaneClick={onPaneClick}
        fitView
      >
        {/* Background Grid */}
        <Background
          color="#e2e8f0"
          style={{
            backgroundColor: 'transparent',
          }}
          gap={20}
        />

        {/* Controls */}
        <Controls
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg shadow-elevation-2"
          aria-label="Canvas controls"
        />

        {/* Mini Map */}
        <MiniMap
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg shadow-elevation-2"
          maskColor="rgba(0, 0, 0, 0.1)"
          style={{
            backgroundColor: 'var(--color-card)',
            borderColor: 'var(--color-border)',
          }}
        />
      </ReactFlow>
    </div>
  );
}
