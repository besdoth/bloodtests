import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { TrendsView } from "@/components/TrendsView";
import { getClientBundle } from "@/lib/data";
import { isPeriodKey, type PeriodKey } from "@/lib/periods";

export default async function ResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string }>;
}) {
  const session = await auth();
  const clientId = session?.user.clientId;
  if (!clientId) redirect("/login");

  const client = await getClientBundle(clientId);
  if (!client) redirect("/login");

  const { period } = await searchParams;
  const active: PeriodKey = isPeriodKey(period) ? period : "yearly";

  return <TrendsView client={client} period={active} basePath="/results" />;
}
