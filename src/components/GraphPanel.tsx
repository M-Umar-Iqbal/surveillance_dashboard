"use client";
import React, { useMemo, useState, useEffect } from "react";
import { MetricKey, NodeDatum } from "@/types/types";

type Variant = "bars" | "line" | "dots";

type Props = {
  node: NodeDatum | null;
  metric: MetricKey | null;
  visible: boolean;
  onClose: () => void;
};

const METRIC_LABELS: Record<MetricKey, string> = {
  crimes: "Crimes",
  blasts: "Blasts",
  thefts: "Thefts",
  incidents: "Incidents",
};

const METRIC_COLORS: Record<MetricKey, { primary: string; secondary: string; gradient: string }> = {
  crimes: { 
    primary: "#ef4444", 
    secondary: "#f87171", 
    gradient: "from-red-500 to-red-400" 
  },
  blasts: { 
    primary: "#f59e0b", 
    secondary: "#fbbf24", 
    gradient: "from-amber-500 to-amber-400" 
  },
  thefts: { 
    primary: "#8b5cf6", 
    secondary: "#a78bfa", 
    gradient: "from-violet-500 to-violet-400" 
  },
  incidents: { 
    primary: "#3b82f6", 
    secondary: "#60a5fa", 
    gradient: "from-blue-500 to-blue-400" 
  },
};

