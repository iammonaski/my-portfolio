"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, LogOut, RefreshCw } from "lucide-react";
import type { AnalyticsStats } from "@/lib/analytics/types";
import TrendChart from "./TrendChart";

const RANGES = [
  { days: 7, label: "7 days" },
  { days: 30, label: "30 days" },
  { days: 90, label: "90 days" },
] as const;

const COUNTRY_NAMES: Record<string, string> = {
  US: "United States",
  GB: "United Kingdom",
  NG: "Nigeria",
  CA: "Canada",
  DE: "Germany",
  FR: "France",
  IN: "India",
  AU: "Australia",
  NL: "Netherlands",
  BR: "Brazil",
  JP: "Japan",
  ZA: "South Africa",
  GH: "Ghana",
  KE: "Kenya",
  ES: "Spain",
  IT: "Italy",
  SE: "Sweden",
  NO: "Norway",
  PL: "Poland",
  RU: "Russia",
  CN: "China",
  KR: "South Korea",
  MX: "Mexico",
  AR: "Argentina",
  IE: "Ireland",
  PT: "Portugal",
  CH: "Switzerland",
  AT: "Austria",
  BE: "Belgium",
  DK: "Denmark",
  FI: "Finland",
  SG: "Singapore",
  AE: "United Arab Emirates",
};

function countryName(code: string): string {
  if (!code || code === "Unknown") return "Unknown";
  return COUNTRY_NAMES[code.toUpperCase()] || code.toUpperCase();
}

function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

function formatDelta(value: number | null): string {
  if (value === null) return "new";
  if (value === 0) return "0%";
  return `${value > 0 ? "+" : ""}${value}%`;
}

function deltaTone(value: number | null, inverse = false): string {
  if (value === null || value === 0) return "text-copy";
  const positive = inverse ? value < 0 : value > 0;
  return positive ? "text-[#53c556]" : "text-[#eb6263]";
}

type StatTileProps = {
  label: string;
  value: number;
  change: number | null;
  rangeDays: number;
};

function StatTile({ label, value, change, rangeDays }: StatTileProps) {
  return (
    <div className="flex flex-col gap-3 border border-rule bg-[#101010] p-5">
      <p className="technical-label text-copy">{label}</p>
      <p className="text-[2rem] leading-none font-medium tracking-[-0.03em] text-ink">
        {formatNumber(value)}
      </p>
      <p className="font-mono text-[10px] tracking-[0.04em] text-copy uppercase">
        <span className={deltaTone(change)}>{formatDelta(change)}</span>{" "}
        vs previous {rangeDays} days
      </p>
    </div>
  );
}

type BreakdownProps = {
  title: string;
  items: { name: string; count: number }[];
  total?: number;
  emptyLabel?: string;
};

