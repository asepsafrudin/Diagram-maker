/**
 * Home Page - Diagram Editor
 * 
 * Design: Enterprise Sophistication
 * - Sidebar + Canvas layout
 * - Floating toolbar
 * - Responsive dan smooth interactions
 */

import { useEffect } from 'react';
import { ReactFlowProvider } from 'reactflow';
import Sidebar from '@/components/sidebar/Sidebar';
import Canvas from '@/components/canvas/Canvas';
import Toolbar from '@/components/toolbar/Toolbar';
import { useDiagram } from '@/hooks/useDiagram';

export default function Home() {
  const diagram = useDiagram();

  // Setup keyboard shortcuts on mount
  useEffect(() => {
    window.addEventListener('keydown', diagram.handleKeyDown);
    return () => window.removeEventListener('keydown', diagram.handleKeyDown);
  }, [diagram]);

  return (
    <ReactFlowProvider>
      <div className="flex h-screen w-full bg-background text-foreground overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Canvas */}
          <Canvas />

          {/* Floating Toolbar */}
          <Toolbar />
        </div>
      </div>
    </ReactFlowProvider>
  );
}
