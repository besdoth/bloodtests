import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { DashboardView } from "@/components/DashboardView";
import { getClientBundle } from "@/lib/data";

export default async function DashboardPage() {
  const session = await auth();
  const clientId = session?.user.clientId;
  if (!clientId) redirect("/login");

  const client = await getClientBundle(clientId);
  if (!client) redirect("/login");

  return <DashboardView client={client} />;
}
