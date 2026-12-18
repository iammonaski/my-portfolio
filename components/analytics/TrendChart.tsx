"use client";

import type { PointerEvent as ReactPointerEvent } from "react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { DayPoint } from "@/lib/analytics/types";

type Metric = "views" | "visitors";

type TrendChartProps = {
  data: DayPoint[];
  metric: Metric;
};

function formatDay(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function formatFullDay(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function niceMax(value: number): number {
  if (value <= 4) return Math.max(4, value);
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const step = magnitude / 2;
  return Math.ceil(value / step) * step;
}

export default function TrendChart({ data, metric }: TrendChartProps) {
  const gradientId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(720);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  useEffect(() => {
    const element = wrapRef.current;
    if (!element) return;
    const observer = new ResizeObserver((entries) => {
      const next = entries[0]?.contentRect.width;
      if (next && next > 0) setWidth(Math.max(280, next));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const height = 260;
  const margin = { top: 16, right: 16, bottom: 30, left: 38 };
  const plotW = Math.max(10, width - margin.left - margin.right);
  const plotH = height - margin.top - margin.bottom;

  const maxValue = useMemo(() => {
    const max = data.reduce((acc, point) => Math.max(acc, point[metric]), 0);
    return niceMax(max);
  }, [data, metric]);

  const points = useMemo(
    () =>
      data.map((point, index) => {
        const x =
          data.length <= 1
            ? margin.left + plotW / 2
            : margin.left + (index / (data.length - 1)) * plotW;
        const value = point[metric];
        const y = margin.top + plotH - (value / maxValue) * plotH;
        return { ...point, x, y, value };
      }),
    [data, metric, maxValue, margin.left, margin.top, plotW, plotH],
  );

  const linePath = useMemo(() => {
    if (points.length === 0) return "";
    return points
      .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
      .join(" ");
  }, [points]);

  const areaPath = useMemo(() => {
    if (points.length === 0) return "";
    const baseline = margin.top + plotH;
    return `${linePath} L${points[points.length - 1].x.toFixed(1)},${baseline} L${points[0].x.toFixed(1)},${baseline} Z`;
  }, [linePath, points, margin.top, plotH]);

  const ticks = useMemo(() => {
    const count = 4;
    return Array.from({ length: count + 1 }, (_, i) =>
      Math.round((maxValue / count) * i),
    );
  }, [maxValue]);

  const xLabels = useMemo(() => {
    if (points.length === 0) return [];
    const count = width < 480 ? 3 : 6;
    const indexes = new Set<number>();
    for (let i = 0; i < count; i++) {
      indexes.add(Math.round((i * (points.length - 1)) / (count - 1)));
    }
    return [...indexes].map((index) => ({
      index,
      x: points[index].x,
      label: formatDay(points[index].date),
    }));
  }, [points, width]);

  const hovered = hoverIndex != null ? points[hoverIndex] : null;

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    if (points.length === 0) return;
    const ratio = Math.min(1, Math.max(0, (x - margin.left) / plotW));
    const index = Math.round(ratio * (points.length - 1));
    setHoverIndex(index);
  };

  const labelForMetric = metric === "views" ? "Page views" : "Unique visitors";

  return (
    <div
      ref={wrapRef}
      className="relative w-full"
      onPointerMove={handleMove}
      onPointerLeave={() => setHoverIndex(null)}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${labelForMetric} over time`}
        className="block touch-pan-y"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--color-signal)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {ticks.map((tick) => {
          const y = margin.top + plotH - (tick / maxValue) * plotH;
          return (
            <g key={tick}>
              <line
                x1={margin.left}
                x2={margin.left + plotW}
                y1={y}
                y2={y}
                stroke="#242421"
                strokeWidth={1}
              />
              <text
                x={margin.left - 8}
                y={y + 4}
                textAnchor="end"
                fontSize={10}
                fill="#8a8a84"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {tick}
              </text>
            </g>
          );
        })}

        {points.length > 0 && (
          <>
            <path d={areaPath} fill={`url(#${gradientId})`} />
            <path
              d={linePath}
              fill="none"
              stroke="var(--color-signal)"
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </>
        )}

        {xLabels.map(({ index, x, label }) => (
          <text
            key={index}
            x={x}
            y={height - 10}
            textAnchor="middle"
            fontSize={10}
            fill="#8a8a84"
          >
            {label}
          </text>
        ))}

        {hovered && (
          <g pointerEvents="none">
            <line
              x1={hovered.x}
              x2={hovered.x}
              y1={margin.top}
              y2={margin.top + plotH}
              stroke="#474742"
              strokeWidth={1}
            />
            <circle
              cx={hovered.x}
              cy={hovered.y}
              r={4}
              fill="var(--color-signal)"
              stroke="#0c0c0c"
              strokeWidth={2}
            />
          </g>
        )}
      </svg>

      {hovered && (
        <div
          className="pointer-events-none absolute top-2 z-10 min-w-[132px] -translate-x-1/2 rounded-sm border border-rule bg-[#141413] px-3 py-2 shadow-none"
          style={{
            left: `${Math.min(Math.max(hovered.x, 72), width - 72)}px`,
          }}
        >
          <p className="font-mono text-[10px] tracking-[0.04em] text-copy uppercase">
            {formatFullDay(hovered.date)}
          </p>
          <p className="mt-1 text-lg leading-none text-ink">
            {hovered.value}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-[11px] text-copy">
            <span
              aria-hidden="true"
              className="inline-block h-0.5 w-3 rounded-full"
              style={{ backgroundColor: "var(--color-signal)" }}
            />
            {labelForMetric}
          </p>
        </div>
      )}
    </div>
  );
}
