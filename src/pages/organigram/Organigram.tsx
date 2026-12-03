import { useMemo } from "react";
import ReactFlow, {
  Background,
  BackgroundVariant,
  Handle,
  Position,
  useReactFlow,
  useViewport,
  type Edge,
  type Node,
} from "reactflow";
import dagre from "dagre";
import "reactflow/dist/style.css";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button, Flex } from "antd";
import { resolveIcon } from "@/icons/resolveIcon";
import { MinusOutlined, PlusOutlined, ExpandOutlined } from "@ant-design/icons";

interface EmployeeNodeData {
  name: string;
  role: string;
  team?: string;
  avatarColor?: string;
}

const handleStyle = { opacity: 0, pointerEvents: "none" as const };

const EmployeeNode = ({ data }: { data: EmployeeNodeData }) => {
  const initials = data.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="min-w-[220px] rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition-shadow hover:shadow-md">
      <Handle type="target" position={Position.Top} style={handleStyle} />
      <div className="flex items-center gap-3">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
          style={{ backgroundColor: data.avatarColor ?? "#6366f1" }}
        >
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-gray-900">
            {data.name}
          </p>
          <p className="truncate text-xs text-gray-500">{data.role}</p>
        </div>
      </div>
      {data.team && (
        <div className="mt-2">
          <span className="inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-600">
            {data.team}
          </span>
        </div>
      )}
      <Handle type="source" position={Position.Bottom} style={handleStyle} />
    </div>
  );
};

const nodeTypes = { employee: EmployeeNode };

// --- Data cruda: solo id, data y managerId. Sin posiciones. ---
const rawEmployees: {
  id: string;
  managerId: string | null;
  data: EmployeeNodeData;
}[] = [
  {
    id: "1",
    managerId: null,
    data: {
      name: "Damian Brown",
      role: "Chief Product Owner",
      avatarColor: "#6366f1",
    },
  },

  {
    id: "2",
    managerId: "1",
    data: {
      name: "Camilo Garces",
      role: "Product Owner",
      avatarColor: "#f59e0b",
    },
  },
  {
    id: "3",
    managerId: "1",
    data: {
      name: "Laura Palmer",
      role: "Lead Product Designer",
      avatarColor: "#10b981",
    },
  },
  {
    id: "4",
    managerId: "1",
    data: {
      name: "Renzo Diaz",
      role: "Engineering Manager",
      avatarColor: "#ef4444",
    },
  },

  {
    id: "5",
    managerId: "2",
    data: { name: "Esther Ramos", role: "Product Manager" },
  },
  {
    id: "6",
    managerId: "2",
    data: { name: "Alma Qasim", role: "Tech Lead" },
  },
  {
    id: "7",
    managerId: "2",
    data: { name: "Kelly Williams", role: "Data Analyst" },
  },

  {
    id: "8",
    managerId: "3",
    data: { name: "Felipe Cardona", role: "Product Designer" },
  },
  {
    id: "9",
    managerId: "3",
    data: {
      name: "Alec Whitten",
      role: "Full Stack Developer",
    },
  },

  {
    id: "10",
    managerId: "4",
    data: { name: "Francisco Paz", role: "Quality Assurance" },
  },
  {
    id: "11",
    managerId: "4",
    data: {
      name: "James Dunn",
      role: "Backend Developer",
    },
  },
  {
    id: "12",
    managerId: "4",
    data: {
      name: "Eduaro Casanovas",
      role: "Sr. Full Stack Developer",
    },
  },

  {
    id: "13",
    managerId: "6",
    data: { name: "Carla Bruna", role: "Intern Developer" },
  },
  {
    id: "14",
    managerId: "11",
    data: {
      name: "Mario Rojas",
      role: "Junior Developer",
    },
  },
  {
    id: "15",
    managerId: "12",
    data: { name: "Sofia Vega", role: "QA Automation" },
  },
];

function getLayoutedElements(nodes: Node[], edges: Edge[]) {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: "TB", nodesep: 40, ranksep: 90 });

  nodes.forEach((node) => g.setNode(node.id, { width: 220, height: 90 }));
  edges.forEach((edge) => g.setEdge(edge.source, edge.target));

  dagre.layout(g);

  const layoutedNodes = nodes.map((node) => {
    const { x, y } = g.node(node.id);
    // dagre da el centro del nodo, React Flow espera esquina superior izquierda
    return { ...node, position: { x: x - 110, y: y - 45 } };
  });

  return { nodes: layoutedNodes, edges };
}

export const Organigram = () => {
  const { nodes, edges } = useMemo(() => {
    const baseNodes: Node<EmployeeNodeData>[] = rawEmployees.map((e) => ({
      id: e.id,
      type: "employee",
      position: { x: 0, y: 0 }, // se sobreescribe con dagre
      data: e.data,
    }));

    const baseEdges: Edge[] = rawEmployees
      .filter((e) => e.managerId)
      .map((e) => ({
        id: `e${e.managerId}-${e.id}`,
        source: e.managerId!,
        target: e.id,
        type: "smoothstep",
        style: { stroke: "#d1d5db", strokeWidth: 1.5 },
      }));

    return getLayoutedElements(baseNodes, baseEdges);
  }, []);

  return (
    <section className="flex h-full min-h-0 w-full flex-col gap-4">
      <PageHeader
        title="Organigrama"
        description="Visualice la estructura organizacional de la empresa"
        breadcrumbItems={[{ title: "Organigrama" }]}
      />
      <Flex>
        <Button icon={resolveIcon("refresh")?.element}>Refrescar</Button>
      </Flex>

      <div className="min-h-0 flex-1 rounded-lg border border-gray-200">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          proOptions={{ hideAttribution: true }}
          defaultEdgeOptions={{
            type: "smoothstep",
            style: { stroke: "#d1d5db", strokeWidth: 1.5 },
          }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={14}
            size={2}
            color="#e5e7eb"
          />
          <ZoomControl />
        </ReactFlow>
      </div>
    </section>
  );
};

const ZoomControl = () => {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const { zoom } = useViewport();

  return (
    <div className="absolute top-4 right-4 z-10 flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-1 py-1 shadow-sm">
      <Button
        icon={<MinusOutlined />}
        type="text"
        onClick={() => zoomOut({ duration: 150 })}
      />

      <span className="w-12 border-x border-gray-200 text-center text-[13px] font-medium text-gray-700">
        {Math.round(zoom * 100)}%
      </span>

      <Button
        icon={<PlusOutlined />}
        type="text"
        onClick={() => zoomIn({ duration: 150 })}
      />

      <Button
        icon={<ExpandOutlined />}
        type="text"
        onClick={() => fitView({ duration: 300, padding: 0.2 })}
      />
    </div>
  );
};
