/**
 * Diagram Types & Interfaces
 * Sesuai dengan AGENT_RULES.md section 3.2 & 5
 */

/* ===== Diagram Types ===== */
export type DiagramType = 'flowchart' | 'orgchart' | 'bpmn';

/* ===== Node Types ===== */
export type FlowchartNodeType = 
  | 'process'      // Rectangle
  | 'decision'     // Diamond
  | 'terminator'   // Rounded rectangle (start/end)
  | 'io'           // Parallelogram (input/output)
  | 'database'     // Cylinder
  | 'document';    // Document shape

export type OrgchartNodeType = 'position' | 'department' | 'group';

export type BPMNNodeType = 
  | 'startEvent'
  | 'endEvent'
  | 'intermediateEvent'
  | 'task'
  | 'subprocess'
  | 'exclusiveGateway'
  | 'parallelGateway'
  | 'inclusiveGateway'
  | 'eventBasedGateway';

export type NodeType = FlowchartNodeType | OrgchartNodeType | BPMNNodeType;

/* ===== Node Data ===== */
export interface BaseNodeData {
  label: string;
  description?: string;
  color?: string;
  icon?: string;
}

export interface FlowchartNodeData extends BaseNodeData {
  type: FlowchartNodeType;
  width?: number;
  height?: number;
}

export interface OrgchartNodeData extends BaseNodeData {
  type: OrgchartNodeType;
  department?: string;
  manager?: string;
}

export interface BPMNNodeData extends BaseNodeData {
  type: BPMNNodeType;
  eventType?: 'timer' | 'message' | 'error' | 'signal';
  isInterrupting?: boolean;
}

export type NodeData = FlowchartNodeData | OrgchartNodeData | BPMNNodeData;

/* ===== Edge/Connection ===== */
export interface DiagramEdge {
  id: string;
  source: string;
  target: string;
  label?: string | React.ReactNode;
  type?: string; // Allow any React Flow edge type
  animated?: boolean;
  style?: Record<string, any>;
  [key: string]: any; // Allow additional React Flow properties
}

/* ===== Diagram State ===== */
export interface DiagramNode {
  id: string;
  data: NodeData;
  position: { x: number; y: number };
  type?: string;
  style?: Record<string, any>;
}

export interface DiagramState {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  viewport?: { x: number; y: number; zoom: number };
}

/* ===== Diagram Document ===== */
export interface DiagramDocument {
  id: string;
  name: string;
  type: DiagramType;
  description?: string;
  state: DiagramState;
  createdAt: Date;
  updatedAt: Date;
  metadata?: {
    author?: string;
    version?: string;
    tags?: string[];
  };
}

/* ===== Export Options ===== */
export type ExportFormat = 'pdf' | 'png' | 'svg' | 'docx' | 'json';

export interface ExportOptions {
  format: ExportFormat;
  filename?: string;
  pageSize?: 'A4' | 'A3' | 'letter' | 'legal';
  orientation?: 'portrait' | 'landscape';
  scale?: number;
  quality?: number; // 0-100 untuk PNG/JPEG
  includeMetadata?: boolean;
  includeSOP?: boolean; // Untuk export DOCX
}

/* ===== Undo/Redo ===== */
export interface HistoryState {
  past: DiagramState[];
  present: DiagramState;
  future: DiagramState[];
}

/* ===== Validation ===== */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

export interface ValidationError {
  type: string;
  message: string;
  nodeId?: string;
  edgeId?: string;
}

export interface ValidationWarning {
  type: string;
  message: string;
  nodeId?: string;
  edgeId?: string;
}
