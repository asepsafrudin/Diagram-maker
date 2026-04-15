/**
 * JSON to Org Chart Converter
 * Parser fleksibel untuk mengkonversi berbagai format JSON struktur organisasi
 * menjadi nodes dan edges yang kompatibel dengan React Flow
 * 
 * Design Philosophy: Enterprise Sophistication
 * - Robust error handling
 * - Support multiple JSON structures
 * - Auto-detect hierarchy levels
 * - Rich metadata preservation
 */

import { DiagramNode, DiagramEdge } from '@/types/diagram';
import { nanoid } from 'nanoid';

export interface ParseResult {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  warnings: string[];
  errors: string[];
}

interface HierarchyNode {
  id: string;
  label: string;
  data: Record<string, any>;
  parentId?: string;
  children?: HierarchyNode[];
}

/**
 * Main parser function - detects structure and converts to diagram
 */
export function parseJsonToOrgChart(jsonData: any): ParseResult {
  const result: ParseResult = {
    nodes: [],
    edges: [],
    warnings: [],
    errors: [],
  };

  try {
    // Validate input
    if (!jsonData || typeof jsonData !== 'object') {
      result.errors.push('Invalid JSON: Expected object');
      return result;
    }

    // Extract hierarchy from JSON
    const hierarchy = extractHierarchy(jsonData);

    if (hierarchy.length === 0) {
      result.warnings.push('No organizational structure found in JSON');
      return result;
    }

    // Convert hierarchy to nodes and edges
    const { nodes, edges } = convertHierarchyToNodesAndEdges(hierarchy);

    result.nodes = nodes;
    result.edges = edges;

    // Auto-layout nodes (hierarchical)
    autoLayoutNodes(result.nodes, result.edges);

    return result;
  } catch (error) {
    result.errors.push(`Parse error: ${error instanceof Error ? error.message : String(error)}`);
    return result;
  }
}

/**
 * Extract hierarchy from various JSON structures
 */
function extractHierarchy(data: any): HierarchyNode[] {
  const nodes: HierarchyNode[] = [];
  const visited = new Set<string>();

  // Check for struktur_organisasi_lengkap pattern (your format)
  if (data.struktur_organisasi_lengkap) {
    const org = data.struktur_organisasi_lengkap;
    
    if (org.instansi) {
      const instansiNode: HierarchyNode = {
        id: 'instansi-' + nanoid(),
        label: org.instansi,
        data: { type: 'instansi', nama: org.instansi },
        children: [],
      };

      // Process unit_kerja
      if (Array.isArray(org.unit_kerja)) {
        org.unit_kerja.forEach((unit: any) => {
          const unitNode = processUnitKerja(unit, instansiNode.id);
          if (unitNode) {
            instansiNode.children!.push(unitNode);
          }
        });
      }

      nodes.push(instansiNode);
    }
  }
  // Fallback: try generic structure
  else if (data.nodes || data.unit_kerja || data.departments) {
    nodes.push(...processGenericStructure(data));
  }

  return nodes;
}

/**
 * Process unit kerja (main organizational unit)
 */
function processUnitKerja(unit: any, parentId: string): HierarchyNode | null {
  if (!unit.nama_unit && !unit.id) return null;

  const unitId = 'unit-' + (unit.id || nanoid());
  const unitNode: HierarchyNode = {
    id: unitId,
    label: unit.nama_unit || unit.id,
    data: {
      type: 'unit_kerja',
      nama: unit.nama_unit || unit.id,
      pimpinan: unit.pimpinan,
    },
    parentId,
    children: [],
  };

  // Add pimpinan as child if exists
  if (unit.pimpinan) {
    const pimpNode: HierarchyNode = {
      id: 'pimp-' + nanoid(),
      label: `${unit.pimpinan.jabatan}: ${unit.pimpinan.nama}`,
      data: {
        type: 'pimpinan',
        jabatan: unit.pimpinan.jabatan,
        nama: unit.pimpinan.nama,
        pangkat: unit.pimpinan.pangkat,
        nip: unit.pimpinan.nip,
        tmt: unit.pimpinan.tmt,
      },
      parentId: unitId,
    };
    unitNode.children!.push(pimpNode);
  }

  // Process sub_unit
  if (Array.isArray(unit.sub_unit)) {
    unit.sub_unit.forEach((sub: any) => {
      const subNode = processSubUnit(sub, unitId);
      if (subNode) {
        unitNode.children!.push(subNode);
      }
    });
  }

  // Process kelompok_jabatan_fungsional
  if (unit.kelompok_jabatan_fungsional) {
    const kbjNode = processKelompokJabatan(unit.kelompok_jabatan_fungsional, unitId);
    if (kbjNode) {
      unitNode.children!.push(kbjNode);
    }
  }

  // Process tata_usaha
  if (unit.tata_usaha) {
    const tuNode = processTataUsaha(unit.tata_usaha, unitId);
    if (tuNode) {
      unitNode.children!.push(tuNode);
    }
  }

  return unitNode;
}

