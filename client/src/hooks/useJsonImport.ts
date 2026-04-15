/**
 * Custom Hook: useJsonImport
 * Handle JSON import, parsing, dan conversion ke diagram
 * 
 * Design Philosophy: Enterprise Sophistication
 * - Robust error handling
 * - Async processing
 * - Progress tracking
 */

import { useCallback, useState } from 'react';
import { useDiagramStore } from '@/stores/diagramStore';
import { parseJsonToOrgChart, ParseResult } from '@/utils/converters/jsonToOrgChart';
import { toast } from 'sonner';

export interface ImportState {
  isLoading: boolean;
  error: string | null;
  warnings: string[];
  parseResult: ParseResult | null;
}

export function useJsonImport() {
  const [state, setState] = useState<ImportState>({
    isLoading: false,
    error: null,
    warnings: [],
    parseResult: null,
  });

  const setNodes = useDiagramStore((store) => store.setNodes);
  const setEdges = useDiagramStore((store) => store.setEdges);
  const setDiagramType = useDiagramStore((store) => store.setDiagramType);

  const importJson = useCallback(
    async (jsonData: any, diagramType: 'flowchart' | 'orgchart' | 'bpmn' = 'orgchart') => {
      setState({
        isLoading: true,
        error: null,
        warnings: [],
        parseResult: null,
      });

      try {
        // Validate input
        if (!jsonData || typeof jsonData !== 'object') {
          throw new Error('Invalid JSON: Expected object');
        }

        // Parse JSON based on diagram type
        let parseResult: ParseResult;

        if (diagramType === 'orgchart') {
          parseResult = parseJsonToOrgChart(jsonData);
        } else {
          // TODO: Add flowchart and BPMN parsers
          throw new Error(`Parser for ${diagramType} not yet implemented`);
        }

        // Check for errors
        if (parseResult.errors.length > 0) {
          throw new Error(parseResult.errors.join('; '));
        }

        // Validate nodes and edges
        if (parseResult.nodes.length === 0) {
          throw new Error('No diagram elements found in JSON');
        }

        // Update store
        setDiagramType(diagramType);
        setNodes(parseResult.nodes);
        setEdges(parseResult.edges);

        // Show success message
        const message = `Successfully imported ${parseResult.nodes.length} nodes and ${parseResult.edges.length} connections`;
        toast.success(message);

        // Show warnings if any
        if (parseResult.warnings.length > 0) {
          parseResult.warnings.forEach((warning) => {
            toast.warning(warning);
          });
        }

        setState({
          isLoading: false,
          error: null,
          warnings: parseResult.warnings,
          parseResult,
        });

        return parseResult;
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
        
        toast.error(errorMessage);
        
        setState({
          isLoading: false,
          error: errorMessage,
          warnings: [],
          parseResult: null,
        });

        throw error;
      }
    },
    [setNodes, setEdges, setDiagramType]
  );

  const clearState = useCallback(() => {
    setState({
      isLoading: false,
      error: null,
      warnings: [],
      parseResult: null,
    });
  }, []);

  return {
    ...state,
    importJson,
    clearState,
  };
}
