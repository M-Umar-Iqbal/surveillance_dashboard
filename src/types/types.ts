export type MetricKey = "crimes" | "blasts" | "thefts" | "incidents";

export interface NodeMetrics {
  crimes: number;
  blasts: number;
  thefts: number;
  incidents: number;
}

export interface NodeDatum {
  id: string;
  name: string;
  // position in the map box (percentage 0..100)
  x: number;
  y: number;
  metrics: NodeMetrics;
  // optional timeseries for graphing (fake data)
  series?: Record<MetricKey, number[]>;
}

export type PresenterEvent =
  | { type: "NODE_SELECTED"; nodeId: string }
  | { type: "STAT_SELECTED"; nodeId: string; metric: MetricKey }
  | { type: "HIDE_GRAPH" };
