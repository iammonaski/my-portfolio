import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/analytics/auth";
import { ensureSchema, getSql } from "@/lib/analytics/db";
import type {
  AnalyticsStats,
  BreakdownItem,
  DayPoint,
  LinkRow,
  PageRow,
} from "@/lib/analytics/types";

function percentChange(current: number, previous: number): number | null {
  if (previous === 0) return current === 0 ? 0 : null;
  return Math.round(((current - previous) / previous) * 100);
}

type Row = Record<string, unknown>;

const toNumber = (value: unknown): number => Number(value ?? 0);

export async function GET(request: Request) {
  const jar = await cookies();
  if (!verifySessionToken(jar.get(SESSION_COOKIE)?.value)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureSchema();
    const sql = getSql();

    const url = new URL(request.url);
    const rawDays = Number(url.searchParams.get("days") || 30);
    const days = [7, 30, 90].includes(rawDays) ? rawDays : 30;
    const period = `${days} days`;
    const previousPeriod = `${days * 2} days`;

    const totalsRows = (await sql`
      WITH current_period AS (
        SELECT
          COUNT(*) FILTER (WHERE type = 'pageview')::int AS pageviews,
          COUNT(DISTINCT visitor_hash) FILTER (WHERE type = 'pageview')::int AS visitors,
          COUNT(DISTINCT session_id) FILTER (WHERE type = 'pageview')::int AS sessions,
          COUNT(*) FILTER (WHERE type = 'event')::int AS events
        FROM analytics_events
        WHERE created_at >= now() - (${period})::interval
      ),
      previous_period AS (
        SELECT
          COUNT(*) FILTER (WHERE type = 'pageview')::int AS pageviews,
          COUNT(DISTINCT visitor_hash) FILTER (WHERE type = 'pageview')::int AS visitors,
          COUNT(DISTINCT session_id) FILTER (WHERE type = 'pageview')::int AS sessions,
          COUNT(*) FILTER (WHERE type = 'event')::int AS events
        FROM analytics_events
        WHERE created_at >= now() - (${previousPeriod})::interval
          AND created_at < now() - (${period})::interval
      )
      SELECT
        c.pageviews, c.visitors, c.sessions, c.events,
        p.pageviews AS prev_pageviews,
        p.visitors AS prev_visitors,
        p.sessions AS prev_sessions,
        p.events AS prev_events
      FROM current_period c, previous_period p
    `) as Row[];

    const t = totalsRows[0] || {};
    const totals = {
      pageviews: toNumber(t.pageviews),
      visitors: toNumber(t.visitors),
      sessions: toNumber(t.sessions),
      events: toNumber(t.events),
      changes: {
        pageviews: percentChange(toNumber(t.pageviews), toNumber(t.prev_pageviews)),
        visitors: percentChange(toNumber(t.visitors), toNumber(t.prev_visitors)),
        sessions: percentChange(toNumber(t.sessions), toNumber(t.prev_sessions)),
        events: percentChange(toNumber(t.events), toNumber(t.prev_events)),
      },
    };

    const seriesRows = (await sql`
      WITH days AS (
        SELECT generate_series(
          (now() - (${period})::interval)::date,
          now()::date,
          '1 day'
        )::date AS day
      ),
      pageviews AS (
        SELECT created_at::date AS day,
               COUNT(*)::int AS views,
               COUNT(DISTINCT visitor_hash)::int AS visitors
        FROM analytics_events
        WHERE type = 'pageview'
          AND created_at >= now() - (${period})::interval
        GROUP BY 1
      )
      SELECT
        to_char(days.day, 'YYYY-MM-DD') AS date,
        COALESCE(pageviews.views, 0) AS views,
        COALESCE(pageviews.visitors, 0) AS visitors
      FROM days
      LEFT JOIN pageviews ON pageviews.day = days.day
      ORDER BY days.day
    `) as Row[];

    const series: DayPoint[] = seriesRows.map((row) => ({
      date: String(row.date),
      views: toNumber(row.views),
      visitors: toNumber(row.visitors),
    }));

    const topPageRows = (await sql`
      SELECT path,
             COUNT(*)::int AS views,
             COUNT(DISTINCT visitor_hash)::int AS visitors
      FROM analytics_events
      WHERE type = 'pageview'
        AND created_at >= now() - (${period})::interval
      GROUP BY path
      ORDER BY views DESC
      LIMIT 10
    `) as Row[];

    const topPages: PageRow[] = topPageRows.map((row) => ({
      path: String(row.path),
      views: toNumber(row.views),
      visitors: toNumber(row.visitors),
    }));

    const referrerRows = (await sql`
      SELECT COALESCE(NULLIF(referrer_host, ''), 'Direct') AS name,
             COUNT(*)::int AS count
      FROM analytics_events
      WHERE type = 'pageview'
        AND created_at >= now() - (${period})::interval
      GROUP BY 1
      ORDER BY count DESC
      LIMIT 10
    `) as Row[];

    const countryRows = (await sql`
      SELECT COALESCE(NULLIF(country, ''), 'Unknown') AS name,
             COUNT(*)::int AS count
      FROM analytics_events
      WHERE type = 'pageview'
        AND created_at >= now() - (${period})::interval
      GROUP BY 1
      ORDER BY count DESC
      LIMIT 10
    `) as Row[];

    const deviceRows = (await sql`
      SELECT device AS name, COUNT(*)::int AS count
      FROM analytics_events
      WHERE type = 'pageview'
        AND created_at >= now() - (${period})::interval
      GROUP BY device
      ORDER BY count DESC
    `) as Row[];

    const browserRows = (await sql`
      SELECT COALESCE(browser, 'Other') AS name, COUNT(*)::int AS count
      FROM analytics_events
      WHERE type = 'pageview'
        AND created_at >= now() - (${period})::interval
      GROUP BY browser
      ORDER BY count DESC
      LIMIT 8
    `) as Row[];

    const eventRows = (await sql`
      SELECT name, COUNT(*)::int AS count
      FROM analytics_events
      WHERE type = 'event'
        AND created_at >= now() - (${period})::interval
      GROUP BY name
      ORDER BY count DESC
      LIMIT 10
    `) as Row[];

    const linkRows = (await sql`
      SELECT COALESCE(meta->>'href', 'Unknown') AS href, COUNT(*)::int AS count
      FROM analytics_events
      WHERE type = 'event'
        AND name = 'outbound_click'
        AND created_at >= now() - (${period})::interval
      GROUP BY 1
      ORDER BY count DESC
      LIMIT 10
    `) as Row[];

    const breakdown = (rows: Row[]): BreakdownItem[] =>
      rows.map((row) => ({ name: String(row.name || "Unknown"), count: toNumber(row.count) }));

    const from = new Date();
    from.setDate(from.getDate() - (days - 1));

    const stats: AnalyticsStats = {
      range: {
        days,
        from: from.toISOString().slice(0, 10),
        to: new Date().toISOString().slice(0, 10),
      },
      totals,
      series,
      topPages,
      referrers: breakdown(referrerRows),
      countries: breakdown(countryRows),
      devices: breakdown(deviceRows),
      browsers: breakdown(browserRows),
      events: breakdown(eventRows),
      topLinks: linkRows.map((row) => ({
        href: String(row.href),
        count: toNumber(row.count),
      })) as LinkRow[],
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error("Analytics stats error:", error);
    return NextResponse.json({ error: "Failed to load stats" }, { status: 500 });
  }
}
