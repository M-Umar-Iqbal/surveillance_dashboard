"use client";
import { MetricKey, NodeDatum } from "@/types/types";
import React from "react";

type Props = {
  node: NodeDatum | null;
  onPickMetric: (metric: MetricKey) => void;
  activeMetric?: MetricKey | null;
};

const METRIC_LABELS: Record<MetricKey, string> = {
  crimes: "Crimes",
  blasts: "Blasts",
  thefts: "Thefts",
  incidents: "Incidents",
};

export default function StatsBar({ node, onPickMetric, activeMetric }: Props) {
  if (!node) {
    return (
      <div className="h-[420px] rounded-2xl border border-slate-300 flex items-center justify-center text-slate-500">
        Select a node to see stats
      </div>
    );
  }

  const entries = Object.entries(node.metrics) as [MetricKey, number][];

  return (
    <div className="h-[420px] rounded-2xl border border-slate-300 p-4 flex flex-col gap-3 overflow-auto">
      <div className="text-slate-700 font-semibold">{node.name} — Stats</div>
      {entries.map(([key, val]) => {
        const selected = activeMetric === key;
        return (
          <button
            key={key}
            onClick={() => onPickMetric(key)}
            className={[
              "w-full text-left px-3 py-2 rounded-xl border transition",
              selected
                ? "bg-blue-600 text-white border-blue-700"
                : "bg-white hover:bg-slate-50 border-slate-200",
            ].join(" ")}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{METRIC_LABELS[key]}</span>
              <span className="text-sm opacity-80">{val}</span>
            </div>
            {/* simple proportional bar */}
            <div className="mt-2 h-2 rounded bg-slate-200">
              <div
                className={[
                  "h-2 rounded",
                  selected ? "bg-white" : "bg-blue-400",
                ].join(" ")}
                style={{ width: `${Math.min(100, val * 6)}%` }}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}
