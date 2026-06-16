import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { Sidebar, NavIcon } from "@/components/Sidebar";

export default async function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");
  // Admins use the admin area; clients use this one.
  if (session.user.role === "ADMIN") redirect("/admin");

  return (
    <div className="flex min-h-screen">
      <Sidebar
        brand="Vitalis"
        roleLabel="Member"
        userEmail={session.user.email ?? ""}
        links={[
          { href: "/dashboard", label: "Dashboard", icon: <NavIcon name="dashboard" /> },
          { href: "/results", label: "Trends", icon: <NavIcon name="chart" /> },
        ]}
      />
      <main className="min-w-0 flex-1 p-4 md:py-8 md:pr-8">{children}</main>
    </div>
  );
}
