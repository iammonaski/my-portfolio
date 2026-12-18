export type DayPoint = {
  date: string;
  views: number;
  visitors: number;
};

export type BreakdownItem = {
  name: string;
  count: number;
};

export type PageRow = {
  path: string;
  views: number;
  visitors: number;
};

export type LinkRow = {
  href: string;
  count: number;
};

export type PeriodTotals = {
  pageviews: number;
  visitors: number;
  sessions: number;
  events: number;
};

export type AnalyticsStats = {
  range: {
    days: number;
    from: string;
    to: string;
  };
  totals: PeriodTotals & {
    changes: {
      pageviews: number | null;
      visitors: number | null;
      sessions: number | null;
      events: number | null;
    };
  };
  series: DayPoint[];
  topPages: PageRow[];
  referrers: BreakdownItem[];
  countries: BreakdownItem[];
  devices: BreakdownItem[];
  browsers: BreakdownItem[];
  events: BreakdownItem[];
  topLinks: LinkRow[];
};
