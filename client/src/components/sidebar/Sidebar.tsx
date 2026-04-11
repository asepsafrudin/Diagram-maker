/**
 * Sidebar Component
 * Navigation dan diagram type selector
 * 
 * Design: Enterprise Sophistication
 * - Sidebar tetap di kiri (240px)
 * - Glassmorphism panels
 * - Smooth transitions
 */

import { useDiagramStore } from '@/stores/diagramStore';
import { DiagramType } from '@/types/diagram';
import { 
  FileText, 
  GitBranch, 
  Users, 
  Settings,
  Plus,
  MoreVertical,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className }: SidebarProps) {
  const diagramType = useDiagramStore((state) => state.diagramType);
  const setDiagramType = useDiagramStore((state) => state.setDiagramType);
  const diagramName = useDiagramStore((state) => state.diagramName);
  const setDiagramName = useDiagramStore((state) => state.setDiagramName);

  const diagramTypes: Array<{ type: DiagramType; label: string; icon: React.ReactNode; description: string }> = [
    {
      type: 'flowchart',
      label: 'Flowchart',
      icon: <GitBranch className="w-5 h-5" />,
      description: 'Process flows & algorithms',
    },
    {
      type: 'orgchart',
      label: 'Org Chart',
      icon: <Users className="w-5 h-5" />,
      description: 'Organization structure',
    },
    {
      type: 'bpmn',
      label: 'BPMN',
      icon: <FileText className="w-5 h-5" />,
      description: 'Business process model',
    },
  ];

  return (
    <aside
      className={cn(
        'w-60 h-screen bg-sidebar text-sidebar-foreground border-r border-sidebar-border',
        'flex flex-col overflow-hidden transition-all duration-200 ease-out',
        className
      )}
    >
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-bold text-sidebar-foreground">
            Diagram
          </h1>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4" />
          </Button>
        </div>

        {/* Diagram Name */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-sidebar-foreground/70 uppercase tracking-wide">
            Current Diagram
          </label>
          <input
            type="text"
            value={diagramName}
            onChange={(e) => setDiagramName(e.target.value)}
            className={cn(
              'w-full px-3 py-2 text-sm rounded-lg',
              'bg-white/50 dark:bg-slate-800/50',
              'border border-sidebar-border',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0',
              'dark:focus:ring-offset-0',
              'transition-all duration-200 ease-out'
            )}
            placeholder="Untitled Diagram"
            aria-label="Diagram name"
          />
        </div>
      </div>

      {/* Diagram Types */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <label className="text-xs font-semibold text-sidebar-foreground/70 uppercase tracking-wide px-2">
          Diagram Type
        </label>

        <div className="space-y-2">
          {diagramTypes.map((item) => (
            <button
              key={item.type}
              onClick={() => setDiagramType(item.type)}
              className={cn(
                'w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ease-out',
                'flex items-start justify-between',
                diagramType === item.type
                  ? 'bg-primary text-primary-foreground shadow-elevation-2'
                  : 'hover:bg-sidebar-accent text-sidebar-foreground'
              )}
              aria-pressed={diagramType === item.type}
              aria-label={`Select ${item.label}`}
            >
              <div className="flex items-start gap-3 flex-1">
                <div className="mt-0.5">{item.icon}</div>
                <div>
                  <div className="font-medium text-sm">{item.label}</div>
                  <div className="text-xs opacity-75">{item.description}</div>
                </div>
              </div>
              {diagramType === item.type && (
                <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-t border-sidebar-border space-y-2">
        <Button
          className="w-full justify-start gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-elevation-2"
          aria-label="Create new diagram"
        >
          <Plus className="w-4 h-4" />
          New Diagram
        </Button>

        <Button
          variant="outline"
          className="w-full justify-start gap-2 border-sidebar-border hover:bg-sidebar-accent"
          aria-label="More options"
        >
          <MoreVertical className="w-4 h-4" />
          More
        </Button>
      </div>
    </aside>
  );
}
