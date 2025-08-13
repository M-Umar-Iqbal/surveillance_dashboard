"use client";
import { NODES } from "@/data/node";
import { NodeDatum } from "@/types/types";
import React from "react";

type Props = {
  selectedNodeId?: string | null;
  onSelect: (nodeId: string) => void;
};

export default function MapCanvas({ selectedNodeId, onSelect }: Props) {
  return (
    <div className="relative w-full h-[420px] rounded-2xl bg-slate-200 border border-slate-300">
      {/* Fake map label */}
      <div className="absolute top-2 left-3 text-slate-600 font-semibold">
        Map (dummy)
      </div>

      {NODES.map((n: NodeDatum) => {
        const isSelected = n.id === selectedNodeId;
        return (
          <button
            key={n.id}
            className={[
              "absolute -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all",
              isSelected
                ? "w-5 h-5 bg-blue-600 border-white ring-4 ring-blue-300"
                : "w-4 h-4 bg-blue-400 border-white hover:scale-110",
            ].join(" ")}
            style={{
              left: `${n.x}%`,
              top: `${n.y}%`,
            }}
            title={`${n.name}`}
            onClick={() => onSelect(n.id)}
          />
        );
      })}
    </div>
  );
}