function Breakdown({ title, items, total, emptyLabel = "No data yet." }: BreakdownProps) {
  const max = items.reduce((acc, item) => Math.max(acc, item.count), 0) || 1;
  const sum = total ?? items.reduce((acc, item) => acc + item.count, 0);

  return (
    <section className="flex flex-col gap-4 border border-rule bg-[#101010] p-5">
      <h2 className="technical-label text-copy">{title}</h2>
      {items.length === 0 ? (
        <p className="text-sm text-copy">{emptyLabel}</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((item) => {
            const share = sum > 0 ? Math.round((item.count / sum) * 100) : 0;
            return (
              <li key={item.name} className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="truncate text-sm text-ink" title={item.name}>
                    {item.name}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-copy tabular-nums">
                    {formatNumber(item.count)}
                    <span className="ml-2 text-zinc-600">{share}%</span>
                  </span>
                </div>
                <div className="h-1 w-full overflow-hidden bg-rule">
                  <div
                    className="h-full bg-signal"
                    style={{ width: `${Math.max((item.count / max) * 100, 2)}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default function DashboardView() {
  const [rangeDays, setRangeDays] = useState<(typeof RANGES)[number]["days"]>(30);
  const [stats, setStats] = useState<AnalyticsStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [unauthorized, setUnauthorized] = useState(false);

  const load = useCallback(
    async (days: number, initial = false) => {
      if (initial) setLoading(true);
      else setRefreshing(true);
      setError("");
      try {
        const response = await fetch(`/api/analytics/stats?days=${days}`, {
          cache: "no-store",
        });
        if (response.status === 401) {
          setUnauthorized(true);
          return;
        }
        if (!response.ok) throw new Error("Failed to load stats");
        const data = (await response.json()) as AnalyticsStats;
        setStats(data);
        setUnauthorized(false);
      } catch {
        setError("Could not load analytics. Try refreshing.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [],
  );

  useEffect(() => {
    void load(rangeDays, true);
  }, [load, rangeDays]);

  useEffect(() => {
    if (unauthorized) window.location.reload();
  }, [unauthorized]);

  const handleLogout = async () => {
    await fetch("/api/analytics/auth", { method: "DELETE" });
    window.location.reload();
  };

  if (unauthorized) return null;

  const hasData = Boolean(stats && stats.totals.pageviews > 0);

  return (
    <div className="min-h-screen bg-canvas">
      <div className="mx-auto w-[calc(100%_-_32px)] max-w-[1040px] px-2 py-12 sm:w-[calc(100%_-_48px)] sm:px-4 sm:py-16">
        <header className="flex flex-col gap-4 border-b border-rule pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="technical-label text-copy">Analytics</p>
            <h1 className="mt-2 font-display text-[2.2rem] leading-none font-medium tracking-[-0.03em] text-ink sm:text-[2.8rem]">
              Visitors
            </h1>
            <p className="mt-3 max-w-md text-sm leading-6 text-copy">
              Cookieless, first-party traffic for this portfolio.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void load(rangeDays)}
              disabled={loading || refreshing}
              className="flex h-9 items-center gap-2 border border-rule px-3 font-mono text-[10px] tracking-[0.04em] text-copy uppercase transition-colors hover:border-zinc-600 hover:text-ink disabled:opacity-50"
            >
              <RefreshCw
                size={13}
                className={refreshing ? "animate-spin" : undefined}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="flex h-9 items-center gap-2 border border-rule px-3 font-mono text-[10px] tracking-[0.04em] text-copy uppercase transition-colors hover:border-zinc-600 hover:text-ink"
            >
              <LogOut size={13} />
              Sign out
            </button>
          </div>
        </header>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {RANGES.map((range) => {
            const active = range.days === rangeDays;
            return (
              <button
                key={range.days}
                type="button"
                onClick={() => setRangeDays(range.days)}
                aria-pressed={active}
                className={`flex h-8 items-center border px-3 font-mono text-[10px] tracking-[0.04em] uppercase transition-colors ${
                  active
                    ? "border-signal bg-signal/10 text-signal"
                    : "border-rule text-copy hover:border-zinc-600 hover:text-ink"
                }`}
              >
                {range.label}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="mt-10 flex items-center gap-2 text-copy">
            <Loader2 size={16} className="animate-spin" />
            <span className="font-mono text-[11px] tracking-[0.04em] uppercase">
              Loading analytics
            </span>
          </div>
        ) : error ? (
          <p className="mt-10 text-sm text-[#eb6263]">{error}</p>
        ) : !hasData ? (
          <div className="mt-10 border border-rule bg-[#101010] p-8">
            <p className="text-base text-ink">No visits recorded yet.</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-copy">
              Open the portfolio in another tab and browse around. Page views,
              referrers, devices and clicks will appear here shortly.
            </p>
          </div>
        ) : (
          <div
            className={`mt-8 flex flex-col gap-6 transition-opacity ${refreshing ? "opacity-60" : "opacity-100"}`}
          >
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatTile
                label="Page views"
                value={stats.totals.pageviews}
                change={stats.totals.changes.pageviews}
                rangeDays={stats.range.days}
              />
              <StatTile
                label="Unique visitors"
                value={stats.totals.visitors}
                change={stats.totals.changes.visitors}
                rangeDays={stats.range.days}
              />
              <StatTile
                label="Sessions"
                value={stats.totals.sessions}
                change={stats.totals.changes.sessions}
                rangeDays={stats.range.days}
              />
              <StatTile
                label="Events"
                value={stats.totals.events}
                change={stats.totals.changes.events}
                rangeDays={stats.range.days}
              />
            </section>

            <section className="border border-rule bg-[#101010] p-5">
              <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="technical-label text-copy">Traffic over time</h2>
                <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.04em] text-copy uppercase">
                  <span className="flex items-center gap-2">
                    <span className="inline-block h-0.5 w-3 bg-signal" />
                    Page views
                  </span>
                  <span className="text-zinc-600">
                    {stats.range.from} — {stats.range.to}
                  </span>
                </div>
              </div>
              <TrendChart data={stats.series} metric="views" />
            </section>

            <div className="grid gap-6 lg:grid-cols-2">
              <Breakdown title="Top pages" items={stats.topPages.map((p) => ({ name: p.path, count: p.views }))} />
              <Breakdown title="Referrers" items={stats.referrers} />
              <Breakdown title="Countries" items={stats.countries.map((c) => ({ name: countryName(c.name), count: c.count }))} />
              <Breakdown title="Devices" items={stats.devices} />
              <Breakdown title="Browsers" items={stats.browsers} />
              <Breakdown
                title="Outbound clicks"
                items={stats.topLinks.map((l) => ({ name: l.href, count: l.count }))}
                emptyLabel="No outbound clicks yet."
              />
            </div>

            <details className="border border-rule bg-[#101010] p-5">
              <summary className="technical-label cursor-pointer text-copy">
                Table view — daily traffic
              </summary>
              <div className="mt-4 max-h-64 overflow-auto">
                <table className="w-full text-left text-sm">
                  <thead className="font-mono text-[10px] tracking-[0.04em] text-copy uppercase">
                    <tr>
                      <th className="py-2 pr-4 font-normal">Date</th>
                      <th className="py-2 pr-4 font-normal">Page views</th>
                      <th className="py-2 font-normal">Unique visitors</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono text-[12px] text-ink tabular-nums">
                    {stats.series.map((point) => (
                      <tr key={point.date} className="border-t border-rule">
                        <td className="py-2 pr-4">{point.date}</td>
                        <td className="py-2 pr-4">{point.views}</td>
                        <td className="py-2">{point.visitors}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
        )}
      </div>
    </div>
  );
}
