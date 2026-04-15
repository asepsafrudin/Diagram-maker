/**
 * Home Page
 * Main diagram editor interface dengan sidebar, canvas, dan toolbar
 * 
 * Design: Enterprise Sophistication
 * - Sidebar navigation
 * - Full-screen canvas
 * - Floating toolbar
 * - Import/Export dialogs
 */

import { useState } from 'react';
import Sidebar from '@/components/sidebar/Sidebar';
import Canvas from '@/components/canvas/Canvas';
import Toolbar from '@/components/toolbar/Toolbar';
import ImportDialog from '@/components/panels/ImportDialog';
import { useJsonImport } from '@/hooks/useJsonImport';

export default function Home() {
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const { importJson, isLoading } = useJsonImport();

  const handleImport = async (jsonData: any) => {
    try {
      await importJson(jsonData, 'orgchart');
    } catch (error) {
      // Error handling is done in the hook
      console.error('Import failed:', error);
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Canvas */}
      <Canvas />

      {/* Toolbar */}
      <Toolbar onImportClick={() => setImportDialogOpen(true)} />

      {/* Import Dialog */}
      <ImportDialog
        open={importDialogOpen}
        onOpenChange={setImportDialogOpen}
        onImport={handleImport}
        isLoading={isLoading}
      />
    </div>
  );
}
