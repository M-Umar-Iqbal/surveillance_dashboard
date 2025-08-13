"use client";
import { useCallback, useMemo, useState } from "react";
import GraphPanel from "@/components/GraphPanel";
import { NODES } from "@/data/node";
import { MetricKey, NodeDatum, PresenterEvent } from "@/types/types";
import { useSocket } from "@/lib/hooks/useSocket";

export default function GraphOnly() {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [activeMetric, setActiveMetric] = useState<MetricKey | null>(null);
  const [visible, setVisible] = useState(false);

  const onEvent = useCallback((evt: PresenterEvent) => {
    if (evt.type === "STAT_SELECTED") {
      setSelectedNodeId(evt.nodeId);
      setActiveMetric(evt.metric);
      setVisible(true);
    } else if (evt.type === "NODE_SELECTED") {

      setSelectedNodeId(evt.nodeId);
      setActiveMetric(null);
      setVisible(false);
    } else if (evt.type === "HIDE_GRAPH") {
      setVisible(false);
    }
  }, []);

  useSocket(onEvent);

  const selectedNode: NodeDatum | null = useMemo(
    () => NODES.find((n) => n.id === selectedNodeId) ?? null,
    [selectedNodeId]
  );

  return (
    <div className="p-6">
      <div className="mb-4">
        <h1 className="text-2xl font-bold">Graph Screen</h1>
      </div>
      <GraphPanel
        node={selectedNode}
        metric={activeMetric}
        visible={visible}
        onClose={() => setVisible(false)}
      />
    </div>
  );
}
