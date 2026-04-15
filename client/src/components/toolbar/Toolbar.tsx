/**
 * Toolbar Component
 * Floating toolbar dengan tools untuk membuat diagram
 * 
 * Design: Enterprise Sophistication
 * - Glassmorphism floating panel
 * - Organized tool groups
 * - Keyboard shortcuts hint
 */

import { useDiagramStore } from '@/stores/diagramStore';
import { useDiagram } from '@/hooks/useDiagram';
import {
  Square,
  Diamond,
  Circle,
  Download,
  RotateCcw,
  RotateCw,
  Trash2,
  Copy,
  Keyboard,
  Upload,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

interface ToolbarProps {
  className?: string;
  onImportClick?: () => void;
}

export default function Toolbar({ className, onImportClick }: ToolbarProps) {
  const diagram = useDiagram();
  const store = useDiagramStore();

  const toolGroups = [
    {
      label: 'Shapes',
      tools: [
        {
          id: 'rectangle',
          icon: <Square className="w-4 h-4" />,
          label: 'Rectangle',
          shortcut: 'R',
          onClick: () => {
            // TODO: Implement shape creation
          },
          disabled: false,
        },
        {
          id: 'diamond',
          icon: <Diamond className="w-4 h-4" />,
          label: 'Diamond',
          shortcut: 'D',
          onClick: () => {
            // TODO: Implement shape creation
          },
          disabled: false,
        },
        {
          id: 'circle',
          icon: <Circle className="w-4 h-4" />,
          label: 'Circle',
          shortcut: 'C',
          onClick: () => {
            // TODO: Implement shape creation
          },
          disabled: false,
        },
      ],
    },
    {
      label: 'Edit',
      tools: [
        {
          id: 'undo',
          icon: <RotateCcw className="w-4 h-4" />,
          label: 'Undo',
          shortcut: 'Ctrl+Z',
          onClick: diagram.undo,
          disabled: !diagram.canUndo || false,
        },
        {
          id: 'redo',
          icon: <RotateCw className="w-4 h-4" />,
          label: 'Redo',
          shortcut: 'Ctrl+Shift+Z',
          onClick: diagram.redo,
          disabled: !diagram.canRedo || false,
        },
        {
          id: 'delete',
          icon: <Trash2 className="w-4 h-4" />,
          label: 'Delete',
          shortcut: 'Del',
          onClick: () => {
            if (diagram.selectedNodeId) {
              diagram.deleteNode(diagram.selectedNodeId);
            } else if (diagram.selectedEdgeId) {
              diagram.deleteEdge(diagram.selectedEdgeId);
            }
          },
          disabled: !diagram.selectedNodeId && !diagram.selectedEdgeId,
        },
        {
          id: 'duplicate',
          icon: <Copy className="w-4 h-4" />,
          label: 'Duplicate',
          shortcut: 'Ctrl+D',
          onClick: () => {
            // TODO: Implement duplicate
          },
          disabled: !diagram.selectedNodeId,
        },
      ],
    },
    {
      label: 'Import/Export',
      tools: [
        {
          id: 'import',
          icon: <Upload className="w-4 h-4" />,
          label: 'Import JSON',
          shortcut: 'Ctrl+I',
          onClick: onImportClick,
          disabled: false,
        },
        {
          id: 'export',
          icon: <Download className="w-4 h-4" />,
          label: 'Export',
          shortcut: 'Ctrl+E',
          onClick: () => {
            // TODO: Open export dialog
          },
          disabled: diagram.nodes.length === 0,
        },
      ],
    },
  ];

  return (
    <div
      className={cn(
        'fixed bottom-8 left-1/2 -translate-x-1/2 z-40',
        className
      )}
    >
      <div className="glass glass-lg rounded-2xl p-4 shadow-elevation-4">
        {/* Tool Groups */}
        <div className="flex items-center gap-2">
          {toolGroups.map((group, groupIndex) => (
            <div key={group.label} className="flex items-center gap-2">
              {group.tools.map((tool) => (
                <Tooltip key={tool.id}>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={cn(
                        'h-9 w-9 rounded-lg transition-all duration-200 ease-out',
                        'hover:bg-primary/10 hover:text-primary',
                        'dark:hover:bg-primary/20',
                        tool.disabled && 'opacity-50 cursor-not-allowed'
                      )}
                      onClick={tool.onClick}
                      disabled={tool.disabled}
                      aria-label={tool.label}
                    >
                      {tool.icon}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="text-xs font-medium"
                  >
                    <div>{tool.label}</div>
                    <div className="text-muted-foreground text-xs">
                      {tool.shortcut}
                    </div>
                  </TooltipContent>
                </Tooltip>
              ))}

              {/* Divider */}
              {groupIndex < toolGroups.length - 1 && (
                <div className="w-px h-6 bg-border mx-1" />
              )}
            </div>
          ))}

          {/* Keyboard Shortcuts Button */}
          <div className="w-px h-6 bg-border mx-1" />
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 rounded-lg transition-all duration-200 ease-out hover:bg-primary/10 hover:text-primary dark:hover:bg-primary/20"
                aria-label="Keyboard shortcuts"
              >
                <Keyboard className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top" className="text-xs font-medium">
              Keyboard Shortcuts
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}
