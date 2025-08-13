"use client";
import { useMemo, useState } from "react";
import MapCanvas from "@/components/MapCanvas";
import StatsBar from "@/components/StatsBar";
import GraphPanel from "@/components/GraphPanel";
import { NODES } from "@/data/node";
import { MetricKey, NodeDatum } from "@/types/types";
import { useSocket } from "@/lib/hooks/useSocket";

export default function PresenterPage() {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [activeMetric, setActiveMetric] = useState<MetricKey | null>(null);
  const [graphVisible, setGraphVisible] = useState(false);

  const { emitEvent } = useSocket(); // presenter only emits

  const selectedNode: NodeDatum | null = useMemo(
    () => NODES.find((n) => n.id === selectedNodeId) ?? null,
    [selectedNodeId]
  );

  const handleNodeSelect = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    setActiveMetric(null);
    setGraphVisible(false);
    emitEvent({ type: "NODE_SELECTED", nodeId });
  };

  const handlePickMetric = (metric: MetricKey) => {
    if (!selectedNodeId) return;
    setActiveMetric(metric);
    setGraphVisible(true);
    emitEvent({ type: "STAT_SELECTED", nodeId: selectedNodeId, metric });
  };

  const handleCloseGraph = () => {
    setGraphVisible(false);
    emitEvent({ type: "HIDE_GRAPH" });
  };

  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Presenter</h1>
        <div className="text-slate-500">
          Selected:{" "}
          <span className="font-medium">
            {selectedNode?.name ?? "—"}
          </span>{" "}
          {activeMetric ? `(metric: ${activeMetric})` : ""}
        </div>
    </div>

      {/* Left: map + stats bar  |  Right: Graph */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left 2/3 (map + stats in two columns) */}
        <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <MapCanvas
            selectedNodeId={selectedNodeId}
            onSelect={handleNodeSelect}
          />

          <StatsBar
            node={selectedNode}
            onPickMetric={handlePickMetric}
            activeMetric={activeMetric}
          />
        </div>

        {/* Right 1/3 Graph */}
        <GraphPanel
          node={selectedNode}
          metric={activeMetric}
          visible={graphVisible}
          onClose={handleCloseGraph}
        />
      </div>
    </div>
  );
}