/**
 * Process sub_unit (bagian, subdit, etc)
 */
function processSubUnit(sub: any, parentId: string): HierarchyNode | null {
  if (!sub.nama_bagian && !sub.nama_subdit && !sub.nama_sub) return null;

  const subId = 'sub-' + nanoid();
  const nama = sub.nama_bagian || sub.nama_subdit || sub.nama_sub;

  const subNode: HierarchyNode = {
    id: subId,
    label: nama,
    data: {
      type: 'sub_unit',
      nama,
      kepala: sub.kepala_bagian || sub.penanggung_jawab,
    },
    parentId,
    children: [],
  };

  // Add kepala/penanggung_jawab
  const kepala = sub.kepala_bagian || sub.penanggung_jawab;
  if (kepala) {
    const kepalNode: HierarchyNode = {
      id: 'kepala-' + nanoid(),
      label: `${kepala.nama}`,
      data: {
        type: 'kepala',
        nama: kepala.nama,
        pangkat: kepala.pangkat,
        nip: kepala.nip,
        jabatan: kepala.jabatan || 'Kepala',
      },
      parentId: subId,
    };
    subNode.children!.push(kepalNode);
  }

  // Process tim_kerja
  if (Array.isArray(sub.tim_kerja)) {
    sub.tim_kerja.forEach((tim: any) => {
      const timNode = processTim(tim, subId);
      if (timNode) {
        subNode.children!.push(timNode);
      }
    });
  }

  // Process sub_bagian
  if (Array.isArray(sub.sub_bagian)) {
    sub.sub_bagian.forEach((sb: any) => {
      const sbNode: HierarchyNode = {
        id: 'subbag-' + nanoid(),
        label: sb.nama_sub,
        data: {
          type: 'sub_bagian',
          nama: sb.nama_sub,
          kepala: sb.kepala,
        },
        parentId: subId,
      };
      if (sb.kepala) {
        sbNode.data.kepala_nama = sb.kepala.nama;
        sbNode.data.kepala_nip = sb.kepala.nip;
      }
      subNode.children!.push(sbNode);
    });
  }

  return subNode;
}

/**
 * Process tim kerja
 */
function processTim(tim: any, parentId: string): HierarchyNode | null {
  if (!tim.nama_tim) return null;

  const timId = 'tim-' + nanoid();
  const timNode: HierarchyNode = {
    id: timId,
    label: tim.nama_tim,
    data: {
      type: 'tim_kerja',
      nama: tim.nama_tim,
      wilayah: tim.wilayah,
      ketua: tim.ketua,
    },
    parentId,
    children: [],
  };

  // Add ketua if exists
  if (tim.ketua) {
    const ketuaNode: HierarchyNode = {
      id: 'ketua-' + nanoid(),
      label: tim.ketua.nama,
      data: {
        type: 'ketua_tim',
        nama: tim.ketua.nama,
        jabatan: tim.ketua.jabatan,
        nip: tim.ketua.nip,
      },
      parentId: timId,
    };
    timNode.children!.push(ketuaNode);
  }

  return timNode;
}

/**
 * Process kelompok jabatan fungsional
 */
function processKelompokJabatan(kbj: any, parentId: string): HierarchyNode | null {
  if (!kbj.nama) return null;

  const kbjId = 'kbj-' + nanoid();
  const kbjNode: HierarchyNode = {
    id: kbjId,
    label: kbj.nama,
    data: {
      type: 'kelompok_jabatan',
      nama: kbj.nama,
      anggota: kbj.anggota,
    },
    parentId,
    children: [],
  };

  // Add anggota
  if (Array.isArray(kbj.anggota)) {
    kbj.anggota.forEach((anggota: any, idx: number) => {
      const anggotaNode: HierarchyNode = {
        id: 'anggota-' + nanoid(),
        label: anggota.nama,
        data: {
          type: 'anggota_jabatan',
          nama: anggota.nama,
          pangkat: anggota.pangkat,
        },
        parentId: kbjId,
      };
      kbjNode.children!.push(anggotaNode);
    });
  }

  return kbjNode;
}

