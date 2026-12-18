import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/analytics/auth";
import DashboardLogin from "@/components/analytics/DashboardLogin";
import DashboardView from "@/components/analytics/DashboardView";

export const metadata = {
  title: "Analytics | Monaski",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const jar = await cookies();
  const authenticated = verifySessionToken(jar.get(SESSION_COOKIE)?.value);
  if (!authenticated) return <DashboardLogin />;
  return <DashboardView />;
}
