"use client";
import { useCallback, useMemo, useState } from "react";
import MapCanvas from "@/components/MapCanvas";
import StatsBar from "@/components/StatsBar";
import { NODES } from "@/data/node";
import { MetricKey, NodeDatum, PresenterEvent } from "@/types/types";
import { useSocket } from "@/lib/hooks/useSocket";

export default function MapOnly() {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [activeMetric, setActiveMetric] = useState<MetricKey | null>(null);

  const onEvent = useCallback((evt: PresenterEvent) => {
    if (evt.type === "NODE_SELECTED") {
      setSelectedNodeId(evt.nodeId);
      setActiveMetric(null);
    } else if (evt.type === "STAT_SELECTED") {
      setSelectedNodeId(evt.nodeId);
      setActiveMetric(evt.metric);
    } else if (evt.type === "HIDE_GRAPH") {
      // no-op here; we just keep showing map+stats
    }
  }, []);

  useSocket(onEvent);

  const selectedNode: NodeDatum | null = useMemo(
    () => NODES.find((n) => n.id === selectedNodeId) ?? null,
    [selectedNodeId]
  );

  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Map Screen</h1>
        <div className="text-slate-500">
          Selected:{" "}
          <span className="font-medium">
            {selectedNode?.name ?? "—"}
          </span>{" "}
          {activeMetric ? `(metric: ${activeMetric})` : ""}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MapCanvas
          selectedNodeId={selectedNodeId}
          // audience screen does not emit; ignore clicks
          onSelect={() => {}}
        />
        <StatsBar
          node={selectedNode}
          onPickMetric={() => {}}
          activeMetric={activeMetric}
        />
      </div>
    </div>
  );
}