/**
 * Process tata usaha
 */
function processTataUsaha(tu: any, parentId: string): HierarchyNode | null {
  const tuId = 'tu-' + nanoid();
  const tuNode: HierarchyNode = {
    id: tuId,
    label: 'Tata Usaha',
    data: {
      type: 'tata_usaha',
      kepala: tu.kepala,
      staf_count: Array.isArray(tu.staf) ? tu.staf.length : 0,
    },
    parentId,
    children: [],
  };

  // Add kepala
  if (tu.kepala) {
    const kepalaTuNode: HierarchyNode = {
      id: 'kepala-tu-' + nanoid(),
      label: tu.kepala.nama,
      data: {
        type: 'kepala_tu',
        nama: tu.kepala.nama,
        nip: tu.kepala.nip,
      },
      parentId: tuId,
    };
    tuNode.children!.push(kepalaTuNode);
  }

  return tuNode;
}

/**
 * Process generic structure (fallback)
 */
function processGenericStructure(data: any): HierarchyNode[] {
  // TODO: Implement generic structure processing
  return [];
}

/**
 * Convert hierarchy to React Flow nodes and edges
 */
function convertHierarchyToNodesAndEdges(
  hierarchy: HierarchyNode[]
): { nodes: DiagramNode[]; edges: DiagramEdge[] } {
  const nodes: DiagramNode[] = [];
  const edges: DiagramEdge[] = [];

  function traverse(node: HierarchyNode) {
    // Create diagram node
    const diagramNode: DiagramNode = {
      id: node.id,
      data: {
        label: node.label,
        type: node.data.type || 'default',
        ...node.data,
      } as any,
      position: { x: 0, y: 0 }, // Will be set by auto-layout
      type: 'default',
    };

    nodes.push(diagramNode);

    // Create edges to children
    if (node.children && node.children.length > 0) {
      node.children.forEach((child) => {
        const edge: DiagramEdge = {
          id: `edge-${node.id}-${child.id}`,
          source: node.id,
          target: child.id,
          type: 'smoothstep',
          animated: false,
        };
        edges.push(edge);
        traverse(child);
      });
    }
  }

  hierarchy.forEach((node) => traverse(node));

  return { nodes, edges };
}

/**
 * Auto-layout nodes in hierarchical structure
 */
function autoLayoutNodes(nodes: DiagramNode[], edges: DiagramEdge[]): void {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const childrenMap = new Map<string, string[]>();

  // Build children map
  edges.forEach((edge) => {
    if (!childrenMap.has(edge.source)) {
      childrenMap.set(edge.source, []);
    }
    childrenMap.get(edge.source)!.push(edge.target);
  });

  // Find root nodes (nodes with no incoming edges)
  const incomingEdges = new Set(edges.map((e) => e.target));
  const roots = nodes.filter((n) => !incomingEdges.has(n.id));

  // Layout each tree
  const levelMap = new Map<string, number>();
  const positionMap = new Map<string, { x: number; y: number }>();

  function assignLevels(nodeId: string, level: number) {
    levelMap.set(nodeId, level);
    const children = childrenMap.get(nodeId) || [];
    children.forEach((childId) => assignLevels(childId, level + 1));
  }

  roots.forEach((root) => assignLevels(root.id, 0));

  // Calculate positions
  const levelCounts = new Map<number, number>();
  const levelPositions = new Map<number, number>();

  nodes.forEach((node) => {
    const level = levelMap.get(node.id) || 0;
    levelCounts.set(level, (levelCounts.get(level) || 0) + 1);
  });

  const nodeWidth = 200;
  const nodeHeight = 100;
  const horizontalGap = 250;
  const verticalGap = 150;

  nodes.forEach((node) => {
    const level = levelMap.get(node.id) || 0;
    const countAtLevel = levelCounts.get(level) || 1;
    const indexAtLevel = (levelPositions.get(level) || 0);
    levelPositions.set(level, indexAtLevel + 1);

    const x = (indexAtLevel - countAtLevel / 2) * horizontalGap;
    const y = level * verticalGap;

    node.position = { x, y };
  });
}