export default function GraphPanel({ node, metric, visible, onClose }: Props) {
  const [isAnimated, setIsAnimated] = useState(false);

  const data = useMemo<number[]>(() => {
    if (!node || !metric) return [];
    return node.series?.[metric] ?? [];
  }, [node, metric]);

  useEffect(() => {
    if (visible && data.length > 0) {
      const timer = setTimeout(() => setIsAnimated(true), 100);
      return () => clearTimeout(timer);
    } else {
      setIsAnimated(false);
    }
  }, [visible, data]);

  if (!visible) {
    return (
      <div className="h-[540px] rounded-2xl border border-slate-300 flex items-center justify-center text-slate-500 bg-gradient-to-br from-slate-50 to-slate-100 shadow-lg">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-200 flex items-center justify-center">
            <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <p className="text-lg font-medium">Graph Hidden</p>
        </div>
      </div>
    );
  }

  const metricColor = metric ? METRIC_COLORS[metric] : METRIC_COLORS.incidents;

  return (
    <div className="h-[540px] rounded-2xl border border-slate-200 p-6 flex flex-col bg-gradient-to-br from-white via-slate-50 to-slate-100 shadow-xl backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${metricColor.gradient} shadow-sm`}></div>
          <div>
            <h3 className="font-bold text-slate-800 text-xl tracking-tight">
              {node?.name || "Unknown Location"}
            </h3>
            <p className="text-slate-600 text-sm font-medium">
              {metric ? METRIC_LABELS[metric] : "Metric"} Analytics
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="group px-4 py-2 rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
        >
          <span className="group-hover:hidden">Close</span>
          <span className="hidden group-hover:inline">✕</span>
        </button>
      </div>

      {/* Chart Container */}
      <div className="flex-1 bg-white rounded-xl border border-slate-200 p-6 shadow-inner relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, ${metricColor.primary} 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}></div>
        
        {data.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-500 relative z-10">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center shadow-inner">
                <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
              <p className="text-lg font-medium text-slate-600">No Data Available</p>
              <p className="text-sm text-slate-400 mt-1">No records found for this metric</p>
            </div>
          </div>
        ) : (
          <div className="relative z-10 h-full">
            <Chart 
              data={data} 
              variant={"bars"} 
              color={metricColor}
              isAnimated={isAnimated}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function Chart({ 
  data, 
  variant, 
  color,
  isAnimated 
}: { 
  data: number[]; 
  variant: Variant; 
  color: { primary: string; secondary: string; gradient: string };
  isAnimated: boolean;
}) {
  const width = 600;
  const height = 320;
  const pad = 50;

  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const xStep = (width - pad * 2) / Math.max(1, data.length - 1);

  const [hovered, setHovered] = useState<number | null>(null);

  const points = data.map((v, i) => {
    const x = pad + i * xStep;
    const y = height - pad - ((v - min) / range) * (height - pad * 2);
    return { x, y, v, index: i };
  });

  // Grid lines
  const gridLines = [];
  for (let i = 0; i <= 5; i++) {
    const y = pad + (i / 5) * (height - pad * 2);
    const value = max - (i / 5) * range;
    gridLines.push({ y, value: Math.round(value * 100) / 100 });
  }

  return (
    <div className="w-full h-full flex flex-col">

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full flex-1">
        <defs>
          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color.primary} stopOpacity="0.9" />
            <stop offset="50%" stopColor={color.secondary} stopOpacity="0.8" />
            <stop offset="100%" stopColor={color.primary} stopOpacity="0.6" />
          </linearGradient>
          
          <linearGradient id="glowGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color.primary} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color.primary} stopOpacity="0.1" />
          </linearGradient>

          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor={color.primary} floodOpacity="0.3"/>
          </filter>

          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Grid Lines */}
        {gridLines.map((line, i) => (
          <g key={i} opacity="0.3">
            <line 
              x1={pad} 
              y1={line.y} 
              x2={width - pad} 
              y2={line.y} 
              stroke="#e2e8f0" 
              strokeWidth={i === gridLines.length - 1 ? "2" : "1"}
              strokeDasharray={i === gridLines.length - 1 ? "none" : "2,2"}
            />
            <text 
              x={pad - 8} 
              y={line.y + 4} 
              fontSize="10" 
              textAnchor="end" 
              fill="#94a3b8"
              fontWeight="500"
            >
              {line.value}
            </text>
          </g>
        ))}

        {/* Main Axes */}
        <line x1={pad} y1={height - pad} x2={width - pad} y2={height - pad} stroke="#475569" strokeWidth="2" />
        <line x1={pad} y1={pad} x2={pad} y2={height - pad} stroke="#475569" strokeWidth="2" />

        {/* X-axis labels */}
        {points.map((p, i) => (
          <text 
            key={i} 
            x={p.x} 
            y={height - pad + 20} 
            fontSize="11" 
            textAnchor="middle" 
            fill="#64748b"
            fontWeight="500"
          >
            {`Period ${i + 1}`}
          </text>
        ))}

        {/* Bars with Animation */}
        {variant === "bars" &&
          points.map((p, i) => {
            const barW = Math.max(16, xStep * 0.7);
            const barH = height - pad - p.y;
            const animatedHeight = isAnimated ? barH : 0;
            const animatedY = isAnimated ? p.y : height - pad;
            
            return (
              <g
                key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: "pointer" }}
              >
                {/* Glow effect when hovered */}
                {hovered === i && (
                  <rect
                    x={p.x - barW / 2 - 2}
                    y={animatedY - 2}
                    width={barW + 4}
                    height={animatedHeight + 4}
                    rx={8}
                    fill="url(#glowGradient)"
                    filter="url(#glow)"
                  />
                )}
                
                {/* Main bar */}
                <rect
                  x={p.x - barW / 2}
                  y={animatedY}
                  width={barW}
                  height={animatedHeight}
                  rx={6}
                  fill="url(#barGradient)"
                  filter="url(#shadow)"
                  style={{ 
                    transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                    transformOrigin: "bottom"
                  }}
                  opacity={hovered === i ? 1 : 0.9}
                />
                
                {/* Value label on hover */}
                {hovered === i && (
                  <g>
                    <rect
                      x={p.x - 20}
                      y={animatedY - 30}
                      width={40}
                      height={20}
                      rx={10}
                      fill="#1e293b"
                      opacity="0.9"
                    />
                    <text
                      x={p.x}
                      y={animatedY - 16}
                      fontSize="12"
                      fontWeight="bold"
                      textAnchor="middle"
                      fill="white"
                    >
                      {p.v}
                    </text>
                  </g>
                )}
                
                {/* Subtle top highlight */}
                <rect
                  x={p.x - barW / 2 + 2}
                  y={animatedY}
                  width={barW - 4}
                  height={Math.min(animatedHeight / 3, 8)}
                  rx={4}
                  fill="white"
                  opacity={hovered === i ? 0.4 : 0.2}
                  style={{ transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)" }}
                />
              </g>
            );
          })}
      </svg>
    </div>
  );
}